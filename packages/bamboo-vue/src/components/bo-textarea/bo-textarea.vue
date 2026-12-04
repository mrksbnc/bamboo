<template>
	<div :class="TEXTAREA_MANIFEST.styles.base">
		<bo-label
			v-if="label || required"
			:for="id"
			:required="required"
			:disabled="disabled"
			:class="TEXTAREA_MANIFEST.styles.labels.label"
		>
			{{ label }}
		</bo-label>

		<div :class="containerClasses" :style="dimensionStyles">
			<div
				v-if="prefixIcon && prefixIcon !== 'none'"
				:class="TEXTAREA_MANIFEST.styles.icons.prefix"
			>
				<bo-icon :icon="prefixIcon" aria-hidden="true" />
			</div>

			<textarea
				ref="textareaRef"
				:id="id"
				:data-testid="dataTestId"
				:name="name"
				v-model="model"
				:placeholder="placeholder"
				:disabled="disabled"
				:readonly="readOnly"
				:required="required"
				:rows="rows"
				:maxlength="maxLength"
				:autofocus="autofocus"
				:class="textareaClasses"
				:role="role"
				:aria-label="ariaLabel"
				:aria-describedby="describedBy"
				:aria-invalid="ariaInvalidValue"
				:aria-errormessage="error ? helperTextId : undefined"
				:style="fieldStyles"
				@input="onInput"
				@blur="onBlur"
				@focus="emit('focus')"
				@change="emit('change', $event)"
			></textarea>

			<div
				v-if="suffixIcon && suffixIcon !== 'none'"
				:class="TEXTAREA_MANIFEST.styles.icons.suffix"
			>
				<bo-icon :icon="suffixIcon" aria-hidden="true" />
			</div>
		</div>

		<div v-if="description || error || hint" :class="TEXTAREA_MANIFEST.styles.helpers.container">
			<span
				v-if="description"
				:id="descriptionId"
				:class="TEXTAREA_MANIFEST.styles.helpers.description"
			>
				{{ description }}
			</span>
			<span v-if="error" :id="helperTextId" :class="TEXTAREA_MANIFEST.styles.helpers.error">
				{{ error }}
			</span>
			<span v-else-if="hint" :id="helperTextId" :class="TEXTAREA_MANIFEST.styles.helpers.hint">
				{{ hint }}
			</span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import {
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	TEXTAREA_MANIFEST,
	type BoTextareaProps,
} from '@workspace/bamboo-core';
import { computed, onMounted, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoTextareaProps>(), {
	id: () => generateComponentId('textarea'),
	dataTestId: () => generateDataTestId('textarea'),
	state: () => TEXTAREA_MANIFEST.defaults.state,
	variant: () => TEXTAREA_MANIFEST.defaults.variant,
	expand: () => TEXTAREA_MANIFEST.defaults.expand,
	resizable: () => TEXTAREA_MANIFEST.defaults.resizable,
	autoResize: () => TEXTAREA_MANIFEST.defaults.autoResize,
});

const emit = defineEmits<{
	(eventName: 'blur', event: FocusEvent): void;
	(event: 'focus'): void;
	(eventName: 'change', event: Event): void;
}>();

const model = defineModel<string>({ default: '' });

const textareaRef = useTemplateRef<HTMLTextAreaElement>('textareaRef');

const helperTextId = computed<string>(() => {
	return `${props.id}-helper`;
});
const descriptionId = computed<string>(() => {
	return `${props.id}-description`;
});
const describedBy = computed<string | undefined>(() => {
	const ids: string[] = [];

	if (props.ariaDescribedBy) {
		return props.ariaDescribedBy;
	}
	if (props.description) {
		ids.push(descriptionId.value);
	}
	if (props.error || props.hint) {
		ids.push(helperTextId.value);
	}

	return ids.length ? ids.join(' ') : undefined;
});

const invalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return (
		props.state === 'invalid' ||
		Boolean(props.error) ||
		(Boolean(ariaInvalid) && ariaInvalid !== 'false')
	);
});

const ariaInvalidValue = computed<BoTextareaProps['ariaInvalid']>(() => {
	if (!invalid.value) {
		return undefined;
	}
	return typeof props.ariaInvalid === 'string' ? props.ariaInvalid : 'true';
});

const containerClasses = computed<string>(() => {
	const classes: string[] = [
		TEXTAREA_MANIFEST.styles.container.base,
		TEXTAREA_MANIFEST.styles.state[invalid.value ? 'invalid' : props.state || 'default'],
		TEXTAREA_MANIFEST.styles.variant[props.variant || 'default'],
	];

	if (props.disabled) {
		classes.push(TEXTAREA_MANIFEST.styles.container.disabled);
	}

	if (props.expand) {
		classes.push(TEXTAREA_MANIFEST.styles.container.expand);
	}

	return mergeTwClasses(...classes);
});

const textareaClasses = computed<string>(() => {
	const classes: string[] = [TEXTAREA_MANIFEST.styles.textarea.base];

	if (props.prefixIcon && props.prefixIcon !== 'none') {
		classes.push(TEXTAREA_MANIFEST.styles.textarea.withPrefixIcon);
	}

	if (props.suffixIcon && props.suffixIcon !== 'none') {
		classes.push(TEXTAREA_MANIFEST.styles.textarea.withSuffixIcon);
	}

	if (props.expand) {
		classes.push(TEXTAREA_MANIFEST.styles.textarea.expand);
	}

	if (props.resizable) {
		classes.push(TEXTAREA_MANIFEST.styles.textarea.resizable);
	}

	if (props.autoResize) {
		classes.push(TEXTAREA_MANIFEST.styles.textarea.autoResize);
	}

	if (props.autoResize || props.rows === undefined) {
		classes.push(TEXTAREA_MANIFEST.styles.textarea.minHeight);
	}

	return mergeTwClasses(...classes);
});

const dimensionStyles = computed<Record<string, string>>(() => {
	const styles: Record<string, string> = {};
	const height = cssDimension(props.height);
	const maxHeight = cssDimension(props.maxHeight);
	if (height) {
		styles['height'] = height;
	}
	if (maxHeight) {
		styles['maxHeight'] = maxHeight;
	}
	if (maxHeight || props.resizable) {
		styles['overflowY'] = 'auto';
	}
	return styles;
});

const fieldStyles = computed<Record<string, string>>(() => {
	const styles: Record<string, string> = {};
	const height = cssDimension(props.height);
	const maxHeight = cssDimension(props.maxHeight);
	if (height) {
		styles['height'] = height;
	} else if (props.expand) {
		styles['height'] = '100%';
	}
	if (maxHeight) {
		styles['maxHeight'] = maxHeight;
	}
	if (props.maxHeight || props.resizable) {
		styles['overflowY'] = 'auto';
	}
	return styles;
});

function cssDimension(value: number | string | undefined): string | undefined {
	if (value === undefined) {
		return undefined;
	}
	return typeof value === 'number' ? `${value}px` : value;
}

function onInput(event: Event) {
	model.value = (event.target as HTMLTextAreaElement).value;
}

function onBlur(event: FocusEvent) {
	emit('blur', event);
}

function focus(): void {
	textareaRef.value?.focus();
}

defineExpose({ focus });

onMounted(() => {
	if (props.autofocus) {
		setTimeout(() => textareaRef.value?.focus(), 200);
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/textarea.manifest.css';
</style>
