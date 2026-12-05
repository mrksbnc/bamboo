<template>
	<div :data-testid="dataTestId" :class="TAGS_INPUT_MANIFEST.styles.base">
		<bo-label
			v-if="label"
			:id="labelId"
			:for="inputId"
			:required="required"
			:disabled="disabled"
			:class="TAGS_INPUT_MANIFEST.styles.label"
		>
			{{ label }}
		</bo-label>

		<div
			role="group"
			:aria-labelledby="label ? labelId : undefined"
			:aria-label="label ? undefined : ariaLabel"
			:aria-disabled="disabled ? 'true' : undefined"
			:data-invalid="invalid ? 'true' : undefined"
			:class="containerClasses"
		>
			<input
				v-if="name"
				type="hidden"
				:name="name"
				:value="model.join(props.delimiters[0] || ',')"
			/>
			<div v-if="model.length" :class="TAGS_INPUT_MANIFEST.styles.tags">
				<span
					v-for="(tag, index) in model"
					:key="`${tag}-${index}`"
					:class="TAGS_INPUT_MANIFEST.styles.tag"
				>
					<span :class="TAGS_INPUT_MANIFEST.styles.tagText">{{ tag }}</span>
					<button
						type="button"
						:class="TAGS_INPUT_MANIFEST.styles.remove"
						:disabled="disabled || readOnly"
						:aria-label="`Remove ${tag}`"
						@click="removeTag(index)"
					>
						<bo-icon icon="x" aria-hidden="true" />
					</button>
				</span>
			</div>
			<input
				ref="inputRef"
				:id="inputId"
				:data-testid="`${dataTestId}-input`"
				type="text"
				:placeholder="isFull ? undefined : placeholder"
				:inputmode="inputMode"
				:value="draft"
				:disabled="disabled"
				:readonly="readOnly"
				:required="required && model.length === 0"
				:autofocus="autofocus"
				:role="role"
				:aria-label="ariaLabel"
				:aria-labelledby="ariaLabelledBy"
				:aria-describedby="describedBy"
				:aria-invalid="invalid ? 'true' : undefined"
				:class="TAGS_INPUT_MANIFEST.styles.input"
				@input="onInput"
				@keydown="onKeydown"
				@blur="emit('blur', $event)"
				@focus="emit('focus')"
			/>
		</div>

		<div v-if="description || error || hint" :class="TAGS_INPUT_MANIFEST.styles.helpers.container">
			<span v-if="error" :id="helperTextId" :class="TAGS_INPUT_MANIFEST.styles.helpers.error">{{
				error
			}}</span>
			<span
				v-else-if="description"
				:id="helperTextId"
				:class="TAGS_INPUT_MANIFEST.styles.helpers.description"
				>{{ description }}</span
			>
			<span v-else :id="helperTextId" :class="TAGS_INPUT_MANIFEST.styles.helpers.hint">{{
				hint
			}}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { BoTagsInputProps } from '@workspace/bamboo-core';
import { TAGS_INPUT_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, onMounted, ref, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoLabel } from '#/components/bo-label/index.js';

const props = withDefaults(defineProps<BoTagsInputProps>(), {
	id: () => generateComponentId('tags-input'),
	dataTestId: () => generateDataTestId('tags-input'),
	delimiters: () => [...TAGS_INPUT_MANIFEST.defaults.delimiters],
	allowDuplicates: () => TAGS_INPUT_MANIFEST.defaults.allowDuplicates,
	inputMode: () => TAGS_INPUT_MANIFEST.defaults.inputMode,
});

const emit = defineEmits<{
	(event: 'focus'): void;
	(event: 'blur', payload: FocusEvent): void;
}>();
const model = defineModel<string[]>({ default: () => [] });
const draft = ref('');
const inputRef = useTemplateRef<HTMLInputElement>('inputRef');
// The text input carries `id`, so a `<label for>` outside the component (a form field) targets it.
const inputId = computed(() => {
	return props.id;
});
const labelId = computed(() => {
	return `${props.id}-label`;
});
/** Whether the input holds `maxTags` tags, so it takes no more and hides its placeholder. */
const isFull = computed<boolean>(() => {
	return props.maxTags !== undefined && model.value.length >= props.maxTags;
});
const invalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return Boolean(props.error) || (Boolean(ariaInvalid) && ariaInvalid !== 'false');
});
const containerClasses = computed<string[]>(() => {
	const classes: string[] = [TAGS_INPUT_MANIFEST.styles.container.base];
	if (invalid.value) {
		classes.push(TAGS_INPUT_MANIFEST.styles.container.invalid);
	}
	if (props.disabled) {
		classes.push(TAGS_INPUT_MANIFEST.styles.container.disabled);
	}
	return classes;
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

function addTag(value = draft.value): void {
	addTags([value]);
}

// Builds the next list locally, because with `v-model` the model only updates after the parent
// re-renders, so reading `model.value` between several additions would drop all but the last.
function addTags(values: string[]): void {
	if (props.disabled || props.readOnly) {
		return;
	}
	const next = [...model.value];
	let limitReached = false;
	for (const value of values) {
		const tag = value.trim();
		if (!tag || (!props.allowDuplicates && next.includes(tag))) {
			continue;
		}
		if (props.maxTags !== undefined && next.length >= props.maxTags) {
			limitReached = true;
			break;
		}
		next.push(tag);
	}
	// Keep what the user typed when the limit stops it, so the text isn't lost.
	if (!limitReached) {
		draft.value = '';
	}
	if (next.length !== model.value.length) {
		model.value = next;
	}
}

function removeTag(index: number): void {
	if (props.disabled || props.readOnly) {
		return;
	}
	model.value = model.value.filter((_, tagIndex) => tagIndex !== index);
}

function onInput(event: Event): void {
	const value = (event.target as HTMLInputElement).value;
	const delimiter = props.delimiters.find((item) => item && value.includes(item));
	if (delimiter) {
		const parts = value.split(delimiter);
		addTags(parts.slice(0, -1));
		draft.value = parts.at(-1) || '';
		return;
	}
	draft.value = value;
}

function onKeydown(event: KeyboardEvent): void {
	if (event.key === 'Enter') {
		event.preventDefault();
		addTag();
	} else if (event.key === 'Backspace' && !draft.value && model.value.length) {
		removeTag(model.value.length - 1);
	}
}

function focus(): void {
	inputRef.value?.focus();
}

defineExpose({ focus, addTag, removeTag });

onMounted(() => {
	if (props.autofocus) {
		focus();
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/tags-input.manifest.css';
</style>
