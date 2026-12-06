<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:role="role"
		:class="containerClassValues"
		:aria-live="ariaLive"
		:aria-label="ariaLabel"
		:aria-busy="ariaBusy"
	>
		<div :class="dotsClassValues" :style="styleValues" aria-hidden="true">
			<div
				v-for="(delayClass, index) in LOADING_PULSE_MANIFEST.styles.animation"
				:key="index"
				:class="[dotClassValues, delayClass]"
			></div>
		</div>
		<bo-text
			v-if="loaderText"
			:class="LOADING_PULSE_MANIFEST.styles.text"
			:font-size="pulseLabelFontSize"
			:variant="pulseLabelVariant"
			>{{ loaderText }}</bo-text
		>
	</div>
</template>

<script lang="ts" setup>
import {
	generateComponentId,
	generateDataTestId,
	getValidOrFallbackColorFromStr,
	LOADING_PULSE_MANIFEST,
	mergeTwClasses,
	type BoFontSize,
	type BoLoadingPulseProps,
	type BoTextVariant,
} from '@workspace/bamboo-core';
import { computed, type StyleValue } from 'vue';
import { BoText } from '#/components/bo-text/index.js';

const props = withDefaults(defineProps<BoLoadingPulseProps>(), {
	id: () => generateComponentId('loading-pulse'),
	dataTestId: () => generateDataTestId('loading-pulse'),
	role: () => LOADING_PULSE_MANIFEST.defaults.role,
	size: () => LOADING_PULSE_MANIFEST.defaults.size,
	variant: () => LOADING_PULSE_MANIFEST.defaults.variant,
	textPosition: () => LOADING_PULSE_MANIFEST.defaults.textPosition,
	ariaLabel: 'Loading',
});

const pulseLabelFontSize = computed<BoFontSize>(() => {
	return LOADING_PULSE_MANIFEST.styles.labelFontSize[props.size || 'default'];
});

const pulseLabelVariant = computed<BoTextVariant>(() => {
	return LOADING_PULSE_MANIFEST.styles.labelVariant[props.variant || 'primary'];
});

const dotsClassValues = computed<string>(() => {
	return mergeTwClasses(
		LOADING_PULSE_MANIFEST.styles.base,
		LOADING_PULSE_MANIFEST.styles.dots[props.size || 'default'],
		LOADING_PULSE_MANIFEST.styles.variant[props.variant || 'primary'],
	);
});

const containerClassValues = computed<string>(() => {
	return mergeTwClasses(
		LOADING_PULSE_MANIFEST.styles.container,
		LOADING_PULSE_MANIFEST.styles.textPosition[props.textPosition || 'after'],
	);
});

const dotClassValues = computed<string>(() => {
	return mergeTwClasses(
		LOADING_PULSE_MANIFEST.styles.dot,
		LOADING_PULSE_MANIFEST.styles.size[props.size || 'default'],
	);
});

const styleValues = computed<StyleValue>(() => {
	if (props.customColor) {
		return {
			color: getValidOrFallbackColorFromStr(props.customColor),
		};
	}
	return {};
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/loading-pulse.manifest.css';
</style>
