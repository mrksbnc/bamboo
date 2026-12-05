<template>
	<div :id="id" :data-testid="dataTestId" :class="PROGRESS_MANIFEST.styles.base">
		<div v-if="label || showValue" :class="PROGRESS_MANIFEST.styles.label">
			<bo-text v-if="label" font-size="sm" font-weight="medium">{{ label }}</bo-text>
			<bo-text
				v-if="showValue"
				font-size="sm"
				variant="secondary"
				:class="PROGRESS_MANIFEST.styles.value"
			>
				{{ percentage }}%
			</bo-text>
		</div>
		<div
			:role="role"
			:aria-label="ariaLabel ?? label"
			:aria-valuenow="currentValue"
			:aria-valuemin="0"
			:aria-valuemax="maxValue"
			:class="trackClasses"
		>
			<div :class="indicatorClasses" :style="{ transform: `translateX(-${100 - percentage}%)` }" />
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	PROGRESS_MANIFEST,
	type BoProgressProps,
} from '@workspace/bamboo-core';
import { computed } from 'vue';
import { BoText } from '#/components/bo-text/index.js';

const props = withDefaults(defineProps<BoProgressProps>(), {
	id: () => generateComponentId('progress'),
	dataTestId: () => generateDataTestId('progress'),
	variant: () => PROGRESS_MANIFEST.defaults.variant,
	size: () => PROGRESS_MANIFEST.defaults.size,
	max: () => PROGRESS_MANIFEST.defaults.max,
	showValue: () => PROGRESS_MANIFEST.defaults.showValue,
	role: () => PROGRESS_MANIFEST.defaults.role,
	value: 0,
});

const maxValue = computed<number>(() => {
	return props.max > 0 ? props.max : PROGRESS_MANIFEST.defaults.max;
});

const currentValue = computed<number>(() => {
	return Math.min(maxValue.value, Math.max(0, props.value));
});

const percentage = computed<number>(() => {
	return Math.round((currentValue.value / maxValue.value) * 100);
});

const trackClasses = computed<string>(() => {
	return mergeTwClasses(
		PROGRESS_MANIFEST.styles.track,
		PROGRESS_MANIFEST.styles.size[props.size || 'default'],
	);
});

const indicatorClasses = computed<string>(() => {
	return mergeTwClasses(
		PROGRESS_MANIFEST.styles.indicator,
		PROGRESS_MANIFEST.styles.variant[props.variant || 'primary'],
	);
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/progress.manifest.css';
</style>
