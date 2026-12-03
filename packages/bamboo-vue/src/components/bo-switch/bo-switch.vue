<template>
	<div
		:data-testid="dataTestId"
		:data-orientation="orientation"
		:data-size="size"
		:class="SWITCH_MANIFEST.styles.base"
	>
		<button
			:id="id"
			:type="'button'"
			:aria-checked="isChecked ? 'true' : 'false'"
			:aria-label="ariaLabel"
			:aria-labelledby="ariaLabel ? undefined : ariaLabelledBy || (label ? labelId : undefined)"
			:aria-describedby="describedBy"
			:aria-invalid="isInvalid ? 'true' : undefined"
			:disabled="disabled"
			:aria-disabled="disabled ? 'true' : undefined"
			:aria-required="required ? 'true' : undefined"
			:name="name"
			:value="value"
			:required="required"
			:role="role"
			:data-state="isChecked ? 'checked' : 'unchecked'"
			:class="SWITCH_MANIFEST.styles.control"
			:style="controlStyleValues"
			@click="toggle"
			@keydown="onKeydown"
		>
			<span
				:data-state="isChecked ? 'checked' : 'unchecked'"
				:class="SWITCH_MANIFEST.styles.thumb"
				:style="thumbStyleValues"
			/>
		</button>
		<span
			v-if="label || description || $slots['default']"
			:class="SWITCH_MANIFEST.styles.labelGroup"
		>
			<label v-if="label" :id="labelId" :for="id" :class="SWITCH_MANIFEST.styles.label">{{
				label
			}}</label>
			<span v-if="description" :id="descriptionId" :class="SWITCH_MANIFEST.styles.description">
				{{ description }}
			</span>
			<span v-if="$slots['default']"><slot /></span>
		</span>
	</div>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	getValidOrFallbackColorFromStr,
} from '@workspace/bamboo-core';
import type { BoSwitchProps } from '@workspace/bamboo-core';
import { SWITCH_MANIFEST } from '@workspace/bamboo-core';
import { computed, getCurrentInstance, ref, type StyleValue } from 'vue';

const props = withDefaults(defineProps<BoSwitchProps>(), {
	id: () => generateComponentId('switch'),
	dataTestId: () => generateDataTestId('switch'),
	orientation: () => SWITCH_MANIFEST.defaults.orientation,
	size: () => SWITCH_MANIFEST.defaults.size,
	role: () => SWITCH_MANIFEST.defaults.role,
});

const model = defineModel<boolean>();
const instance = getCurrentInstance();
const uncontrolledValue = ref(props.defaultValue ?? false);
/**
 * The switch is controlled when the parent passes a model value, through `v-model`,
 * `:modelValue` or `:model-value`. Vue keeps the key as the parent wrote it.
 */
function isControlled(): boolean {
	const rawProps = instance?.vnode.props;
	return (
		!!rawProps &&
		(('modelValue' in rawProps && rawProps['modelValue'] !== undefined) ||
			('model-value' in rawProps && rawProps['model-value'] !== undefined))
	);
}
const isChecked = computed(() => {
	// Read the prop first, so that the computed tracks it in both modes.
	const modelValue = props.modelValue;
	return isControlled() ? !!modelValue : uncontrolledValue.value;
});
const labelId = computed(() => {
	return `${props.id}-label`;
});
const descriptionId = computed(() => {
	return `${props.id}-description`;
});
const describedBy = computed(() => {
	const ids = [props.ariaDescribedBy, props.description ? descriptionId.value : undefined];
	return ids.filter(Boolean).join(' ') || undefined;
});
const isInvalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return Boolean(ariaInvalid) && ariaInvalid !== 'false';
});
const controlStyleValues = computed<StyleValue>(() => {
	const customColor = props.customColor;
	if (!customColor) {
		return {};
	}

	// A single colour replaces the checked track colour, like the primary token does.
	if (typeof customColor === 'string') {
		return isChecked.value ? { backgroundColor: getValidOrFallbackColorFromStr(customColor) } : {};
	}

	const background = isChecked.value
		? (customColor.checkedBackground ?? customColor.background)
		: customColor.background;
	const style: StyleValue = {};
	if (background) {
		style.backgroundColor = getValidOrFallbackColorFromStr(background);
	}
	if (customColor.border) {
		style.borderColor = getValidOrFallbackColorFromStr(customColor.border);
	}
	if (customColor.text) {
		style.color = getValidOrFallbackColorFromStr(customColor.text);
	}
	return style;
});
const thumbStyleValues = computed<StyleValue>(() => {
	const customColor = props.customColor;
	const customThumbColor = props.customThumbColor;
	const thumbColor =
		customThumbColor ||
		(typeof customColor === 'string'
			? undefined
			: isChecked.value
				? (customColor?.checkedThumb ?? customColor?.thumb)
				: customColor?.thumb);

	return thumbColor ? { backgroundColor: getValidOrFallbackColorFromStr(thumbColor) } : {};
});

function toggle(): void {
	if (props.disabled) {
		return;
	}

	const nextValue = !isChecked.value;
	if (!isControlled()) {
		uncontrolledValue.value = nextValue;
	}
	model.value = nextValue;
}

function onKeydown(event: KeyboardEvent): void {
	if (event.key !== 'Enter' && event.key !== ' ') {
		return;
	}

	event.preventDefault();
	toggle();
}
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/switch.manifest.css';
</style>
