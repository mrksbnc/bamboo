<template>
	<fieldset
		:id="id"
		:data-testid="dataTestId"
		:disabled="disabled"
		:class="FORM_FIELD_MANIFEST.styles.base"
	>
		<bo-label
			v-if="label || required"
			:for="controlId"
			:required="required"
			:disabled="disabled"
			:class="labelClasses"
		>
			{{ label }}
		</bo-label>
		<div
			:class="[
				FORM_FIELD_MANIFEST.styles.control,
				error ? FORM_FIELD_MANIFEST.styles.controlInvalid : '',
			]"
			:aria-invalid="error ? 'true' : undefined"
		>
			<slot
				:id="controlId"
				:ariaDescribedBy="describedBy"
				:ariaInvalid="error ? 'true' : undefined"
			/>
		</div>
		<p v-if="description" :id="descriptionId" :class="FORM_FIELD_MANIFEST.styles.description">
			{{ description }}
		</p>
		<p v-if="error" :id="errorId" :class="FORM_FIELD_MANIFEST.styles.error" role="alert">
			{{ error }}
		</p>
	</fieldset>
</template>

<script setup lang="ts">
import type { BoFormFieldProps } from '@workspace/bamboo-core';
import {
	FORM_FIELD_MANIFEST,
	generateComponentId,
	generateDataTestId,
} from '@workspace/bamboo-core';
import { computed } from 'vue';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoFormFieldProps>(), {
	id: () => generateComponentId('form-field'),
	dataTestId: () => generateDataTestId('form-field'),
	required: () => FORM_FIELD_MANIFEST.defaults.required,
	disabled: () => FORM_FIELD_MANIFEST.defaults.disabled,
});

const id = computed(() => {
	return props.id;
});
const dataTestId = computed(() => {
	return props.dataTestId;
});
const labelClasses = computed(() => {
	return [
		FORM_FIELD_MANIFEST.styles.label,
		props.error ? FORM_FIELD_MANIFEST.styles.labelInvalid : '',
	];
});
const controlId = computed(() => {
	return `${props.id}-control`;
});
const descriptionId = computed(() => {
	return `${props.id}-description`;
});
const errorId = computed(() => {
	return `${props.id}-error`;
});
const describedBy = computed(() => {
	const ids = [];
	if (props.description) {
		ids.push(descriptionId.value);
	}
	if (props.error) {
		ids.push(errorId.value);
	}
	return ids.join(' ') || undefined;
});

defineSlots<{
	default?: (props: { id: string; ariaDescribedBy?: string; ariaInvalid?: 'true' }) => unknown;
}>();
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/form.manifest.css';
</style>
