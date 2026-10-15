<template>
	<div
		:data-testid="dataTestId"
		:data-orientation="orientation"
		:data-disabled="disabled ? '' : undefined"
		:class="SLIDER_MANIFEST.styles.base"
		:style="rootStyle"
	>
		<div :class="SLIDER_MANIFEST.styles.track" aria-hidden="true">
			<div :class="SLIDER_MANIFEST.styles.range" />
		</div>
		<input
			:id="id"
			ref="inputRef"
			type="range"
			:class="SLIDER_MANIFEST.styles.input"
			:min="min"
			:max="max"
			:step="step"
			:value="model"
			:name="name"
			:disabled="disabled"
			:inputmode="inputMode"
			:aria-label="ariaLabel"
			:aria-labelledby="ariaLabelledBy"
			:aria-describedby="ariaDescribedBy"
			:aria-orientation="orientation"
			@input="onInput"
		/>
	</div>
</template>

<script setup lang="ts">
import {
	SLIDER_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoSliderProps,
} from '@workspace/bamboo-core';
import { computed, useTemplateRef, type StyleValue } from 'vue';

const props = withDefaults(defineProps<BoSliderProps>(), {
	id: () => generateComponentId('slider'),
	dataTestId: () => generateDataTestId('slider'),
	min: () => SLIDER_MANIFEST.defaults.min,
	max: () => SLIDER_MANIFEST.defaults.max,
	step: () => SLIDER_MANIFEST.defaults.step,
	orientation: () => SLIDER_MANIFEST.defaults.orientation,
});
const model = defineModel<number>({ default: 0 });
const inputRef = useTemplateRef<HTMLInputElement>('inputRef');
const min = computed(() => {
	return props.min ?? SLIDER_MANIFEST.defaults.min;
});
const max = computed(() => {
	return props.max ?? SLIDER_MANIFEST.defaults.max;
});
const step = computed(() => {
	return props.step ?? SLIDER_MANIFEST.defaults.step;
});
/** The value as a fraction of the range, clamped to 0 to 1. The filled range reads it. */
const fraction = computed(() => {
	const span = max.value - min.value;
	if (span <= 0) {
		return 0;
	}
	return Math.min(1, Math.max(0, (Number(model.value) - min.value) / span));
});
const rootStyle = computed<StyleValue>(() => {
	return { '--bo-slider-fraction': String(fraction.value) };
});

function onInput(event: Event): void {
	model.value = Number((event.target as HTMLInputElement).value);
}

defineExpose({ inputRef });
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/slider.manifest.css';
</style>
