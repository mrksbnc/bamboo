<template>
	<div ref="rootRef" :data-testid="dataTestId" :class="INPUT_OTP_MANIFEST.styles.base">
		<bo-label
			v-if="label"
			:for="inputId(0)"
			:required="required"
			:disabled="disabled"
			:class="INPUT_OTP_MANIFEST.styles.label"
		>
			{{ label }}
		</bo-label>
		<input v-if="name" type="hidden" :name="name" :value="model" />

		<div
			:class="INPUT_OTP_MANIFEST.styles.group"
			:role="role || INPUT_OTP_MANIFEST.defaults.role"
			:aria-label="ariaLabel || label || 'One-time password'"
			:aria-labelledby="ariaLabelledBy"
			:aria-describedby="describedBy"
			:aria-disabled="disabled ? 'true' : undefined"
			:aria-required="required ? 'true' : undefined"
			@paste="onPaste"
		>
			<template v-for="(slotGroup, groupIndex) in slotGroups" :key="groupIndex">
				<div v-if="groupIndex > 0" :class="INPUT_OTP_MANIFEST.styles.separator" aria-hidden="true">
					<bo-icon icon="minus" />
				</div>
				<div :class="INPUT_OTP_MANIFEST.styles.slots">
					<input
						v-for="index in slotGroup"
						:key="inputId(index)"
						:id="inputId(index)"
						:data-testid="`${dataTestId}-${index + 1}`"
						:type="type || INPUT_OTP_MANIFEST.defaults.type"
						:autocomplete="index === 0 ? autocomplete || 'one-time-code' : 'off'"
						:inputmode="inputMode || INPUT_OTP_MANIFEST.defaults.inputMode"
						:pattern="pattern || INPUT_OTP_MANIFEST.defaults.pattern"
						:maxlength="1"
						:placeholder="placeholder"
						:value="characterAt(index)"
						:disabled="disabled"
						:readonly="readOnly"
						:required="required"
						:autofocus="index === 0 && autofocus"
						:aria-label="`${ariaLabel || label || 'One-time password'} digit ${index + 1} of ${inputCount}`"
						:aria-describedby="describedBy"
						:aria-invalid="invalid ? 'true' : undefined"
						:class="INPUT_OTP_MANIFEST.styles.input"
						@input="onInput(index, $event)"
						@keydown="onKeydown(index, $event)"
						@focus="emit('focus')"
						@blur="emit('blur', $event)"
					/>
				</div>
			</template>
		</div>

		<div v-if="description || error || hint" :class="INPUT_OTP_MANIFEST.styles.helpers.container">
			<span v-if="error" :id="helperTextId" :class="INPUT_OTP_MANIFEST.styles.helpers.error">{{
				error
			}}</span>
			<span
				v-else-if="description"
				:id="helperTextId"
				:class="INPUT_OTP_MANIFEST.styles.helpers.description"
				>{{ description }}</span
			>
			<span v-else :id="helperTextId" :class="INPUT_OTP_MANIFEST.styles.helpers.hint">{{
				hint
			}}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { BoInputOtpProps } from '@workspace/bamboo-core';
import { INPUT_OTP_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, nextTick, onMounted, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLabel } from '#/components/bo-label/index.js';
import { getArrowKeys } from '#/composables/internal/direction.js';

const props = withDefaults(defineProps<BoInputOtpProps>(), {
	id: () => generateComponentId('input-otp'),
	dataTestId: () => generateDataTestId('input-otp'),
	length: () => INPUT_OTP_MANIFEST.defaults.length,
	type: () => INPUT_OTP_MANIFEST.defaults.type,
	inputMode: () => INPUT_OTP_MANIFEST.defaults.inputMode,
	pattern: () => INPUT_OTP_MANIFEST.defaults.pattern,
	role: () => INPUT_OTP_MANIFEST.defaults.role,
});

const emit = defineEmits<{
	(event: 'complete', value: string): void;
	(event: 'focus'): void;
	(eventName: 'blur', event: FocusEvent): void;
}>();

const rootRef = useTemplateRef('rootRef');
const model = defineModel<string>({ default: '' });

const inputCount = computed(() => {
	return Math.max(1, props.length || INPUT_OTP_MANIFEST.defaults.length);
});

// Zero-based cell indexes, split into groups when `groupSize` is set.
const slotGroups = computed<number[][]>(() => {
	const indexes = Array.from({ length: inputCount.value }, (_, index) => index);
	const size = Math.floor(props.groupSize ?? 0);
	if (size <= 0 || size >= indexes.length) {
		return [indexes];
	}
	const groups: number[][] = [];
	for (let start = 0; start < indexes.length; start += size) {
		groups.push(indexes.slice(start, start + size));
	}
	return groups;
});

const invalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return Boolean(props.error) || (Boolean(ariaInvalid) && ariaInvalid !== 'false');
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

// The first cell carries `id` itself, so a `<label for>` outside the component (a form field)
// targets it.
function inputId(index: number): string {
	return index === 0 ? props.id : `${props.id}-${index + 1}`;
}

function characterAt(index: number): string {
	return model.value.charAt(index);
}

function inputs(): HTMLInputElement[] {
	return rootRef.value
		? Array.from(rootRef.value.querySelectorAll<HTMLInputElement>('input:not([type="hidden"])'))
		: [];
}

function validCharacters(value: string): string {
	try {
		const matcher = new RegExp(props.pattern || INPUT_OTP_MANIFEST.defaults.pattern);
		return Array.from(value)
			.filter((character) => matcher.test(character))
			.join('');
	} catch {
		return value;
	}
}

function updateValue(index: number, value: string): void {
	const characters = model.value.split('');
	characters.splice(index, 1, ...validCharacters(value).slice(0, inputCount.value - index));
	// Check the local value: with `v-model`, `model.value` only changes after the parent re-renders.
	const nextValue = characters.slice(0, inputCount.value).join('');
	model.value = nextValue;

	if (nextValue.length === inputCount.value) {
		emit('complete', nextValue);
	}
}

function onInput(index: number, event: Event): void {
	const input = event.target as HTMLInputElement;

	const value = validCharacters(input.value);
	input.value = value.charAt(0);

	updateValue(index, value);
	if (value) {
		focusInput(index + 1);
	}
}

function onPaste(event: ClipboardEvent): void {
	if (props.disabled || props.readOnly) {
		return;
	}
	event.preventDefault();
	const value = validCharacters(event.clipboardData?.getData('text') || '').slice(
		0,
		inputCount.value,
	);
	model.value = value;
	if (value.length === inputCount.value) {
		emit('complete', value);
	}
	focusInput(value.length);
}

function onKeydown(index: number, event: KeyboardEvent): void {
	const keys = getArrowKeys(event.currentTarget as Element);
	if (event.key === keys.previous) {
		event.preventDefault();
		focusInput(index - 1);
	} else if (event.key === keys.next) {
		event.preventDefault();
		focusInput(index + 1);
	} else if (event.key === 'Backspace') {
		if (props.disabled || props.readOnly) {
			return;
		}

		event.preventDefault();
		if (characterAt(index)) {
			model.value = model.value.slice(0, index);
			return;
		}

		if (index > 0) {
			model.value = model.value.slice(0, index - 1);
			focusInput(index - 1);
		}
	}
}

function focus(): void {
	focusInput(0);
}

async function focusInput(index: number): Promise<void> {
	await nextTick(() => inputs()[Math.max(0, Math.min(index, inputCount.value - 1))]?.focus());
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
@import '@workspace/bamboo-core/manifests/input-otp.manifest.css';
</style>
