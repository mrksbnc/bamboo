<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="field"
		:data-orientation="orientation"
		:data-invalid="errors.length > 0 ? 'true' : undefined"
		:data-disabled="disabled ? 'true' : undefined"
		:class="fieldClasses"
	>
		<div
			v-if="label || required || description || errors.length > 0"
			:class="FIELD_MANIFEST.styles.content"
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
			<p v-if="description" :id="descriptionId" :class="FIELD_MANIFEST.styles.description">
				{{ description }}
			</p>
			<div v-if="errors.length > 0" :id="errorId" role="alert" :class="FIELD_MANIFEST.styles.error">
				<template v-if="errors.length === 1">{{ errors[0] }}</template>
				<ul v-else :class="FIELD_MANIFEST.styles.errorList">
					<li v-for="message in errors" :key="message">{{ message }}</li>
				</ul>
			</div>
		</div>
		<div :class="FIELD_MANIFEST.styles.control">
			<slot
				:id="controlId"
				:ariaDescribedBy="describedBy"
				:ariaInvalid="errors.length > 0 ? 'true' : undefined"
				:disabled="disabled"
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	FIELD_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoFieldProps,
} from '@workspace/bamboo-core';
import { computed } from 'vue';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoFieldProps>(), {
	id: () => generateComponentId('field'),
	dataTestId: () => generateDataTestId('field'),
	orientation: () => FIELD_MANIFEST.defaults.orientation,
	controlPosition: () => FIELD_MANIFEST.defaults.controlPosition,
	required: () => FIELD_MANIFEST.defaults.required,
	disabled: () => FIELD_MANIFEST.defaults.disabled,
});

defineSlots<{
	default?: (props: {
		id: string;
		ariaDescribedBy?: string;
		ariaInvalid?: 'true';
		disabled: boolean;
	}) => unknown;
}>();

const controlId = computed<string>(() => `${props.id}-control`);
const descriptionId = computed<string>(() => `${props.id}-description`);
const errorId = computed<string>(() => `${props.id}-error`);

/** The messages without empty ones and duplicates. */
const errors = computed<string[]>(() => {
	const messages = Array.isArray(props.error) ? props.error : [props.error ?? ''];
	return [...new Set(messages.filter(Boolean))];
});

const describedBy = computed<string | undefined>(() => {
	const ids: string[] = [];
	if (props.description) {
		ids.push(descriptionId.value);
	}
	if (errors.value.length > 0) {
		ids.push(errorId.value);
	}
	return ids.join(' ') || undefined;
});

const fieldClasses = computed<string>(() => {
	return mergeTwClasses(
		FIELD_MANIFEST.styles.base,
		FIELD_MANIFEST.styles.orientation[props.orientation],
		props.controlPosition === 'start' ? FIELD_MANIFEST.styles.controlStart : '',
		describedBy.value ? FIELD_MANIFEST.styles.withText : '',
	);
});

const labelClasses = computed<string>(() => {
	return mergeTwClasses(
		FIELD_MANIFEST.styles.label,
		errors.value.length > 0 ? FIELD_MANIFEST.styles.labelInvalid : '',
	);
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/field.manifest.css';
</style>
