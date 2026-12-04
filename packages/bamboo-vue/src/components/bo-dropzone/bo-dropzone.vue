<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:class="[
			DROPZONE_MANIFEST.styles.base,
			{
				[DROPZONE_MANIFEST.styles.dragging]: isDragging,
				[DROPZONE_MANIFEST.styles.disabled]: disabled,
				[DROPZONE_MANIFEST.styles.invalid]: isInvalid,
			},
		]"
		@dragenter.prevent="onDragEnter"
		@dragover.prevent
		@dragleave.prevent="onDragLeave"
		@drop.prevent="onDrop"
	>
		<div :class="DROPZONE_MANIFEST.styles.area" @click="open">
			<input
				ref="inputRef"
				:id="`${id}-input`"
				:name="name"
				:accept="accept"
				:multiple="multiple"
				:disabled="disabled"
				:required="required"
				:aria-label="ariaLabel || label"
				:aria-describedby="describedBy"
				:aria-invalid="isInvalid ? 'true' : undefined"
				:class="DROPZONE_MANIFEST.styles.input"
				type="file"
				@click.stop
				@change="onInputChange"
			/>
			<div :class="DROPZONE_MANIFEST.styles.content">
				<bo-icon icon="upload" :class="DROPZONE_MANIFEST.styles.icon" /><span
					:class="DROPZONE_MANIFEST.styles.label"
					>{{ label
					}}<span v-if="required" :class="DROPZONE_MANIFEST.styles.required">*</span></span
				><span
					v-if="description"
					:id="`${id}-description`"
					:class="DROPZONE_MANIFEST.styles.description"
					>{{ description }}</span
				>
			</div>
		</div>
		<ul v-if="selectedFiles.length" :class="DROPZONE_MANIFEST.styles.fileList">
			<li
				v-for="(file, index) in selectedFiles"
				:key="`${file.name}-${index}`"
				:class="DROPZONE_MANIFEST.styles.file"
			>
				<span :class="DROPZONE_MANIFEST.styles.fileName" :title="file.name">{{ file.name }}</span
				><button
					type="button"
					:class="DROPZONE_MANIFEST.styles.remove"
					:aria-label="`Remove ${file.name}`"
					:title="`Remove ${file.name}`"
					:disabled="disabled"
					@click="removeFile(index)"
				>
					<bo-icon icon="trash_2" />
				</button>
			</li>
		</ul>
		<div v-if="message || hint" :id="`${id}-help`" :class="DROPZONE_MANIFEST.styles.helpers">
			<span v-if="message" :class="DROPZONE_MANIFEST.styles.error">{{ message }}</span>
			<span v-else :class="DROPZONE_MANIFEST.styles.hint">{{ hint }}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	DROPZONE_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoDropzoneProps,
} from '@workspace/bamboo-core';
import { computed, useTemplateRef, watch } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useFileSelection } from '#/composables/use-file-selection.js';

const props = withDefaults(defineProps<BoDropzoneProps>(), {
	id: () => generateComponentId('dropzone'),
	dataTestId: () => generateDataTestId('dropzone'),
	label: () => DROPZONE_MANIFEST.defaults.label,
});
const emit = defineEmits<{
	(event: 'change', files: File[]): void;
	(event: 'error', message: string): void;
}>();
const model = defineModel<File | File[] | null>({ default: null });
const inputRef = useTemplateRef<HTMLInputElement>('inputRef');
const selection = useFileSelection(
	computed(() => ({
		accept: props.accept,
		multiple: props.multiple,
		maxFiles: props.maxFiles,
		maxSize: props.maxSize,
	})),
);
// Show files that the parent passes through `v-model`, including files preset before mount.
watch(model, (value) => selection.setFiles(value), { immediate: true });

const selectedFiles = computed(() => {
	return selection.files.value;
});
const message = computed(() => {
	return props.error || selection.error.value;
});
const isInvalid = computed(() => {
	return Boolean(message.value);
});
const isDragging = computed(() => {
	return selection.isDragging.value;
});
const describedBy = computed(() => {
	const ids: string[] = [];
	if (props.description) {
		ids.push(`${props.id}-description`);
	}
	if (message.value || props.hint) {
		ids.push(`${props.id}-help`);
	}
	return ids.length ? ids.join(' ') : undefined;
});

function open(): void {
	if (!props.disabled) {
		inputRef.value?.click();
	}
}
function onDragEnter(): void {
	if (!props.disabled) {
		selection.isDragging.value = true;
	}
}
function onDragLeave(event: DragEvent): void {
	// Moving over a child fires dragleave on the parent; only reset when the pointer leaves the root.
	const root = event.currentTarget as HTMLElement | null;
	if (root && event.relatedTarget instanceof Node && root.contains(event.relatedTarget)) {
		return;
	}
	selection.isDragging.value = false;
}
function publish(): void {
	const files = selection.files.value;
	model.value = props.multiple ? [...files] : (files[0] ?? null);
	emit('change', [...files]);
	if (selection.error.value) {
		emit('error', selection.error.value);
	}
}
function onInputChange(event: Event): void {
	selection.onInputChange(event);
	publish();
}
function onDrop(event: DragEvent): void {
	if (props.disabled) {
		selection.isDragging.value = false;
		return;
	}
	selection.onDrop(event);
	publish();
}

function removeFile(index: number): void {
	selection.removeFile(index);
	if (inputRef.value) {
		inputRef.value.value = '';
	}
	publish();
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropzone.manifest.css';
</style>
