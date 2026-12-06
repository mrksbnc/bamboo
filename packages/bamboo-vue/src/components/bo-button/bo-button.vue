<template>
	<button
		:id="id"
		:data-testid="dataTestId"
		:type="type"
		:name="name"
		:role="role"
		:disabled="isDisabled"
		:tabindex="tabIndex"
		:class="classValues"
		:style="styleValues"
		:accesskey="accessKey"
		:aria-live="ariaLive"
		:aria-label="ariaLabel"
		:aria-pressed="pressed === undefined ? undefined : pressed ? 'true' : 'false'"
		:aria-disabled="isDisabled || isAriaDisabled ? 'true' : undefined"
		:aria-expanded="ariaExpanded"
		:aria-haspopup="ariaHasPopup"
		:aria-labelledby="ariaLabelledBy"
		:aria-describedby="ariaDescribedBy"
		:aria-busy="isLoading ? 'true' : undefined"
		@click.capture="onClickCapture"
	>
		<bo-icon
			v-if="prefixIcon"
			:class="BUTTON_MANIFEST.styles.icon"
			:icon="prefixIcon"
			:size="iconSizeValue"
		/>
		<slot></slot>
		<bo-icon
			v-if="suffixIcon"
			:class="BUTTON_MANIFEST.styles.icon"
			:icon="suffixIcon"
			:size="iconSizeValue"
		/>
		<bo-loading-pulse
			v-if="isLoading && loaderType === 'pulse'"
			:class="BUTTON_MANIFEST.styles.loader"
			:size="loaderSizeValue"
			custom-color="currentColor"
		/>
		<bo-loading-spinner
			v-else-if="isLoading"
			:class="BUTTON_MANIFEST.styles.loader"
			:size="loaderSizeValue"
			custom-color="currentColor"
		/>
	</button>
</template>

<script setup lang="ts">
import {
	BUTTON_MANIFEST,
	generateComponentId,
	generateDataTestId,
	getValidOrFallbackColorFromStr,
	type BoButtonProps,
	type BoIconSize,
	type BoLoaderSize,
} from '@workspace/bamboo-core';
import { computed, inject, useSlots, watch, type StyleValue } from 'vue';
import { buttonGroupContextKey } from '#/components/bo-button-group/keys.js';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLoadingPulse } from '#/components/bo-loading-pulse/index.js';
import { BoLoadingSpinner } from '#/components/bo-loading-spinner/index.js';
import { warnInDevelopment } from '#/composables/internal/warn.js';

const props = withDefaults(defineProps<BoButtonProps>(), {
	id: () => generateComponentId('button'),
	dataTestId: () => generateDataTestId('button'),
	kind: () => BUTTON_MANIFEST.defaults.kind,
	shape: () => BUTTON_MANIFEST.defaults.shape,
	type: () => BUTTON_MANIFEST.defaults.type,
	// `undefined` defaults stop Vue from casting these boolean props to `false`, so their ARIA
	// attributes are rendered only when the caller sets them.
	pressed: undefined,
	ariaDisabled: undefined,
	ariaExpanded: undefined,
	ariaHasPopup: undefined,
});

// `size` and `variant` have no prop defaults so that a button inside a `BoButtonGroup` can
// fall back to the group's values before the manifest defaults.
const group = inject(buttonGroupContextKey, undefined);
const slots = useSlots();
const sizeValue = computed(() => props.size ?? group?.size.value ?? BUTTON_MANIFEST.defaults.size);
const variantValue = computed(
	() => props.variant ?? group?.variant.value ?? BUTTON_MANIFEST.defaults.variant,
);

const isIconOnly = computed(() => {
	return !slots['default'] && (props.prefixIcon || props.suffixIcon);
});

const iconSizeValue = computed<BoIconSize>(() => {
	return BUTTON_MANIFEST.styles.iconSize[sizeValue.value] as BoIconSize;
});

const loaderSizeValue = computed<BoLoaderSize>(() => {
	const size = sizeValue.value || 'default';
	return BUTTON_MANIFEST.styles.loaderSize[size] as BoLoaderSize;
});

const isDisabled = computed<boolean>(() => {
	return props.disabled || props.isLoading;
});

const isAriaDisabled = computed<boolean>(() => {
	return props.ariaDisabled === true || props.ariaDisabled === 'true';
});

/**
 * A button with `ariaDisabled` stays focusable, so it still receives clicks. Stop them in the
 * capture phase, before any `@click` listener of the parent runs, and prevent form submission.
 */
function onClickCapture(event: MouseEvent): void {
	if (isAriaDisabled.value) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
}

const cursorClassValues = computed<string>(() => {
	if (props.isLoading) {
		return BUTTON_MANIFEST.styles.cursor.loading;
	}

	if (props.disabled || isAriaDisabled.value) {
		return BUTTON_MANIFEST.styles.cursor.disabled;
	}

	return BUTTON_MANIFEST.styles.cursor.default;
});

const classValues = computed<string>(() => {
	const kind = props.kind ?? BUTTON_MANIFEST.defaults.kind;
	const shape = props.shape ?? BUTTON_MANIFEST.defaults.shape;
	const variant = variantValue.value;
	const size = sizeValue.value;

	const sizeClass = isIconOnly.value
		? BUTTON_MANIFEST.styles.iconOnlySize[size]
		: BUTTON_MANIFEST.styles.size[size];

	const widthClass = props.fullWidth ? BUTTON_MANIFEST.styles.width.full : '';
	const pressedClass = props.pressed ? BUTTON_MANIFEST.styles.pressed : '';

	return [
		BUTTON_MANIFEST.styles.base,
		sizeClass,
		BUTTON_MANIFEST.styles.shape[shape],
		BUTTON_MANIFEST.styles.variants[kind][variant],
		cursorClassValues.value,
		widthClass,
		pressedClass,
		props.isLoading ? BUTTON_MANIFEST.styles.loading : '',
		props.kind === 'link' && props.linkVariantWithShadow
			? BUTTON_MANIFEST.styles.linkVariantWithShadow
			: '',
	]
		.filter(Boolean)
		.join(' ');
});

const styleValues = computed<StyleValue>(() => {
	if (!props.customColor) {
		return {};
	}

	const style: StyleValue = {};

	if (props.customColor.background) {
		style.backgroundColor = getValidOrFallbackColorFromStr(props.customColor.background);
	}

	if (props.customColor.border) {
		style.borderColor = getValidOrFallbackColorFromStr(props.customColor.border);
	}

	if (props.customColor.text) {
		style.color = getValidOrFallbackColorFromStr(props.customColor.text);
	}

	return style;
});

watch(
	isIconOnly,
	(iconOnly) => {
		if (iconOnly && !props.ariaLabel && !props.ariaLabelledBy) {
			warnInDevelopment(
				'BoButton renders without visible text. Provide `aria-label` or `aria-labelledby` for an accessible name.',
			);
		}
	},
	{ immediate: true },
);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/button.manifest.css';
</style>
