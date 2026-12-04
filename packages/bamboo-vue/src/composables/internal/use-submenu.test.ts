import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BoDropdownItem, BoDropdownSub } from '#/components/bo-dropdown/index.js';

function rect(left: number, right: number): DOMRect {
	return { left, right, top: 0, bottom: 32, width: right - left, height: 32 } as DOMRect;
}

function mountSub(attrs = '', dir = 'ltr') {
	return mount(
		{
			components: { BoDropdownItem, BoDropdownSub },
			template: `<div style="direction: ${dir}"><bo-dropdown-sub label="Share" ${attrs}><bo-dropdown-item>Mail</bo-dropdown-item></bo-dropdown-sub></div>`,
		},
		{ attachTo: document.body },
	);
}

function pointer(pointerType: string): { pointerType: string } {
	return { pointerType };
}

describe('useSubmenu', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});
	afterEach(() => {
		vi.useRealTimers();
		vi.restoreAllMocks();
		document.body.innerHTML = '';
	});

	it('opens and closes after a delay when the pointer enters and leaves', async () => {
		const wrapper = mountSub();
		const sub = wrapper.get('.bo-dropdown__sub');
		await sub.trigger('pointerenter', pointer('mouse'));
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		await vi.advanceTimersByTimeAsync(100);
		expect(wrapper.find('[role="menu"]').exists()).toBe(true);

		await sub.trigger('pointerleave', pointer('mouse'));
		await sub.trigger('pointerenter', pointer('mouse'));
		await vi.advanceTimersByTimeAsync(500);
		expect(wrapper.find('[role="menu"]').exists()).toBe(true);
		await sub.trigger('pointerleave', pointer('mouse'));
		await vi.advanceTimersByTimeAsync(200);
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		wrapper.unmount();
	});

	it('moves focus to the trigger when the pointer closes a submenu that has focus', async () => {
		const wrapper = mountSub();
		await wrapper.get('button').trigger('click');
		await flushPromises();
		expect(document.activeElement?.textContent).toBe('Mail');
		await wrapper.get('.bo-dropdown__sub').trigger('pointerleave', pointer('mouse'));
		await vi.advanceTimersByTimeAsync(200);
		expect(document.activeElement).toBe(wrapper.get('button').element);
		wrapper.unmount();
	});

	it('ignores the hover of a touch pointer and a disabled trigger', async () => {
		const wrapper = mountSub();
		await wrapper.get('.bo-dropdown__sub').trigger('pointerenter', pointer('touch'));
		await vi.advanceTimersByTimeAsync(500);
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		wrapper.unmount();

		const disabled = mountSub('disabled');
		await disabled.get('.bo-dropdown__sub').trigger('pointerenter', pointer('mouse'));
		await vi.advanceTimersByTimeAsync(500);
		expect(disabled.find('[role="menu"]').exists()).toBe(false);
		disabled.unmount();
	});

	it('opens to the other side if it does not fit', async () => {
		vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
			this: HTMLElement,
		) {
			return this.getAttribute('role') === 'menu' ? rect(0, 200) : rect(900, 1000);
		});
		window.innerWidth = 1024;
		const wrapper = mountSub();
		await wrapper.get('button').trigger('click');
		await flushPromises();
		expect(wrapper.get('[role="menu"]').attributes('data-side')).toBe('start');
		wrapper.unmount();
	});

	it('mirrors the arrow keys in right-to-left text', async () => {
		const wrapper = mountSub('', 'rtl');
		const trigger = wrapper.get('button');
		vi.spyOn(window, 'getComputedStyle').mockReturnValue({
			direction: 'rtl',
		} as CSSStyleDeclaration);
		await trigger.trigger('keydown', { key: 'ArrowRight' });
		await flushPromises();
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		await trigger.trigger('keydown', { key: 'ArrowLeft' });
		await flushPromises();
		expect(document.activeElement?.textContent).toBe('Mail');
		await wrapper.get('[role="menu"]').trigger('keydown', { key: 'ArrowRight' });
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		wrapper.unmount();
	});
});
