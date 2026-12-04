<template>
	<span
		v-html="component"
		:id="id"
		:data-testid="dataTestId"
		:role="computedRole"
		:class="classValues"
		:style="styleValues"
		:title="title"
		:aria-hidden="isDecorative ? 'true' : undefined"
		:aria-label="isDecorative ? undefined : (props.ariaLabel ?? props.title)"
	></span>
</template>

<script lang="ts" setup>
import {
	generateComponentId,
	generateDataTestId,
	getValidOrFallbackColorFromStr,
	ICON_MANIFEST,
	mergeTwClasses,
	type BoIconProps,
} from '@workspace/bamboo-core';
import { computed, type HTMLAttributes, type StyleValue } from 'vue';
import { resolveIcon } from '#/components/bo-icon/icons.js';

const props = withDefaults(defineProps<BoIconProps>(), {
	id: () => generateComponentId('icon'),
	dataTestId: () => generateDataTestId('icon'),
	decorative: undefined,
	size: () => ICON_MANIFEST.defaults.size,
	variant: () => ICON_MANIFEST.defaults.variant,
});

const component = computed<string>(() => resolveIcon(props.icon));

/** An icon with a name is meaningful unless `decorative` says otherwise. */
const isDecorative = computed<boolean>(() => {
	return props.decorative ?? !(props.ariaLabel || props.title);
});

const computedRole = computed<HTMLAttributes['role'] | undefined>(() => {
	return isDecorative.value ? undefined : (props.role ?? 'img');
});

const classValues = computed<string>(() => {
	return mergeTwClasses(
		props.cursor,
		ICON_MANIFEST.styles.base,
		ICON_MANIFEST.styles.variant[props.variant || 'current'],
		typeof props.size === 'number' ? '' : ICON_MANIFEST.styles.size[props.size || 'default'],
	);
});

const styleValues = computed<StyleValue>(() => {
	const color = props.customColor ? getValidOrFallbackColorFromStr(props.customColor) : undefined;
	const size = typeof props.size === 'number' ? `${props.size}px` : undefined;

	return {
		color,
		width: size,
		height: size,
	};
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/icon.manifest.css';
</style>
