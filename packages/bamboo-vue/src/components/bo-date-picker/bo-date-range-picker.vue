<template>
	<div :id="id" :data-testid="dataTestId" :class="DATE_RANGE_PICKER_MANIFEST.styles.base">
		<bo-popover v-model:open="open" placement="bottom-start">
			<bo-popover-trigger :class="DATE_RANGE_PICKER_MANIFEST.styles.trigger" :disabled="disabled">
				<bo-icon icon="calendar" :class="DATE_RANGE_PICKER_MANIFEST.styles.icon" />
				<span :class="valueClasses">{{ formattedValue || placeholder }}</span>
			</bo-popover-trigger>
			<bo-popover-content :class="DATE_RANGE_PICKER_MANIFEST.styles.content">
				<bo-range-calendar :model-value="model" :locale="locale" @update:model-value="setRange" />
			</bo-popover-content>
		</bo-popover>
	</div>
</template>

<script setup lang="ts">
import type { BoDateRange, BoDateRangePickerProps } from '@workspace/bamboo-core';
import {
	DATE_RANGE_PICKER_MANIFEST,
	generateComponentId,
	generateDataTestId,
} from '@workspace/bamboo-core';
import { computed } from 'vue';
import BoRangeCalendar from '#/components/bo-date-picker/bo-range-calendar.vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '#/components/bo-popover/index.js';

const props = withDefaults(defineProps<BoDateRangePickerProps>(), {
	id: () => generateComponentId('date-range-picker'),
	dataTestId: () => generateDataTestId('date-range-picker'),
	placeholder: () => DATE_RANGE_PICKER_MANIFEST.defaults.placeholder,
	locale: () => DATE_RANGE_PICKER_MANIFEST.defaults.locale,
	disabled: () => DATE_RANGE_PICKER_MANIFEST.defaults.disabled,
});

const model = defineModel<BoDateRange>({
	default: () => ({}),
});
/** Whether the calendar popover is open. Bind it with `v-model:open`. */
const open = defineModel<boolean>('open', { default: false });

const formattedValue = computed(() => {
	const formatter = new Intl.DateTimeFormat(props.locale, { dateStyle: 'medium' });
	return model.value.start && model.value.end
		? `${formatter.format(model.value.start)} – ${formatter.format(model.value.end)}`
		: '';
});
const valueClasses = computed(() => {
	return [
		DATE_RANGE_PICKER_MANIFEST.styles.value,
		formattedValue.value ? '' : DATE_RANGE_PICKER_MANIFEST.styles.placeholder,
	];
});

function setRange(value: BoDateRange): void {
	model.value = value;
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/date-picker.manifest.css';
</style>
