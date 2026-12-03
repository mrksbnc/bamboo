<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:role="role ?? (ariaLabel ? 'status' : undefined)"
		:aria-label="ariaLabel"
		:aria-busy="ariaLabel ? 'true' : undefined"
		:aria-hidden="role || ariaLabel ? undefined : 'true'"
		:class="classValues"
		:style="styleValues"
	/>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	SKELETON_MANIFEST,
	type BoSkeletonProps,
} from '@workspace/bamboo-core';
import { computed, type StyleValue } from 'vue';

const props = withDefaults(defineProps<BoSkeletonProps>(), {
	id: () => generateComponentId('skeleton'),
	dataTestId: () => generateDataTestId('skeleton'),
	variant: () => SKELETON_MANIFEST.defaults.variant,
	animated: () => SKELETON_MANIFEST.defaults.animated,
});

const classValues = computed<string>(() => {
	return mergeTwClasses(
		SKELETON_MANIFEST.styles.base,
		SKELETON_MANIFEST.styles.variant[props.variant || 'rect'],
		props.animated ? SKELETON_MANIFEST.styles.animated : '',
	);
});

const styleValues = computed<StyleValue>(() => {
	return {
		width: props.width ?? undefined,
		height: props.height ?? undefined,
	};
});
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/skeleton.manifest.css';
</style>
