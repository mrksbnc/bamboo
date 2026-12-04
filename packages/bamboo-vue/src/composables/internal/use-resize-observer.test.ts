import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, shallowRef } from 'vue';
import { useResizeObserver } from '#/composables/internal/use-resize-observer.js';

const observers: FakeObserver[] = [];

class FakeObserver {
	observe = vi.fn<(element: Element) => void>();
	disconnect = vi.fn<() => void>();

	constructor(public notify: () => void) {
		observers.push(this);
	}
}

describe('useResizeObserver', () => {
	beforeEach(() => {
		observers.length = 0;
		vi.stubGlobal('ResizeObserver', FakeObserver);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('calls the function when the element changes its size', () => {
		const callback = vi.fn<() => void>();
		const target = shallowRef<Element | null>(document.createElement('div'));
		const scope = effectScope();
		scope.run(() => useResizeObserver(target, callback));

		expect(observers[0]!.observe).toHaveBeenCalledWith(target.value);
		observers[0]!.notify();
		expect(callback).toHaveBeenCalledOnce();
		scope.stop();
	});

	it('follows the element and stops with the scope', async () => {
		const target = shallowRef<Element | null>(null);
		const scope = effectScope();
		scope.run(() => useResizeObserver(target, vi.fn()));
		expect(observers).toHaveLength(0);

		target.value = document.createElement('div');
		await nextTick();
		target.value = document.createElement('span');
		await nextTick();
		expect(observers).toHaveLength(2);
		expect(observers[0]!.disconnect).toHaveBeenCalledOnce();

		scope.stop();
		expect(observers[1]!.disconnect).toHaveBeenCalledOnce();
	});

	it('does nothing where ResizeObserver is missing', () => {
		vi.stubGlobal('ResizeObserver', undefined);
		const target = shallowRef<Element | null>(document.createElement('div'));
		const scope = effectScope();
		expect(() => scope.run(() => useResizeObserver(target, vi.fn()))).not.toThrow();
		scope.stop();
	});
});
