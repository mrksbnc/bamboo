<template>
	<div :data-testid="dataTestId" :class="baseClasses">
		<bo-label
			v-if="label || required"
			:for="id"
			:required="required"
			:disabled="disabled"
			:class="NATIVE_SELECT_MANIFEST.styles.label"
		>
			{{ label }}
		</bo-label>

		<div :class="wrapperClasses">
			<select
				ref="selectRef"
				:id="id"
				v-model="selected"
				:data-testid="`${dataTestId}-select`"
				:name="name"
				:autocomplete="autocomplete"
				:required="required"
				:disabled="disabled"
				:autofocus="autofocus"
				:aria-label="ariaLabel"
				:aria-labelledby="ariaLabelledBy"
				:aria-describedby="describedBy"
				:aria-invalid="invalid ? 'true' : undefined"
				:aria-errormessage="error ? helperTextId : undefined"
				:class="selectClasses"
				@focus="emit('focus')"
				@blur="emit('blur', $event)"
				@change="emit('change', $event)"
			>
				<option
					v-if="placeholder"
					value=""
					disabled
					hidden
					:class="NATIVE_SELECT_MANIFEST.styles.option"
				>
					{{ placeholder }}
				</option>
				<option
					v-for="option in options"
					:key="option.value"
					:value="option.value"
					:disabled="option.disabled"
					:class="NATIVE_SELECT_MANIFEST.styles.option"
				>
					{{ option.label }}
				</option>
				<slot />
			</select>
			<span :class="NATIVE_SELECT_MANIFEST.styles.icon" aria-hidden="true">
				<bo-icon icon="chevron_down" />
			</span>
		</div>

		<div
			v-if="description || error || hint"
			:class="NATIVE_SELECT_MANIFEST.styles.helpers.container"
		>
			<span v-if="error" :id="helperTextId" :class="NATIVE_SELECT_MANIFEST.styles.helpers.error">{{
				error
			}}</span>
			<span
				v-else-if="description"
				:id="helperTextId"
				:class="NATIVE_SELECT_MANIFEST.styles.helpers.description"
				>{{ description }}</span
			>
			<span v-else :id="helperTextId" :class="NATIVE_SELECT_MANIFEST.styles.helpers.hint">{{
				hint
			}}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { BoNativeSelectProps, BoNativeSelectValue } from '@workspace/bamboo-core';
import {
	generateComponentId,
	generateDataTestId,
	NATIVE_SELECT_MANIFEST,
} from '@workspace/bamboo-core';
import { computed, onMounted, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoNativeSelectProps>(), {
	id: () => generateComponentId('native-select'),
	dataTestId: () => generateDataTestId('native-select'),
	options: () => [],
	size: () => NATIVE_SELECT_MANIFEST.defaults.size,
	required: () => NATIVE_SELECT_MANIFEST.defaults.required,
	disabled: () => NATIVE_SELECT_MANIFEST.defaults.disabled,
	fullWidth: () => NATIVE_SELECT_MANIFEST.defaults.fullWidth,
});

const emit = defineEmits<{
	(event: 'focus'): void;
	(eventName: 'blur', event: FocusEvent): void;
	(eventName: 'change', event: Event): void;
}>();

defineSlots<{
	/** Extra `<option>` and `<optgroup>` elements. */
	default?: () => unknown;
}>();

const model = defineModel<BoNativeSelectValue | undefined>({ default: undefined });
const selectRef = useTemplateRef<HTMLSelectElement>('selectRef');

// The placeholder option has the value '', so an empty model selects it.
const selected = computed<BoNativeSelectValue>({
	get: () => model.value ?? '',
	set: (value) => {
		model.value = value === '' ? undefined : value;
	},
});

const helperTextId = computed(() => {
	return `${props.id}-helper`;
});

const describedBy = computed(() => {
	return (
		props.ariaDescribedBy ||
		(props.description || props.error || props.hint ? helperTextId.value : undefined)
	);
});

const invalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return Boolean(props.error) || (Boolean(ariaInvalid) && ariaInvalid !== 'false');
});

const baseClasses = computed<string[]>(() => {
	const classes: string[] = [NATIVE_SELECT_MANIFEST.styles.base];
	if (props.fullWidth) {
		classes.push(NATIVE_SELECT_MANIFEST.styles.fullWidth);
	}
	return classes;
});

const wrapperClasses = computed<string[]>(() => {
	const classes: string[] = [NATIVE_SELECT_MANIFEST.styles.wrapper.base];
	if (props.disabled) {
		classes.push(NATIVE_SELECT_MANIFEST.styles.wrapper.disabled);
	}
	return classes;
});

const selectClasses = computed<string[]>(() => {
	const classes: string[] = [
		NATIVE_SELECT_MANIFEST.styles.select.base,
		NATIVE_SELECT_MANIFEST.styles.size[props.size || 'default'],
	];
	if (props.placeholder && selected.value === '') {
		classes.push(NATIVE_SELECT_MANIFEST.styles.select.placeholder);
	}
	return classes;
});

function focus(): void {
	selectRef.value?.focus();
}

defineExpose({ focus });

onMounted(() => {
	if (props.autofocus) {
		focus();
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/native-select.manifest.css';
</style>
