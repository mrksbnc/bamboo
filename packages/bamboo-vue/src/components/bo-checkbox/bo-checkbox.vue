<template>
	<div :class="CHECKBOX_MANIFEST.styles.base">
		<label :for="id" :class="CHECKBOX_MANIFEST.styles.container">
			<input
				ref="inputRef"
				:id="id"
				:data-testid="dataTestId"
				:name="name"
				:value="value"
				type="checkbox"
				:checked="model"
				:disabled="disabled"
				:required="required"
				:role="role"
				:class="CHECKBOX_MANIFEST.styles.input"
				:aria-label="ariaLabel"
				:aria-describedby="describedBy"
				:aria-invalid="isInvalid ? 'true' : undefined"
				:data-state="state"
				@change="onChange"
			/>
			<span :class="boxClasses" :data-state="state" aria-hidden="true">
				<bo-icon
					v-if="state !== 'unchecked'"
					:icon="state === 'indeterminate' ? 'minus' : 'check'"
					:class="iconClasses"
					aria-hidden="true"
				/>
			</span>
			<span v-if="label || $slots['default']" :class="CHECKBOX_MANIFEST.styles.labelGroup">
				<span v-if="label" :class="CHECKBOX_MANIFEST.styles.label"
					>{{ label
					}}<span v-if="required" :class="CHECKBOX_MANIFEST.styles.required" aria-hidden="true"
						>*</span
					></span
				>
				<span v-if="$slots['default']"><slot /></span>
			</span>
		</label>

		<div v-if="error || hint" :class="CHECKBOX_MANIFEST.styles.helpers.container">
			<span v-if="error" :id="helperTextId" :class="CHECKBOX_MANIFEST.styles.helpers.error">
				{{ error }}
			</span>
			<span v-else :id="helperTextId" :class="CHECKBOX_MANIFEST.styles.helpers.hint">
				{{ hint }}
			</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	CHECKBOX_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCheckboxProps,
} from '@workspace/bamboo-core';
import { computed, nextTick, onMounted, useTemplateRef, watch } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';

const props = withDefaults(defineProps<Omit<BoCheckboxProps, 'modelValue' | 'indeterminate'>>(), {
	id: () => generateComponentId('checkbox'),
	dataTestId: () => generateDataTestId('checkbox'),
	size: () => CHECKBOX_MANIFEST.defaults.size,
});

const model = defineModel<boolean>({ default: false });
/**
 * The mixed state. A click clears it, like the native control does, and emits
 * `update:indeterminate` so that `v-model:indeterminate` stays in sync.
 */
const indeterminate = defineModel<boolean>('indeterminate', { default: false });
const inputRef = useTemplateRef<HTMLInputElement>('inputRef');

const helperTextId = computed(() => {
	return `${props.id}-helper`;
});
const describedBy = computed(() => {
	const ids = [props.ariaDescribedBy, props.error || props.hint ? helperTextId.value : undefined];
	return ids.filter(Boolean).join(' ') || undefined;
});
const isInvalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return Boolean(props.error) || (Boolean(ariaInvalid) && ariaInvalid !== 'false');
});
const state = computed(() => {
	return indeterminate.value ? 'indeterminate' : model.value ? 'checked' : 'unchecked';
});
const boxClasses = computed(() => {
	return CHECKBOX_MANIFEST.styles.box[props.size || CHECKBOX_MANIFEST.defaults.size];
});
const iconClasses = computed(() => {
	return CHECKBOX_MANIFEST.styles.icon[props.size || CHECKBOX_MANIFEST.defaults.size];
});

/** Keeps the DOM properties in step with the props, because a click changes them natively. */
function syncInput(): void {
	if (inputRef.value) {
		inputRef.value.indeterminate = indeterminate.value;
		inputRef.value.checked = model.value;
	}
}

function onChange(event: Event): void {
	const checked = (event.target as HTMLInputElement).checked;
	if (indeterminate.value) {
		indeterminate.value = false;
	}
	model.value = checked;
	// A controlled parent may keep the previous values, so restore them after the update.
	void nextTick(syncInput);
}

watch([model, indeterminate], syncInput, { flush: 'post' });

onMounted(syncInput);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/checkbox.manifest.css';
</style>
