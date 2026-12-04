import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref, useTemplateRef, type Ref } from 'vue';
import {
	getTabbableElements,
	lockBodyScroll,
	useOverlay,
} from '#/composables/internal/use-overlay.js';

function createOverlay(open: Ref<boolean>, options: { closeOnEscape?: boolean } = {}) {
	const onEscape = vi.fn<() => void>();
	const component = defineComponent({
		setup() {
			const panel = useTemplateRef<HTMLElement>('panel');
			useOverlay({
				open,
				panel,
				closeOnEscape: () => options.closeOnEscape ?? true,
				onEscape,
			});
			return () =>
				open.value
					? h('div', { ref: 'panel', tabindex: -1, 'data-testid': 'panel' }, [
							h('button', { id: 'first' }, 'First'),
							h('input', { id: 'middle' }),
							h('button', { id: 'last' }, 'Last'),
						])
					: null;
		},
	});
	const wrapper = mount(component, { attachTo: document.body });
	return { wrapper, onEscape };
}

function pressKey(key: string, shiftKey = false): KeyboardEvent {
	const event = new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true });
	(document.activeElement ?? document.body).dispatchEvent(event);
	return event;
}

afterEach(() => {
	document.body.innerHTML = '';
	document.body.removeAttribute('style');
});

describe('lockBodyScroll', () => {
	it('keeps the page locked until every lock is released', () => {
		document.body.style.overflow = 'auto';
		const releaseFirst = lockBodyScroll();
		const releaseSecond = lockBodyScroll();
		expect(document.body.style.overflow).toBe('hidden');
		expect(document.body.style.overscrollBehavior).toBe('contain');

		releaseFirst();
		expect(document.body.style.overflow).toBe('hidden');

		// Releasing the same lock twice must not release another overlay's lock.
		releaseFirst();
		expect(document.body.style.overflow).toBe('hidden');

		releaseSecond();
		expect(document.body.style.overflow).toBe('auto');
		expect(document.body.style.overscrollBehavior).toBe('');
	});
});

describe('getTabbableElements', () => {
	it('skips disabled, hidden and negative tabindex elements', () => {
		const container = document.createElement('div');
		container.innerHTML = `
			<button id="a">A</button>
			<button disabled>B</button>
			<div tabindex="-1">C</div>
			<div hidden><button>D</button></div>
			<a href="#">E</a>
			<input type="hidden" />`;
		document.body.append(container);
		expect(getTabbableElements(container).map((element) => element.textContent)).toEqual([
			'A',
			'E',
		]);
	});
});

describe('useOverlay', () => {
	it('locks the scroll and focuses the panel when it mounts already open', async () => {
		const trigger = document.createElement('button');
		document.body.append(trigger);
		trigger.focus();

		const open = ref(true);
		const { wrapper } = createOverlay(open);
		await nextTick();

		expect(document.body.style.overflow).toBe('hidden');
		expect(document.activeElement?.getAttribute('data-testid')).toBe('panel');
		wrapper.unmount();
		expect(document.body.style.overflow).toBe('');
		expect(document.activeElement).toBe(trigger);
	});

	it('cycles Tab and Shift+Tab inside the panel', async () => {
		const open = ref(true);
		const { wrapper } = createOverlay(open);
		await nextTick();

		document.getElementById('last')?.focus();
		expect(pressKey('Tab').defaultPrevented).toBe(true);
		expect(document.activeElement?.id).toBe('first');

		expect(pressKey('Tab', true).defaultPrevented).toBe(true);
		expect(document.activeElement?.id).toBe('last');

		// Between the first and last elements the browser moves focus, so the trap stays out of the way.
		document.getElementById('first')?.focus();
		expect(pressKey('Tab').defaultPrevented).toBe(false);

		// Shift+Tab from the panel itself wraps to the last element.
		(document.querySelector('[data-testid="panel"]') as HTMLElement).focus();
		pressKey('Tab', true);
		expect(document.activeElement?.id).toBe('last');
		wrapper.unmount();
	});

	it('returns focus to the previously focused element when it closes', async () => {
		const trigger = document.createElement('button');
		document.body.append(trigger);
		trigger.focus();

		const open = ref(false);
		const { wrapper } = createOverlay(open);
		open.value = true;
		await nextTick();
		await nextTick();
		document.getElementById('middle')?.focus();

		open.value = false;
		await nextTick();
		expect(document.activeElement).toBe(trigger);
		wrapper.unmount();
	});

	it('calls onEscape only when closeOnEscape is true', async () => {
		const open = ref(true);
		const enabled = createOverlay(open);
		await nextTick();
		pressKey('Escape');
		expect(enabled.onEscape).toHaveBeenCalledTimes(1);
		enabled.wrapper.unmount();

		const disabled = createOverlay(ref(true), { closeOnEscape: false });
		await nextTick();
		pressKey('Escape');
		expect(disabled.onEscape).not.toHaveBeenCalled();
		disabled.wrapper.unmount();
	});

	it('handles Escape in the most recently opened overlay only and keeps the lock for the other', async () => {
		const first = createOverlay(ref(true));
		const secondOpen = ref(true);
		const second = createOverlay(secondOpen);
		await nextTick();

		pressKey('Escape');
		expect(second.onEscape).toHaveBeenCalledTimes(1);
		expect(first.onEscape).not.toHaveBeenCalled();

		secondOpen.value = false;
		await nextTick();
		expect(document.body.style.overflow).toBe('hidden');

		pressKey('Escape');
		expect(first.onEscape).toHaveBeenCalledTimes(1);

		second.wrapper.unmount();
		first.wrapper.unmount();
		expect(document.body.style.overflow).toBe('');
	});

	it('ignores an Escape that a nested widget already handled', async () => {
		const { wrapper, onEscape } = createOverlay(ref(true));
		await nextTick();
		const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
		event.preventDefault();
		document.getElementById('middle')?.dispatchEvent(event);
		expect(onEscape).not.toHaveBeenCalled();
		wrapper.unmount();
	});
});
