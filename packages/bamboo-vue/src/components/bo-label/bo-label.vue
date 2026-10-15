<template>
	<label
		:id="id"
		:data-testid="dataTestId"
		:for="props.for"
		:class="classValues"
		:aria-label="ariaLabel"
	>
		<slot />
		<span v-if="required" :class="requiredClasses()" aria-hidden="true">*</span>
	</label>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	LABEL_MANIFEST,
	mergeTwClasses,
	type BoLabelProps,
} from '@workspace/bamboo-core';
import { Comment, computed, Fragment, Text, useSlots, type VNode } from 'vue';

const props = withDefaults(defineProps<BoLabelProps>(), {
	id: () => generateComponentId('label'),
	dataTestId: () => generateDataTestId('label'),
	required: () => LABEL_MANIFEST.defaults.required,
	disabled: () => LABEL_MANIFEST.defaults.disabled,
	size: () => LABEL_MANIFEST.defaults.size,
});

const classValues = computed<string>(() =>
	mergeTwClasses(
		LABEL_MANIFEST.styles.base,
		LABEL_MANIFEST.styles.size[props.size || 'default'],
		props.disabled ? LABEL_MANIFEST.styles.disabled : '',
	),
);

const slots = useSlots();

function hasVisibleContent(nodes: VNode[]): boolean {
	return nodes.some((node) => {
		if (node.type === Comment) {
			return false;
		}
		if (node.type === Text) {
			return String(node.children ?? '').trim() !== '';
		}
		if (node.type === Fragment && Array.isArray(node.children)) {
			return hasVisibleContent(node.children as VNode[]);
		}
		return true;
	});
}

// The asterisk follows the text directly, so it only cancels the flex gap when there's text.
function requiredClasses(): string {
	const content = slots['default']?.() ?? [];
	return mergeTwClasses(
		LABEL_MANIFEST.styles.required,
		hasVisibleContent(content) ? LABEL_MANIFEST.styles.requiredAfterContent : '',
	);
}
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/label.manifest.css';
</style>
