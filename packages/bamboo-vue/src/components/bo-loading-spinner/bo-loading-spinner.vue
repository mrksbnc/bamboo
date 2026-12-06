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
		<div :class="trackClassValues" :style="styleValues" aria-hidden="true">
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path class="bo-loading-spinner__ring" d="M21 12a9 9 0 1 1-9-9" />
			</svg>
		</div>
		<bo-text
			v-if="loaderText"
			:font-size="spinnerLabelFontSize"
			:class="textClassValues"
			:variant="spinnerLabelVariant"
			>{{ loaderText }}</bo-text
		>
	</div>
</template>

<script lang="ts" setup>
import {
	generateComponentId,
	generateDataTestId,
	getValidOrFallbackColorFromStr,
	LOADING_SPINNER_MANIFEST,
	mergeTwClasses,
	type BoFontSize,
	type BoLoadingSpinnerProps,
	type BoTextVariant,
} from '@workspace/bamboo-core';
import { computed, type StyleValue } from 'vue';
import { BoText } from '#/components/bo-text/index.js';

const props = withDefaults(defineProps<BoLoadingSpinnerProps>(), {
	id: () => generateComponentId('loading-spinner'),
	dataTestId: () => generateDataTestId('loading-spinner'),
	role: () => LOADING_SPINNER_MANIFEST.defaults.role,
	size: () => LOADING_SPINNER_MANIFEST.defaults.size,
	variant: () => LOADING_SPINNER_MANIFEST.defaults.variant,
	textPosition: () => LOADING_SPINNER_MANIFEST.defaults.textPosition,
	ariaLabel: 'Loading',
});

const spinnerLabelFontSize = computed<BoFontSize>(() => {
	return LOADING_SPINNER_MANIFEST.styles.labelFontSize[props.size || 'default'];
});

const spinnerLabelVariant = computed<BoTextVariant>(() => {
	return LOADING_SPINNER_MANIFEST.styles.labelVariant[props.variant || 'primary'];
});

const containerClassValues = computed<string>(() => {
	return mergeTwClasses(
		LOADING_SPINNER_MANIFEST.styles.container,
		LOADING_SPINNER_MANIFEST.styles.textPosition[props.textPosition || 'after'],
	);
});

const textClassValues = computed<string>(() => {
	return LOADING_SPINNER_MANIFEST.styles.text;
});

const trackClassValues = computed<string>(() => {
	return mergeTwClasses(
		LOADING_SPINNER_MANIFEST.styles.base,
		LOADING_SPINNER_MANIFEST.styles.size[props.size || 'default'],
		LOADING_SPINNER_MANIFEST.styles.variant[props.variant || 'primary'],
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
@import '@workspace/bamboo-core/manifests/loading-spinner.manifest.css';
</style>
