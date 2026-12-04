<template>
	<bo-calendar-view
		:id="id"
		:data-test-id="dataTestId"
		mode="single"
		:selected="model"
		:min-date="minDate"
		:max-date="maxDate"
		:disabled-dates="disabledDates"
		:disabled="disabled"
		:locale="locale"
		@pick="select"
	/>
</template>

<script setup lang="ts">
import type { BoCalendarProps } from '@workspace/bamboo-core';
import { CALENDAR_MANIFEST, generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import BoCalendarView from '#/components/bo-calendar/bo-calendar-view.vue';

const props = withDefaults(defineProps<BoCalendarProps>(), {
	id: () => generateComponentId('calendar'),
	dataTestId: () => generateDataTestId('calendar'),
	locale: () => CALENDAR_MANIFEST.defaults.locale,
	disabled: () => CALENDAR_MANIFEST.defaults.disabled,
});

const emit = defineEmits<{
	(event: 'select', payload: Date): void;
}>();

const model = defineModel<Date | undefined>({ default: undefined });

function select(date: Date): void {
	if (props.disabled) {
		return;
	}
	model.value = new Date(date);
	emit('select', new Date(date));
}
</script>
