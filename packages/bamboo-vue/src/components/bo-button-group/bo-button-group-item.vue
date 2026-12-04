<template>
	<button
		:id="id"
		:data-testid="dataTestId"
		:data-value="value"
		type="button"
		:disabled="isDisabled"
		:tabindex="isDisabled ? -1 : 0"
		:aria-label="ariaLabel"
		:aria-pressed="isSelected ? 'true' : 'false'"
		:aria-disabled="isDisabled ? 'true' : undefined"
		:data-state="isSelected ? 'on' : 'off'"
		:class="getClassValues()"
		@click="select"
	>
		<slot />
	</button>
</template>

<script setup lang="ts">
import {
	BUTTON_GROUP_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoButtonGroupItemProps,
} from '@workspace/bamboo-core';
import { Comment, Fragment, Text, computed, inject, useSlots, type VNode } from 'vue';
import { buttonGroupContextKey } from '#/components/bo-button-group/keys.js';

const props = withDefaults(defineProps<BoButtonGroupItemProps>(), {
	id: () => generateComponentId('button-group-item'),
	dataTestId: () => generateDataTestId('button-group-item'),
});

const context = inject(buttonGroupContextKey);
const slots = useSlots();

/** Returns `true` if the nodes contain visible text, at any depth of plain elements. */
function hasText(nodes: VNode[]): boolean {
	return nodes.some((node) => {
		if (node.type === Comment) {
			return false;
		}
		if (node.type === Text) {
			return String(node.children ?? '').trim().length > 0;
		}
		if (node.type === Fragment || typeof node.type === 'string') {
			if (typeof node.children === 'string') {
				return node.children.trim().length > 0;
			}
			return Array.isArray(node.children) && hasText(node.children as VNode[]);
		}
		return false;
	});
}

/**
 * Returns `true` if the item has content but no visible text, for example a single `bo-icon`.
 * It reads the slot, so call it only while rendering.
 */
function isIconOnly(): boolean {
	const nodes = slots['default']?.() ?? [];
	return nodes.length > 0 && !hasText(nodes);
}

const isSelected = computed(() => context?.selected(props.value) ?? false);
const isDisabled = computed(() => props.disabled || context?.disabled.value === true);

function getClassValues(): string {
	return mergeTwClasses(
		BUTTON_GROUP_MANIFEST.styles.item,
		BUTTON_GROUP_MANIFEST.styles.size[props.size ?? context?.size.value ?? 'default'],
		BUTTON_GROUP_MANIFEST.styles.variant[
			props.variant ?? context?.variant.value ?? BUTTON_GROUP_MANIFEST.defaults.variant
		],
		isSelected.value ? BUTTON_GROUP_MANIFEST.styles.selected : '',
		isIconOnly() ? BUTTON_GROUP_MANIFEST.styles.iconOnly : '',
	);
}

function select(): void {
	if (!isDisabled.value) {
		context?.select(props.value);
	}
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/button-group.manifest.css';
</style>
