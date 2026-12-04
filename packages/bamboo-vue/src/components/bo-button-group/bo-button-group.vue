<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:role="role"
		:aria-orientation="orientation"
		:class="groupClasses"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	BUTTON_GROUP_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoButtonGroupProps,
	type BoButtonGroupOrientation,
	type BoButtonSize,
	type BoButtonVariant,
} from '@workspace/bamboo-core';
import { computed, provide, ref, watch } from 'vue';
import { buttonGroupContextKey } from '#/components/bo-button-group/keys.js';

// `variant` has no prop default: items fall back to the manifest default themselves, and
// `BoButton` children keep their own variant unless the group sets one.
const props = withDefaults(defineProps<BoButtonGroupProps>(), {
	orientation: () => BUTTON_GROUP_MANIFEST.defaults.orientation,
	fullWidth: () => BUTTON_GROUP_MANIFEST.defaults.fullWidth,
	attached: () => BUTTON_GROUP_MANIFEST.defaults.attached,
	role: () => BUTTON_GROUP_MANIFEST.defaults.role,
	multiple: () => BUTTON_GROUP_MANIFEST.defaults.multiple,
	required: () => BUTTON_GROUP_MANIFEST.defaults.required,
});

const model = defineModel<string | number | (string | number)[]>();
const selectedValues = ref<Set<string | number>>(new Set());

const id = computed(() => props.id ?? generateComponentId('button-group'));
const dataTestId = computed(() => props.dataTestId ?? generateDataTestId('button-group'));
const orientation = computed<BoButtonGroupOrientation>(
	() => props.orientation ?? BUTTON_GROUP_MANIFEST.defaults.orientation,
);
const size = computed<BoButtonSize | undefined>(() => props.size);
const variant = computed<BoButtonVariant | undefined>(() => props.variant);
const groupClasses = computed(() => {
	const classes = [
		BUTTON_GROUP_MANIFEST.styles.base,
		BUTTON_GROUP_MANIFEST.styles.orientation[orientation.value],
		props.fullWidth ? BUTTON_GROUP_MANIFEST.styles.fullWidth : '',
		props.attached ? BUTTON_GROUP_MANIFEST.styles.attached.orientation[orientation.value] : '',
	];

	return classes.filter(Boolean).join(' ');
});

function initializeSelection(value: string | number | (string | number)[] | undefined): void {
	selectedValues.value = new Set(Array.isArray(value) ? value : value === undefined ? [] : [value]);
}

function select(value: string | number): void {
	if (props.multiple) {
		const nextSelection = new Set(selectedValues.value);
		if (nextSelection.has(value)) {
			if (!props.required || nextSelection.size > 1) {
				nextSelection.delete(value);
			}
		} else {
			nextSelection.add(value);
		}
		selectedValues.value = nextSelection;
		model.value = Array.from(nextSelection);
		return;
	}

	if (selectedValues.value.has(value) && !props.required) {
		selectedValues.value = new Set();
		model.value = undefined;
		return;
	}

	selectedValues.value = new Set([value]);
	model.value = value;
}

watch(model, initializeSelection, { immediate: true });

provide(buttonGroupContextKey, {
	selected: (value) => selectedValues.value.has(value),
	select,
	disabled: computed(() => false),
	size,
	variant,
	orientation,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/button-group.manifest.css';
</style>
