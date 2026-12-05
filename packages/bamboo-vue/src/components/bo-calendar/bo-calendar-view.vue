<template>
	<div :id="id" :data-testid="dataTestId" :class="CALENDAR_MANIFEST.styles.base">
		<div :class="CALENDAR_MANIFEST.styles.months">
			<div :class="CALENDAR_MANIFEST.styles.nav">
				<button
					type="button"
					aria-label="Previous month"
					:class="CALENDAR_MANIFEST.styles.navButton"
					:disabled="!canGoBack"
					@click="changeMonth(-1)"
				>
					<bo-icon icon="chevron_left" />
				</button>
				<button
					type="button"
					aria-label="Next month"
					:class="CALENDAR_MANIFEST.styles.navButton"
					:disabled="!canGoForward"
					@click="changeMonth(1)"
				>
					<bo-icon icon="chevron_right" />
				</button>
			</div>
			<div
				v-for="(month, monthIndex) in months"
				:key="month.key"
				:class="CALENDAR_MANIFEST.styles.month"
			>
				<div :class="CALENDAR_MANIFEST.styles.caption">
					<span
						:id="`${id}-caption-${monthIndex}`"
						:class="CALENDAR_MANIFEST.styles.captionLabel"
						aria-live="polite"
						>{{ month.label }}</span
					>
				</div>
				<div
					role="grid"
					:aria-labelledby="`${id}-caption-${monthIndex}`"
					:class="CALENDAR_MANIFEST.styles.grid"
				>
					<div role="row" :class="CALENDAR_MANIFEST.styles.weekdays">
						<span
							v-for="weekday in weekdays"
							:key="weekday.long"
							role="columnheader"
							:aria-label="weekday.long"
							:class="CALENDAR_MANIFEST.styles.weekday"
							>{{ weekday.short }}</span
						>
					</div>
					<div
						v-for="(week, weekIndex) in month.weeks"
						:key="weekIndex"
						role="row"
						:class="CALENDAR_MANIFEST.styles.week"
					>
						<div
							v-for="day in week"
							:key="day.key"
							role="gridcell"
							:aria-selected="day.selected && !day.hidden ? 'true' : undefined"
							:data-range-start="day.stripStart && !day.hidden ? 'true' : undefined"
							:data-range-end="day.stripEnd && !day.hidden ? 'true' : undefined"
							:class="CALENDAR_MANIFEST.styles.cell"
						>
							<button
								v-if="!day.hidden"
								:id="day.outside ? undefined : dayId(day.key)"
								type="button"
								:disabled="day.disabled"
								:aria-label="day.label"
								:aria-current="day.today ? 'date' : undefined"
								:tabindex="!day.outside && day.key === tabStopKey ? 0 : -1"
								:class="dayClasses(day)"
								@click="pick(day)"
								@focus="onDayFocus(day)"
								@keydown="onDayKeydown(day.date, $event)"
							>
								{{ day.date.getDate() }}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
/**
 * Internal month grid shared by `BoCalendar` (single date) and `BoRangeCalendar` (date range).
 * It owns navigation, keyboard focus and rendering; the public components own the model.
 */
import type { BoDateRange } from '@workspace/bamboo-core';
import { CALENDAR_MANIFEST } from '@workspace/bamboo-core';
import { computed, nextTick, ref, watch } from 'vue';
import {
	addDays,
	dateKey,
	isSameDay,
	startOfDay,
	startOfMonth,
} from '#/components/bo-calendar/calendar-dates.js';
import { BoIcon } from '#/components/bo-icon/index.js';
import { isRtl } from '#/composables/internal/direction.js';

interface CalendarViewProps {
	id: string;
	dataTestId?: string;
	mode: 'single' | 'range';
	selected?: Date;
	range?: BoDateRange;
	numberOfMonths?: number;
	minDate?: Date;
	maxDate?: Date;
	disabledDates?: Date[];
	disabled?: boolean;
	locale?: string;
}

interface CalendarDay {
	date: Date;
	key: string;
	label: string;
	outside: boolean;
	/** If `true`, the day is an outside day that another visible month already shows. */
	hidden: boolean;
	disabled: boolean;
	today: boolean;
	selected: boolean;
	rangeStart: boolean;
	rangeEnd: boolean;
	rangeMiddle: boolean;
	/** If `true`, the cell starts the accent strip behind a range of more than one day. */
	stripStart: boolean;
	/** If `true`, the cell ends the accent strip behind a range of more than one day. */
	stripEnd: boolean;
}

const props = withDefaults(defineProps<CalendarViewProps>(), {
	numberOfMonths: 1,
	locale: () => CALENDAR_MANIFEST.defaults.locale,
	disabled: () => CALENDAR_MANIFEST.defaults.disabled,
});

const emit = defineEmits<{
	(event: 'pick', date: Date): void;
}>();

/** The date whose month the calendar shows first: the selected date or the range start. */
const anchor = computed<Date | undefined>(() => {
	return props.mode === 'range' ? (props.range?.start ?? props.range?.end) : props.selected;
});

const firstMonth = ref(startOfMonth(anchor.value ?? initialDate()));
const focusedKey = ref<string>();

const visibleMonths = computed(() => {
	return Array.from({ length: Math.max(1, props.numberOfMonths) }, (_, index) => {
		return new Date(firstMonth.value.getFullYear(), firstMonth.value.getMonth() + index, 1);
	});
});

const weekdays = computed(() => {
	const short = new Intl.DateTimeFormat(props.locale, { weekday: 'short' });
	const long = new Intl.DateTimeFormat(props.locale, { weekday: 'long' });
	// 7 January 2024 is a Sunday.
	return Array.from({ length: 7 }, (_, index) => {
		const date = new Date(2024, 0, 7 + index);
		return { short: short.format(date), long: long.format(date) };
	});
});

const months = computed(() => {
	const captionFormat = new Intl.DateTimeFormat(props.locale, { month: 'long', year: 'numeric' });
	const dayFormat = new Intl.DateTimeFormat(props.locale, { dateStyle: 'full' });
	const today = startOfDay(new Date());
	return visibleMonths.value.map((month) => {
		const gridStart = addDays(month, -month.getDay());
		const days = Array.from({ length: 42 }, (_, index) => {
			const date = addDays(gridStart, index);
			const outside = date.getMonth() !== month.getMonth();
			return {
				date,
				key: dateKey(date),
				label: dayFormat.format(date),
				outside,
				hidden: outside && isMonthVisible(date),
				disabled: isDisabled(date),
				today: isSameDay(date, today),
				...selectionState(date),
			} satisfies CalendarDay;
		});
		return {
			key: dateKey(month),
			label: captionFormat.format(month),
			days,
			weeks: Array.from({ length: 6 }, (_, week) => days.slice(week * 7, week * 7 + 7)),
		};
	});
});

/** The in-month day keys, so that keyboard focus and the tab stop skip outside days. */
const visibleDays = computed(() => {
	return months.value.flatMap((month) => month.days.filter((day) => !day.outside));
});

/** The single day that is reachable with Tab (roving tab index). */
const tabStopKey = computed(() => {
	const days = visibleDays.value;
	const has = (key: string | undefined) =>
		key !== undefined && days.some((day) => day.key === key && !day.disabled);
	const candidates = [
		focusedKey.value,
		anchor.value ? dateKey(anchor.value) : undefined,
		days.find((day) => day.today)?.key,
	];
	return candidates.find(has) ?? days.find((day) => !day.disabled)?.key;
});

const canGoBack = computed(() => {
	return !props.disabled && (!props.minDate || startOfMonth(props.minDate) < firstMonth.value);
});

const canGoForward = computed(() => {
	const lastMonth = visibleMonths.value.at(-1) ?? firstMonth.value;
	return !props.disabled && (!props.maxDate || startOfMonth(props.maxDate) > lastMonth);
});

// Show the month of the model when it changes from outside, unless it's already visible.
watch(anchor, (date) => {
	if (date) {
		showMonthOf(date);
	}
});

function initialDate(): Date {
	const today = startOfDay(new Date());
	if (props.minDate && today < startOfDay(props.minDate)) {
		return props.minDate;
	}
	if (props.maxDate && today > startOfDay(props.maxDate)) {
		return props.maxDate;
	}
	return today;
}

function selectionState(date: Date) {
	if (props.mode === 'single') {
		const selected = Boolean(props.selected && isSameDay(props.selected, date));
		return {
			selected,
			rangeStart: false,
			rangeEnd: false,
			rangeMiddle: false,
			stripStart: false,
			stripEnd: false,
		};
	}
	const start = props.range?.start;
	const end = props.range?.end;
	const first = start ?? end;
	const last = end ?? start;
	const rangeStart = Boolean(first && isSameDay(first, date));
	const rangeEnd = Boolean(last && isSameDay(last, date));
	const rangeMiddle = Boolean(first && last && date > startOfDay(first) && date < startOfDay(last));
	const spansDays = Boolean(first && last && !isSameDay(first, last));
	return {
		selected: rangeStart || rangeEnd || rangeMiddle,
		rangeStart,
		rangeEnd,
		rangeMiddle,
		stripStart: spansDays && rangeStart,
		stripEnd: spansDays && rangeEnd,
	};
}

function dayClasses(day: CalendarDay): string[] {
	const styles = CALENDAR_MANIFEST.styles;
	const classes: string[] = [styles.day];
	if (day.today) classes.push(styles.dayToday);
	if (day.outside) classes.push(styles.dayOutside);
	if (day.disabled) classes.push(styles.dayDisabled);
	if (props.mode === 'single' && day.selected) classes.push(styles.daySelected);
	if (day.rangeMiddle) classes.push(styles.dayRangeMiddle);
	if (day.rangeStart) classes.push(styles.dayRangeStart);
	if (day.rangeEnd) classes.push(styles.dayRangeEnd);
	return classes;
}

function isDisabled(date: Date): boolean {
	if (props.disabled) {
		return true;
	}
	return Boolean(
		(props.minDate && date < startOfDay(props.minDate)) ||
		(props.maxDate && date > startOfDay(props.maxDate)) ||
		props.disabledDates?.some((disabledDate) => isSameDay(date, disabledDate)),
	);
}

function isMonthVisible(date: Date): boolean {
	const month = startOfMonth(date).getTime();
	return visibleMonths.value.some((visible) => visible.getTime() === month);
}

/** Scrolls the smallest distance that brings the month of `date` into view. */
function showMonthOf(date: Date): void {
	if (isMonthVisible(date)) {
		return;
	}
	const target = startOfMonth(date);
	firstMonth.value =
		target < firstMonth.value
			? target
			: new Date(target.getFullYear(), target.getMonth() - (visibleMonths.value.length - 1), 1);
}

function changeMonth(offset: number): void {
	if (props.disabled) {
		return;
	}
	firstMonth.value = new Date(
		firstMonth.value.getFullYear(),
		firstMonth.value.getMonth() + offset,
		1,
	);
}

function dayId(key: string): string {
	return `${props.id}-${key}`;
}

function onDayFocus(day: CalendarDay): void {
	if (!day.outside) {
		focusedKey.value = day.key;
	}
}

function keyboardTarget(date: Date, event: KeyboardEvent): Date | undefined {
	// Days run along the line of text, so right-to-left text puts the next day on the left.
	const forward = isRtl(event.target as Element) ? -1 : 1;
	switch (event.key) {
		case 'ArrowLeft':
			return addDays(date, -forward);
		case 'ArrowRight':
			return addDays(date, forward);
		case 'ArrowUp':
			return addDays(date, -7);
		case 'ArrowDown':
			return addDays(date, 7);
		case 'Home':
			return addDays(date, -date.getDay());
		case 'End':
			return addDays(date, 6 - date.getDay());
		case 'PageUp':
		case 'PageDown': {
			const step = (event.key === 'PageUp' ? -1 : 1) * (event.shiftKey ? 12 : 1);
			const target = new Date(date.getFullYear(), date.getMonth() + step, 1);
			const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
			target.setDate(Math.min(date.getDate(), lastDay));
			return target;
		}
		default:
			return undefined;
	}
}

function onDayKeydown(date: Date, event: KeyboardEvent): void {
	const target = keyboardTarget(date, event);
	if (!target) {
		return;
	}
	event.preventDefault();
	if (props.disabled) {
		return;
	}
	showMonthOf(target);
	focusedKey.value = dateKey(target);
	void nextTick(() => {
		document.getElementById(dayId(dateKey(target)))?.focus();
	});
}

function pick(day: CalendarDay): void {
	if (props.disabled || day.disabled) {
		return;
	}
	focusedKey.value = day.key;
	showMonthOf(day.date);
	emit('pick', new Date(day.date));
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/calendar.manifest.css';
</style>
