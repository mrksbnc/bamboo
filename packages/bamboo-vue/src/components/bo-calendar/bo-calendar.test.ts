import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import BoCalendar from '#/components/bo-calendar/bo-calendar.vue';

function selectedButton(wrapper: VueWrapper) {
	return wrapper.find('[role="gridcell"][aria-selected="true"] button');
}

function captions(wrapper: VueWrapper): string[] {
	return wrapper.findAll('.bo-calendar__caption-label').map((caption) => caption.text());
}

describe('BoCalendar', () => {
	beforeEach(() => {
		vi.useFakeTimers({ now: new Date(2026, 2, 18, 10), toFake: ['Date'] });
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('renders a month grid and emits selected dates', async () => {
		const wrapper = mount(BoCalendar);
		const day = wrapper.find('button.bo-calendar__day:not([disabled])');

		expect(day.exists()).toBe(true);
		await day.trigger('click');

		expect(wrapper.emitted('select')).toHaveLength(1);
		expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
	});

	it('marks today and renders icon navigation buttons', () => {
		const wrapper = mount(BoCalendar);
		const today = wrapper.find('button[aria-current="date"]');
		expect(today.text()).toBe('18');
		expect(today.classes()).toContain('bo-calendar__day--today');
		expect(wrapper.find('button[aria-label="Previous month"] .bo-icon').exists()).toBe(true);
		expect(wrapper.find('button[aria-label="Next month"]').text()).toBe('');
	});

	it('disables dates outside the configured range', () => {
		const wrapper = mount(BoCalendar, {
			props: { minDate: new Date(2026, 0, 10), maxDate: new Date(2026, 0, 20) },
		});

		expect(captions(wrapper)).toEqual(['January 2026']);
		expect(wrapper.findAll('button.bo-calendar__day[disabled]').length).toBeGreaterThan(0);
		expect(
			wrapper.find('button[aria-label="Previous month"]').attributes('disabled'),
		).toBeDefined();
		expect(wrapper.find('button[aria-label="Next month"]').attributes('disabled')).toBeDefined();
	});

	it('shows the month of the model on mount instead of the current month', () => {
		const wrapper = mount(BoCalendar, { props: { modelValue: new Date(2025, 6, 4) } });
		expect(captions(wrapper)).toEqual(['July 2025']);
		expect(selectedButton(wrapper).text()).toBe('4');
	});

	it('follows the model to its month when the parent changes it', async () => {
		const wrapper = mount(BoCalendar, { props: { modelValue: new Date(2026, 2, 12) } });
		expect(captions(wrapper)).toEqual(['March 2026']);

		await wrapper.setProps({ modelValue: new Date(2026, 10, 3) });
		expect(captions(wrapper)).toEqual(['November 2026']);
		expect(selectedButton(wrapper).text()).toBe('3');
	});

	it('navigates months and honors disabled dates', async () => {
		const wrapper = mount(BoCalendar, {
			props: { modelValue: new Date(2026, 2, 15), disabledDates: [new Date(2026, 2, 16)] },
		});
		expect(selectedButton(wrapper).text()).toBe('15');
		expect(selectedButton(wrapper).classes()).toContain('bo-calendar__day--selected');
		expect(
			wrapper.findAll('button.bo-calendar__day[disabled]').some((button) => button.text() === '16'),
		).toBe(true);

		await wrapper.find('button[aria-label="Next month"]').trigger('click');
		expect(captions(wrapper)).toEqual(['April 2026']);
		await wrapper.find('button[aria-label="Previous month"]').trigger('click');
		expect(captions(wrapper)).toEqual(['March 2026']);
	});

	it('moves focus with keyboard navigation and across months', async () => {
		const wrapper = mount(BoCalendar, {
			attachTo: document.body,
			props: { id: 'cal', modelValue: new Date(2026, 2, 31) },
		});
		const day = selectedButton(wrapper);
		expect(day.attributes('tabindex')).toBe('0');
		await day.trigger('keydown', { key: 'ArrowRight' });
		await nextTick();
		expect(captions(wrapper)).toEqual(['April 2026']);
		expect(document.activeElement?.id).toBe('cal-2026-04-01');
		wrapper.unmount();
	});

	it('ignores keyboard navigation and selection when disabled', async () => {
		const wrapper = mount(BoCalendar, {
			attachTo: document.body,
			props: { modelValue: new Date(2026, 2, 15), disabled: true },
		});
		const day = selectedButton(wrapper);
		await day.trigger('keydown', { key: 'ArrowRight' });
		await day.trigger('click');
		await nextTick();
		expect(wrapper.emitted('select')).toBeUndefined();
		expect(wrapper.findAll('button[disabled]')).toHaveLength(42 + 2);
		wrapper.unmount();
	});

	it('gives only in-month days an id, so ids are unique', () => {
		const wrapper = mount(BoCalendar, { props: { id: 'cal' } });
		const ids = wrapper.findAll('button[id]').map((button) => button.attributes('id'));
		expect(ids).toHaveLength(31);
		expect(new Set(ids).size).toBe(31);
	});

	describe('in a time zone ahead of UTC', () => {
		const originalTz = process.env['TZ'];

		beforeEach(() => {
			vi.useRealTimers();
			// UTC+14: the local midnight of a day is still the previous day in UTC.
			process.env['TZ'] = 'Pacific/Kiritimati';
			vi.useFakeTimers({ now: new Date(2026, 2, 18, 10), toFake: ['Date'] });
		});

		afterEach(() => {
			process.env['TZ'] = originalTz;
		});

		it('builds day ids from local date parts', async () => {
			expect(new Date(2026, 2, 12).getTimezoneOffset()).toBe(-14 * 60);
			expect(new Date(2026, 2, 12).toISOString().slice(0, 10)).toBe('2026-03-11');
			const wrapper = mount(BoCalendar, {
				attachTo: document.body,
				props: { id: 'cal', modelValue: new Date(2026, 2, 12) },
			});
			const selected = selectedButton(wrapper);
			expect(selected.text()).toBe('12');
			expect(selected.attributes('id')).toBe('cal-2026-03-12');
			expect(wrapper.find('#cal-2026-03-01').text()).toBe('1');

			await selected.trigger('keydown', { key: 'ArrowDown' });
			await nextTick();
			expect(document.activeElement?.id).toBe('cal-2026-03-19');
			expect(document.activeElement?.textContent?.trim()).toBe('19');
			wrapper.unmount();
		});
	});

	it('moves to the next day with ArrowLeft in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(BoCalendar, {
			attachTo: document.body,
			props: { id: 'cal', modelValue: new Date(2026, 2, 31) },
		});
		try {
			await selectedButton(wrapper).trigger('keydown', { key: 'ArrowLeft' });
			await nextTick();
			expect(document.activeElement?.id).toBe('cal-2026-04-01');
		} finally {
			wrapper.unmount();
			document.body.style.direction = '';
		}
	});
});
