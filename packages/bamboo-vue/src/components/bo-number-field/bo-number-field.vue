<template>
	<div :data-testid="dataTestId" :class="NUMBER_FIELD_MANIFEST.styles.base">
		<bo-label
			v-if="label || required"
			:for="id"
			:required="required"
			:disabled="disabled"
			:class="NUMBER_FIELD_MANIFEST.styles.label"
		>
			{{ label }}
		</bo-label>

		<div :class="containerClasses">
			<input
				ref="inputRef"
				:id="id"
				:data-testid="`${dataTestId}-input`"
				:name="name"
				type="number"
				:inputmode="inputMode"
				:min="min"
				:max="max"
				:step="step"
				:placeholder="placeholder"
				:value="model ?? ''"
				:disabled="disabled"
				:readonly="readOnly"
				:required="required"
				:autofocus="autofocus"
				:role="role"
				:aria-label="ariaLabel"
				:aria-labelledby="ariaLabelledBy"
				:aria-describedby="describedBy"
				:aria-invalid="invalid ? 'true' : undefined"
				:aria-valuemin="min"
				:aria-valuemax="max"
				:aria-valuenow="model"
				:class="NUMBER_FIELD_MANIFEST.styles.input"
				@input="onInput"
				@keydown="onKeydown"
				@focus="emit('focus')"
				@blur="emit('blur', $event)"
				@change="emit('change', $event)"
			/>
			<div :class="NUMBER_FIELD_MANIFEST.styles.buttons.container">
				<button
					type="button"
					:class="[
						NUMBER_FIELD_MANIFEST.styles.button,
						NUMBER_FIELD_MANIFEST.styles.buttons.decrement,
					]"
					:disabled="disabled || readOnly || !canDecrement"
					aria-label="Decrease value"
					@click="stepValue(-1)"
				>
					<bo-icon icon="minus" aria-hidden="true" />
				</button>
				<button
					type="button"
					:class="[
						NUMBER_FIELD_MANIFEST.styles.button,
						NUMBER_FIELD_MANIFEST.styles.buttons.increment,
					]"
					:disabled="disabled || readOnly || !canIncrement"
					aria-label="Increase value"
					@click="stepValue(1)"
				>
					<bo-icon icon="plus" aria-hidden="true" />
				</button>
			</div>
		</div>

		<div
			v-if="description || error || hint"
			:class="NUMBER_FIELD_MANIFEST.styles.helpers.container"
		>
			<span v-if="error" :id="helperTextId" :class="NUMBER_FIELD_MANIFEST.styles.helpers.error">{{
				error
			}}</span>
			<span
				v-else-if="description"
				:id="helperTextId"
				:class="NUMBER_FIELD_MANIFEST.styles.helpers.description"
				>{{ description }}</span
			>
			<span v-else :id="helperTextId" :class="NUMBER_FIELD_MANIFEST.styles.helpers.hint">{{
				hint
			}}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { BoNumberFieldProps } from '@workspace/bamboo-core';
import { NUMBER_FIELD_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, onMounted, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoNumberFieldProps>(), {
	id: () => generateComponentId('number-field'),
	dataTestId: () => generateDataTestId('number-field'),
	inputMode: () => NUMBER_FIELD_MANIFEST.defaults.inputMode,
	role: () => NUMBER_FIELD_MANIFEST.defaults.role,
	allowExponent: () => NUMBER_FIELD_MANIFEST.defaults.allowExponent,
});

const emit = defineEmits<{
	(event: 'focus'): void;
	(eventName: 'blur', event: FocusEvent): void;
	(eventName: 'change', event: Event): void;
}>();

const model = defineModel<number | undefined>({ default: undefined });
const inputRef = useTemplateRef<HTMLInputElement>('inputRef');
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

const containerClasses = computed<string[]>(() => {
	const classes: string[] = [NUMBER_FIELD_MANIFEST.styles.container.base];
	if (invalid.value) {
		classes.push(NUMBER_FIELD_MANIFEST.styles.container.invalid);
	}
	if (props.disabled) {
		classes.push(NUMBER_FIELD_MANIFEST.styles.container.disabled);
	}
	return classes;
});

const minimum = computed(() => {
	return boundValue(props.min);
});
const maximum = computed(() => {
	return boundValue(props.max);
});
const step = computed(() => {
	const value = boundValue(props.step);
	return value && value > 0 ? value : 1;
});
const currentValue = computed(() => {
	return model.value ?? minimum.value ?? 0;
});
const canDecrement = computed(() => {
	return minimum.value === undefined || currentValue.value - step.value >= minimum.value;
});
const canIncrement = computed(() => {
	return maximum.value === undefined || currentValue.value + step.value <= maximum.value;
});

function boundValue(value: string | undefined): number | undefined {
	if (value === undefined || value === '') {
		return undefined;
	}
	const number = Number(value);
	return Number.isFinite(number) ? number : undefined;
}

function onInput(event: Event): void {
	const input = event.target as HTMLInputElement;
	const allowedCharacters = props.allowExponent ? /[^0-9eE+.-]/g : /[^0-9+.-]/g;
	input.value = input.value.replace(allowedCharacters, '');
	if (!props.allowExponent && /[eE]/.test(input.value))
		input.value = input.value.replace(/[eE].*$/, '');
	model.value = boundValue(input.value);
}

function onKeydown(event: KeyboardEvent): void {
	if (event.metaKey || event.ctrlKey || event.altKey) {
		return;
	}
	if (/^[a-zA-Z]$/.test(event.key) && (!props.allowExponent || !/[eE]/.test(event.key))) {
		event.preventDefault();
	}
}

function stepValue(direction: -1 | 1): void {
	if (props.disabled || props.readOnly) {
		return;
	}
	const next = currentValue.value + step.value * direction;
	const bounded = Math.min(maximum.value ?? next, Math.max(minimum.value ?? next, next));
	model.value = Number.isFinite(bounded) ? bounded : undefined;
}

function focus(): void {
	inputRef.value?.focus();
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
@import '@workspace/bamboo-core/manifests/number-field.manifest.css';
</style>
