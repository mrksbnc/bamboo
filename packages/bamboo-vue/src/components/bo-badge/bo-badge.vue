<template>
	<span
		:id="id"
		:data-testid="dataTestId"
		:class="classValues"
		:style="styleValues"
		:role="role"
		:aria-label="ariaLabel"
	>
		<bo-icon
			v-if="hasPrefixIcon"
			:class="BADGE_MANIFEST.styles.icon"
			:size="iconSize"
			:icon="getSafeIcon(prefixIcon)"
		/>
		<slot>
			<span v-if="label && !isCircle" :class="BADGE_MANIFEST.styles.label">{{ label }}</span>
		</slot>
		<bo-icon
			v-if="showSuffixIcon"
			:class="BADGE_MANIFEST.styles.icon"
			:icon="getSafeIcon(suffixIcon)"
			:size="iconSize"
		/>
	</span>
</template>

<script lang="ts" setup>
import {
	BADGE_MANIFEST,
	generateComponentId,
	generateDataTestId,
	getContrastTextColor,
	getValidOrFallbackColorFromStr,
	mergeTwClasses,
	type BoBadgeProps,
	type BoIconSize,
	type Icon,
} from '@workspace/bamboo-core';
import { computed, type StyleValue } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';

const props = withDefaults(defineProps<BoBadgeProps>(), {
	id: () => generateComponentId('badge'),
	dataTestId: () => generateDataTestId('badge'),
	size: () => BADGE_MANIFEST.defaults.size,
	kind: () => BADGE_MANIFEST.defaults.kind,
	shape: () => BADGE_MANIFEST.defaults.shape,
	variant: () => BADGE_MANIFEST.defaults.variant,
	cursor: () => BADGE_MANIFEST.defaults.cursor,
});

const hasPrefixIcon = computed<boolean>(() => {
	return !!props.prefixIcon && props.prefixIcon !== 'none';
});

const hasSuffixIcon = computed<boolean>(() => {
	return !!props.suffixIcon && props.suffixIcon !== 'none';
});

const isIconOnly = computed<boolean>(() => {
	return (hasPrefixIcon.value || hasSuffixIcon.value) && !props.label;
});

const isCircle = computed<boolean>(() => {
	return props.shape === 'circle' && isIconOnly.value;
});

/** A circle badge has room for one icon, so it shows the prefix icon when both are set. */
const showSuffixIcon = computed<boolean>(() => {
	return hasSuffixIcon.value && !(isCircle.value && hasPrefixIcon.value);
});

const iconSize = computed<BoIconSize>(() => {
	return BADGE_MANIFEST.styles.iconSize[props.size || 'default'];
});

const variantClass = computed<string>(() => {
	if (props.customColor) {
		return '';
	}

	const variant = props.variant || 'primary';

	const kind = !props.kind || props.kind === 'default' ? 'filled' : props.kind;

	return BADGE_MANIFEST.styles.variants[kind][variant];
});

const classValues = computed<string>(() => {
	return mergeTwClasses(
		props.cursor,
		BADGE_MANIFEST.styles.base,
		BADGE_MANIFEST.styles.shape[props.shape || 'default'],
		isCircle.value
			? BADGE_MANIFEST.styles.size.circle[props.size || 'default']
			: BADGE_MANIFEST.styles.size.default[props.size || 'default'],
		variantClass.value,
	);
});

const styleValues = computed<StyleValue>(() => {
	const style: StyleValue = {};

	if (props.customTextColor) {
		style.color = getValidOrFallbackColorFromStr(props.customTextColor);
	}

	if (props.customColor && props.kind === 'outline') {
		style.border = `1px solid ${getValidOrFallbackColorFromStr(props.customColor)}`;

		if (!props.customTextColor) {
			style.color = getValidOrFallbackColorFromStr(props.customColor);
		}
	}

	if (props.customColor && (props.kind === 'ghost' || props.kind === 'link')) {
		style.color = getValidOrFallbackColorFromStr(props.customTextColor ?? props.customColor);
	}

	if (props.customColor && (!props.kind || props.kind === 'default')) {
		style.backgroundColor = getValidOrFallbackColorFromStr(props.customColor);

		// Without a text color, the text turns white or black, whichever reads on the background.
		if (!props.customTextColor) {
			style.color = getContrastTextColor(style.backgroundColor);
		}
	}

	return style;
});

function getSafeIcon(icon?: Icon): Icon {
	return icon ?? 'none';
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/badge.manifest.css';
</style>
