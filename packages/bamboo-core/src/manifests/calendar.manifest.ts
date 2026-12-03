import type { CalendarManifest } from '../definitions/bo-calendar.js';

export const CALENDAR_MANIFEST = {
	meta: { name: 'Calendar', version: '1.1.0' },
	styles: {
		base: 'bo-calendar',
		months: 'bo-calendar__months',
		nav: 'bo-calendar__nav',
		navButton: 'bo-calendar__nav-button',
		month: 'bo-calendar__month',
		caption: 'bo-calendar__caption',
		captionLabel: 'bo-calendar__caption-label',
		grid: 'bo-calendar__grid',
		weekdays: 'bo-calendar__weekdays',
		weekday: 'bo-calendar__weekday',
		week: 'bo-calendar__week',
		cell: 'bo-calendar__cell',
		day: 'bo-calendar__day',
		daySelected: 'bo-calendar__day--selected',
		dayToday: 'bo-calendar__day--today',
		dayOutside: 'bo-calendar__day--outside',
		dayDisabled: 'bo-calendar__day--disabled',
		dayRangeStart: 'bo-calendar__day--range-start',
		dayRangeMiddle: 'bo-calendar__day--range-middle',
		dayRangeEnd: 'bo-calendar__day--range-end',
	},
	defaults: {
		locale: 'en-US',
		disabled: false,
	},
} as const satisfies CalendarManifest;
