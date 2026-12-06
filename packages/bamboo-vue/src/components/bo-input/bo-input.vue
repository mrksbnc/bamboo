<template>
	<div :class="baseClasses">
		<div v-if="label || $slots['topRightContent']" :class="INPUT_MANIFEST.styles.labels.container">
			<bo-label
				:for="id"
				:required="required"
				:disabled="disabled"
				:class="INPUT_MANIFEST.styles.labels.label"
			>
				{{ label }}
			</bo-label>
			<slot name="topRightContent"></slot>
		</div>

		<div :class="containerClasses">
			<div
				v-if="prefixIcon"
				:class="INPUT_MANIFEST.styles.icons.prefix"
				@click="disabled || emit('prefixIconClick')"
			>
				<bo-icon :icon="prefixIcon" aria-hidden="true" />
			</div>

			<input
				ref="inputRef"
				:id="id"
				:data-testid="dataTestId"
				:name="name"
				:autocomplete="autocomplete || (type === 'password' ? 'current-password' : undefined)"
				:type="inputType"
				:role="role"
				v-model="model"
				:disabled="disabled"
				:readonly="readOnly"
				:required="required"
				:autofocus="autofocus"
				:placeholder="placeholder"
				:class="INPUT_MANIFEST.styles.input.base"
				:aria-label="ariaLabel"
				:aria-describedby="ariaDescribedBy ?? (hasHelper ? helperTextId : undefined)"
				:aria-invalid="ariaInvalidValue"
				:aria-errormessage="error ? helperTextId : undefined"
				@focus="emit('focus')"
				@blur="emit('blur', $event)"
				@change="emit('change', $event)"
			/>

			<div
				v-if="suffixIcon || showPasswordToggle"
				:class="INPUT_MANIFEST.styles.icons.suffix"
				@click="disabled || emit('suffixIconClick')"
			>
				<bo-icon v-if="suffixIcon && !showPasswordToggle" :icon="suffixIcon" aria-hidden="true" />
				<button
					v-if="showPasswordToggle"
					type="button"
					:class="INPUT_MANIFEST.styles.icons.passwordToggle"
					:aria-label="passwordVisible ? 'Hide password' : 'Show password'"
					:aria-pressed="passwordVisible ? 'true' : 'false'"
					:disabled="disabled"
					@click="togglePasswordVisibility"
				>
					<bo-icon :icon="passwordVisible ? 'eye_off' : 'eye'" aria-hidden="true" />
				</button>
			</div>
		</div>

		<div v-if="description || error || hint" :class="INPUT_MANIFEST.styles.helpers.container">
			<span v-if="error" :id="helperTextId" :class="INPUT_MANIFEST.styles.helpers.error">
				{{ error }}
			</span>
			<span v-else :id="helperTextId" :class="INPUT_MANIFEST.styles.helpers.hint">
				{{ description || hint }}
			</span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import {
	generateComponentId,
	generateDataTestId,
	INPUT_MANIFEST,
	mergeTwClasses,
	type BoInputProps,
} from '@workspace/bamboo-core';
import { computed, onMounted, ref, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoInputProps>(), {
	id: () => generateComponentId('input'),
	dataTestId: () => generateDataTestId('input'),
	state: () => INPUT_MANIFEST.defaults.state,
	type: () => INPUT_MANIFEST.defaults.type,
});

const emit = defineEmits<{
	(event: 'focus'): void;
	(eventName: 'blur', event: FocusEvent): void;
	(eventName: 'change', event: Event): void;
	(event: 'prefixIconClick'): void;
	(event: 'suffixIconClick'): void;
}>();

defineSlots<{
	default?: () => unknown;
	topRightContent?: () => unknown;
}>();

const model = defineModel<string>({ default: '' });

const inputRef = useTemplateRef<HTMLInputElement>('inputRef');
const passwordVisible = ref(false);

const showPasswordToggle = computed<boolean>(() => {
	return props.type === 'password' && !props.disabled && !!model.value && !!props.revealPassword;
});

const helperTextId = computed<string>(() => {
	return `${props.id}-helper`;
});
const hasHelper = computed(() => Boolean(props.description || props.error || props.hint));

const invalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return (
		props.state === 'invalid' ||
		Boolean(props.error) ||
		(Boolean(ariaInvalid) && ariaInvalid !== 'false')
	);
});

const ariaInvalidValue = computed<BoInputProps['ariaInvalid']>(() => {
	if (!invalid.value) {
		return undefined;
	}
	return typeof props.ariaInvalid === 'string' ? props.ariaInvalid : 'true';
});

const inputType = computed<string>(() => {
	if (props.type === 'password' && passwordVisible.value) {
		return 'text';
	}
	return props.type || 'text';
});

const baseClasses = computed<string>(() => {
	return mergeTwClasses(
		INPUT_MANIFEST.styles.base,
		props.fullWidth ? INPUT_MANIFEST.styles.width.full : INPUT_MANIFEST.styles.width.default,
	);
});

const containerClasses = computed<string>(() => {
	const classes: string[] = [
		INPUT_MANIFEST.styles.container.base,
		INPUT_MANIFEST.styles.state[invalid.value ? 'invalid' : props.state || 'default'],
	];

	if (props.disabled) {
		classes.push(INPUT_MANIFEST.styles.container.disabled);
	}

	return mergeTwClasses(...classes);
});

function togglePasswordVisibility(): void {
	passwordVisible.value = !passwordVisible.value;
}

function focus(): void {
	inputRef.value?.focus();
}

defineExpose({ focus });

onMounted(() => {
	if (props.autofocus) {
		setTimeout(() => inputRef.value?.focus(), 200);
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/input.manifest.css';
</style>
