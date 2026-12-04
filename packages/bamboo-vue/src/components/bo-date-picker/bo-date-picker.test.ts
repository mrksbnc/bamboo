import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import BoDatePicker from '#/components/bo-date-picker/bo-date-picker.vue';
import BoDateRangePicker from '#/components/bo-date-picker/bo-date-range-picker.vue';
import BoRangeCalendar from '#/components/bo-date-picker/bo-range-calendar.vue';

function captions(): string[] {
	return Array.from(document.body.querySelectorAll('.bo-calendar__caption-label')).map(
		(caption) => caption.textContent?.trim() ?? '',
	);
}

describe('BoDatePicker', () => {
	beforeEach(() => {
		vi.useFakeTimers({ now: new Date(2026, 2, 18, 10), toFake: ['Date'] });
	});

	afterEach(() => {
		vi.useRealTimers();
		document.body.innerHTML = '';
	});

	it('opens the calendar and updates its formatted value', async () => {
		const wrapper = mount(BoDatePicker, { attachTo: document.body });
		await wrapper.find('button').trigger('click');
		expect(document.body.querySelector('.bo-calendar')).not.toBeNull();

		const day = document.body.querySelector<HTMLButtonElement>(
			'button.bo-calendar__day:not([disabled])',
		);
		day?.click();
		await nextTick();
		expect(wrapper.find('button').text()).not.toContain('Select date');
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
		wrapper.unmount();
	});

	it('renders a calendar icon and a placeholder without a stray arrow', () => {
		const wrapper = mount(BoDatePicker);
		const trigger = wrapper.find('button');
		expect(trigger.classes()).toContain('bo-date-picker__trigger');
		expect(trigger.find('.bo-icon').exists()).toBe(true);
		expect(trigger.find('.bo-date-picker__value--placeholder').text()).toBe('Select date');
		expect(trigger.text()).not.toContain('▾');
	});

	it('shows the selected value without the placeholder style', () => {
		const wrapper = mount(BoDatePicker, { props: { modelValue: new Date(2026, 2, 12) } });
		const value = wrapper.find('.bo-date-picker__value');
		expect(value.text()).toBe('Mar 12, 2026');
		expect(value.classes()).not.toContain('bo-date-picker__value--placeholder');
	});

	it('opens and closes through v-model:open', async () => {
		const wrapper = mount(BoDatePicker, {
			attachTo: document.body,
			props: { open: true, modelValue: new Date(2025, 10, 5) },
		});
		await nextTick();
		expect(document.body.querySelector('.bo-calendar')).not.toBeNull();
		expect(captions()).toEqual(['November 2025']);

		await wrapper.setProps({ open: false });
		expect(document.body.querySelector('.bo-calendar')).toBeNull();

		await wrapper.find('button').trigger('click');
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([true]);
		wrapper.unmount();
	});

	it('puts the calendar in a padding-free popover content part', async () => {
		const wrapper = mount(BoDatePicker, { attachTo: document.body });
		await wrapper.find('button').trigger('click');

		const content = document.body.querySelector<HTMLElement>('[data-slot="popover-content"]');
		expect(content?.classList).toContain('bo-date-picker__content');
		wrapper.unmount();
	});

	it('uses the same trigger and content parts for the date-range picker', async () => {
		const wrapper = mount(BoDateRangePicker, {
			attachTo: document.body,
			props: { modelValue: { start: new Date(2026, 2, 9), end: new Date(2026, 2, 20) } },
		});
		expect(wrapper.find('.bo-date-range-picker__value').text()).toBe('Mar 9, 2026 – Mar 20, 2026');
		await wrapper.find('button').trigger('click');

		const content = document.body.querySelector<HTMLElement>('[data-slot="popover-content"]');
		expect(content?.classList).toContain('bo-date-range-picker__content');
		expect(document.body.querySelectorAll('.bo-calendar')).toHaveLength(1);
		expect(captions()).toEqual(['March 2026', 'April 2026']);
		wrapper.unmount();
	});
});

describe('BoRangeCalendar', () => {
	beforeEach(() => {
		vi.useFakeTimers({ now: new Date(2026, 2, 18, 10), toFake: ['Date'] });
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('highlights the days between the start and the end', () => {
		const wrapper = mount(BoRangeCalendar, {
			props: {
				id: 'range',
				modelValue: { start: new Date(2026, 2, 9), end: new Date(2026, 2, 20) },
			},
		});
		const start = wrapper.find('#range-2026-03-09');
		const end = wrapper.find('#range-2026-03-20');
		expect(start.classes()).toContain('bo-calendar__day--range-start');
		expect(end.classes()).toContain('bo-calendar__day--range-end');
		for (let day = 10; day < 20; day++) {
			const button = wrapper.find(`#range-2026-03-${String(day).padStart(2, '0')}`);
			expect(button.classes()).toContain('bo-calendar__day--range-middle');
		}
		expect(wrapper.find('#range-2026-03-21').classes()).not.toContain(
			'bo-calendar__day--range-middle',
		);
		expect(start.element.parentElement?.getAttribute('data-range-start')).toBe('true');
		expect(end.element.parentElement?.getAttribute('data-range-end')).toBe('true');
		expect(wrapper.findAll('[role="gridcell"][aria-selected="true"] button[id]')).toHaveLength(12);
	});

	it('starts a range on the first pick and ends it on the second', async () => {
		const wrapper = mount(BoRangeCalendar, { props: { id: 'range' } });
		await wrapper.find('#range-2026-03-10').trigger('click');
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([
			{ start: new Date(2026, 2, 10) },
		]);
		await wrapper.setProps({ modelValue: { start: new Date(2026, 2, 10) } });
		expect(wrapper.find('#range-2026-03-10').classes()).toContain('bo-calendar__day--range-start');

		await wrapper.find('#range-2026-04-02').trigger('click');
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([
			{ start: new Date(2026, 2, 10), end: new Date(2026, 3, 2) },
		]);
		// Picking a day in the second month doesn't scroll the months.
		expect(wrapper.findAll('.bo-calendar__caption-label').map((label) => label.text())).toEqual([
			'March 2026',
			'April 2026',
		]);

		await wrapper.setProps({
			modelValue: { start: new Date(2026, 2, 10), end: new Date(2026, 3, 2) },
		});
		await wrapper.find('#range-2026-03-05').trigger('click');
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([{ start: new Date(2026, 2, 5) }]);
	});
});
