<template>
	<div :id="id" :data-testid="dataTestId" :class="DATE_PICKER_MANIFEST.styles.base">
		<bo-popover v-model:open="open" placement="bottom-start">
			<bo-popover-trigger :class="DATE_PICKER_MANIFEST.styles.trigger" :disabled="disabled">
				<bo-icon icon="calendar" :class="DATE_PICKER_MANIFEST.styles.icon" />
				<span :class="valueClasses">{{ formattedValue || placeholder }}</span>
			</bo-popover-trigger>
			<bo-popover-content :class="DATE_PICKER_MANIFEST.styles.content">
				<bo-calendar
					:model-value="model"
					:locale="locale"
					@update:model-value="setDate"
					@select="open = false"
				/>
			</bo-popover-content>
		</bo-popover>
	</div>
</template>

<script setup lang="ts">
import type { BoDatePickerProps } from '@workspace/bamboo-core';
import {
	DATE_PICKER_MANIFEST,
	generateComponentId,
	generateDataTestId,
} from '@workspace/bamboo-core';
import { computed } from 'vue';
import { BoCalendar } from '#/components/bo-calendar/index.js';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '#/components/bo-popover/index.js';

const props = withDefaults(defineProps<BoDatePickerProps>(), {
	id: () => generateComponentId('date-picker'),
	dataTestId: () => generateDataTestId('date-picker'),
	placeholder: () => DATE_PICKER_MANIFEST.defaults.placeholder,
	locale: () => DATE_PICKER_MANIFEST.defaults.locale,
	disabled: () => DATE_PICKER_MANIFEST.defaults.disabled,
});

const model = defineModel<Date | undefined>({ default: undefined });
/** Whether the calendar popover is open. Bind it with `v-model:open`. */
const open = defineModel<boolean>('open', { default: false });

const formattedValue = computed(() => {
	return model.value
		? new Intl.DateTimeFormat(props.locale, { dateStyle: 'medium' }).format(model.value)
		: '';
});
const valueClasses = computed(() => {
	return [
		DATE_PICKER_MANIFEST.styles.value,
		formattedValue.value ? '' : DATE_PICKER_MANIFEST.styles.placeholder,
	];
});

function setDate(value: Date | undefined): void {
	model.value = value;
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/date-picker.manifest.css';
</style>
