import { afterEach, describe, expect, it, vi } from 'vitest';
import { effectScope, ref, type EffectScope } from 'vue';
import { useDismiss, type DismissReason } from '#/composables/internal/use-dismiss.js';

let scope: EffectScope;

function setup(options: { closeOnOutside?: boolean; closeOnEscape?: boolean } = {}) {
	const inside = document.createElement('div');
	document.body.append(inside);
	const open = ref(false);
	const onDismiss = vi.fn<(reason: DismissReason) => void>();
	scope = effectScope();
	scope.run(() => useDismiss({ open, inside: () => [inside, null], onDismiss, ...options }));
	return { inside, open, onDismiss };
}

function press(element: Element): void {
	element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
}

function pressEscape(): KeyboardEvent {
	const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
	document.body.dispatchEvent(event);
	return event;
}

afterEach(() => {
	scope.stop();
	document.body.innerHTML = '';
});

describe('useDismiss', () => {
	it('listens only while the layer is open', () => {
		const { open, onDismiss } = setup();
		press(document.body);
		pressEscape();
		expect(onDismiss).not.toHaveBeenCalled();

		open.value = true;
		press(document.body);
		expect(onDismiss).toHaveBeenLastCalledWith('outside');
		expect(pressEscape().defaultPrevented).toBe(true);
		expect(onDismiss).toHaveBeenLastCalledWith('escape');

		open.value = false;
		press(document.body);
		expect(onDismiss).toHaveBeenCalledTimes(2);
	});

	it('ignores a press inside the layer', () => {
		const { inside, open, onDismiss } = setup();
		open.value = true;
		press(inside);
		expect(onDismiss).not.toHaveBeenCalled();
	});

	it('respects closeOnOutside and closeOnEscape', () => {
		const { open, onDismiss } = setup({ closeOnOutside: false, closeOnEscape: false });
		open.value = true;
		press(document.body);
		expect(pressEscape().defaultPrevented).toBe(false);
		expect(onDismiss).not.toHaveBeenCalled();
	});

	it('removes its listeners with the scope', () => {
		const { open, onDismiss } = setup();
		open.value = true;
		scope.stop();
		press(document.body);
		pressEscape();
		expect(onDismiss).not.toHaveBeenCalled();
	});
});
