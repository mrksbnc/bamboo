<template>
	<bo-calendar-view
		:id="id"
		:data-test-id="dataTestId"
		:class="RANGE_CALENDAR_MANIFEST.styles.base"
		mode="range"
		:range="model"
		:number-of-months="numberOfMonths"
		:min-date="minDate"
		:max-date="maxDate"
		:locale="locale"
		@pick="pick"
	/>
</template>

<script setup lang="ts">
import type { BoDateRange, BoRangeCalendarProps } from '@workspace/bamboo-core';
import {
	generateComponentId,
	generateDataTestId,
	RANGE_CALENDAR_MANIFEST,
} from '@workspace/bamboo-core';
import BoCalendarView from '#/components/bo-calendar/bo-calendar-view.vue';

withDefaults(defineProps<BoRangeCalendarProps>(), {
	id: () => generateComponentId('range-calendar'),
	dataTestId: () => generateDataTestId('range-calendar'),
	locale: () => RANGE_CALENDAR_MANIFEST.defaults.locale,
	numberOfMonths: () => RANGE_CALENDAR_MANIFEST.defaults.numberOfMonths,
});

const model = defineModel<BoDateRange>({
	default: () => ({}),
});

/**
 * The first pick starts a new range. The second pick ends it, or starts it again when it's
 * earlier than the start.
 */
function pick(date: Date): void {
	const { start, end } = model.value;
	if (!start || end || date < start) {
		model.value = { start: date };
		return;
	}
	model.value = { start, end: date };
}
</script>
