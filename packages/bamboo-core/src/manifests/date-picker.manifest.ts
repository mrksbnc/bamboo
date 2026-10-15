import type {
	DatePickerManifest,
	DateRangePickerManifest,
	RangeCalendarManifest,
} from '../definitions/bo-date-picker.js';

export const DATE_PICKER_MANIFEST = {
	meta: { name: 'Date Picker', version: '1.1.0' },
	styles: {
		base: 'bo-date-picker',
		trigger: 'bo-date-picker__trigger',
		icon: 'bo-date-picker__icon',
		value: 'bo-date-picker__value',
		placeholder: 'bo-date-picker__value--placeholder',
		content: 'bo-date-picker__content',
	},
	defaults: {
		placeholder: 'Select date',
		locale: 'en-US',
		disabled: false,
	},
} as const satisfies DatePickerManifest;

export const RANGE_CALENDAR_MANIFEST = {
	meta: { name: 'Range Calendar', version: '1.1.0' },
	styles: { base: 'bo-range-calendar' },
	defaults: {
		locale: 'en-US',
		numberOfMonths: 2,
	},
} as const satisfies RangeCalendarManifest;

export const DATE_RANGE_PICKER_MANIFEST = {
	meta: { name: 'Date Range Picker', version: '1.1.0' },
	styles: {
		base: 'bo-date-range-picker',
		trigger: 'bo-date-range-picker__trigger',
		icon: 'bo-date-range-picker__icon',
		value: 'bo-date-range-picker__value',
		placeholder: 'bo-date-range-picker__value--placeholder',
		content: 'bo-date-range-picker__content',
	},
	defaults: {
		placeholder: 'Select date range',
		locale: 'en-US',
		disabled: false,
	},
} as const satisfies DateRangePickerManifest;
