<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		role="option"
		:aria-selected="selected ? 'true' : 'false'"
		:aria-disabled="isDisabled ? 'true' : undefined"
		:data-state="selected ? 'checked' : 'unchecked'"
		:data-highlighted="highlighted ? '' : undefined"
		:data-disabled="isDisabled ? '' : undefined"
		:class="SELECT_MANIFEST.styles.option"
		@click="select"
		@pointermove="onPointermove"
		@pointerleave="onPointerleave"
	>
		<span :class="SELECT_MANIFEST.styles.optionText">
			<span :class="SELECT_MANIFEST.styles.optionLabel">{{ label }}</span>
			<span v-if="description" :class="SELECT_MANIFEST.styles.optionDescription">
				{{ description }}
			</span>
		</span>
		<span :class="SELECT_MANIFEST.styles.optionIndicator">
			<bo-icon v-if="selected" icon="check" aria-hidden="true" />
		</span>
	</div>
</template>

<script setup lang="ts">
import {
	SELECT_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoSelectOptionItem,
} from '@workspace/bamboo-core';
import { computed, inject, onBeforeUnmount } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { selectContextKey, type SelectOptionRecord } from '#/components/bo-select/keys.js';

interface BoSelectOptionProps extends BoSelectOptionItem {
	/** The id of the option element. If you don't set it, Bamboo generates one. */
	id?: string;
	/** The test id of the option element. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
}

const props = withDefaults(defineProps<BoSelectOptionProps>(), {
	id: () => generateComponentId('select-option'),
	dataTestId: () => generateDataTestId('select-option'),
});

const context = inject(selectContextKey, undefined);
const selected = computed(() => {
	return context?.isSelected(props.value) ?? false;
});
const isDisabled = computed(() => {
	return !!props.disabled || !!context?.isDisabled.value;
});
const highlighted = computed(() => {
	return context?.highlightedId.value === props.id;
});
const record = computed<SelectOptionRecord>(() => {
	return {
		id: props.id,
		value: props.value,
		label: props.label,
		description: props.description,
		disabled: props.disabled,
	};
});

// Register during setup, so that the trigger shows the label of a slot option before the
// list opens for the first time.
const unregister = context?.register(record);

function select(): void {
	context?.select(props.value, isDisabled.value);
}

function onPointermove(): void {
	if (!isDisabled.value && !highlighted.value) {
		context?.highlight(props.id);
	}
}

function onPointerleave(): void {
	if (highlighted.value) {
		context?.highlight(undefined);
	}
}

onBeforeUnmount(() => unregister?.());
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/select.manifest.css';
</style>
