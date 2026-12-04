<template>
	<label :for="id" :class="RADIO_GROUP_ITEM_MANIFEST.styles.base">
		<input
			:id="id"
			:data-testid="dataTestId"
			:name="groupName"
			:value="value"
			type="radio"
			:checked="isSelected"
			:disabled="isDisabled"
			:role="role"
			:aria-label="ariaLabel"
			:aria-describedby="describedBy"
			:class="RADIO_GROUP_ITEM_MANIFEST.styles.input"
			@change="onChange"
		/>
		<span :class="RADIO_GROUP_ITEM_MANIFEST.styles.indicator" aria-hidden="true">
			<span :class="RADIO_GROUP_ITEM_MANIFEST.styles.dot" />
		</span>
		<span
			v-if="label || description || $slots['default']"
			:class="RADIO_GROUP_ITEM_MANIFEST.styles.labelGroup"
		>
			<span v-if="label" :class="RADIO_GROUP_ITEM_MANIFEST.styles.label">{{ label }}</span>
			<span
				v-if="description"
				:id="descriptionId"
				:class="RADIO_GROUP_ITEM_MANIFEST.styles.description"
			>
				{{ description }}
			</span>
			<span v-if="$slots['default']"><slot /></span>
		</span>
	</label>
</template>

<script setup lang="ts">
import {
	RADIO_GROUP_ITEM_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoRadioGroupItemProps,
} from '@workspace/bamboo-core';
import { computed, inject } from 'vue';
import {
	radioGroupDisabledKey,
	radioGroupNameKey,
	radioGroupSetValueKey,
	radioGroupValueKey,
} from '#/components/bo-radio-group/keys.js';

const props = withDefaults(defineProps<BoRadioGroupItemProps>(), {
	id: () => generateComponentId('radio-item'),
	dataTestId: () => generateDataTestId('radio-item'),
});

const groupValue = inject(radioGroupValueKey);
const setGroupValue = inject(radioGroupSetValueKey);
const groupDisabled = inject(
	radioGroupDisabledKey,
	computed(() => {
		return false;
	}),
);
const groupName = inject(
	radioGroupNameKey,
	computed(() => {
		return generateComponentId('radio-group');
	}),
);

const descriptionId = computed(() => {
	return `${props.id}-description`;
});
const describedBy = computed(() => {
	const ids = [props.ariaDescribedBy, props.description ? descriptionId.value : undefined];
	return ids.filter(Boolean).join(' ') || undefined;
});
const isSelected = computed(() => {
	return groupValue?.value === props.value;
});
const isDisabled = computed(() => {
	return !!props.disabled || groupDisabled.value;
});

function onChange(): void {
	if (!isDisabled.value) {
		setGroupValue?.(props.value);
	}
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/radio-group-item.manifest.css';
</style>
