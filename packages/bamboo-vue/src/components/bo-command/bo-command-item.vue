<template>
	<div
		v-if="visible"
		:id="id"
		:data-testid="dataTestId"
		data-slot="command-item"
		role="option"
		:aria-selected="(selected ?? highlighted) ? 'true' : 'false'"
		:aria-disabled="disabled ? 'true' : undefined"
		:data-selected="selected ? '' : undefined"
		:data-highlighted="highlighted ? '' : undefined"
		:class="COMMAND_MANIFEST.styles.item"
		@click="choose"
		@pointermove="onPointermove"
	>
		<slot>{{ value }}</slot>
	</div>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandItemProps,
} from '@workspace/bamboo-core';
import { computed, inject, onBeforeUnmount } from 'vue';
import {
	commandContextKey,
	commandGroupKey,
	type CommandItemRecord,
} from '#/components/bo-command/keys.js';

const props = withDefaults(defineProps<BoCommandItemProps>(), {
	id: () => generateComponentId('command-item'),
	dataTestId: () => generateDataTestId('command-item'),
	keywords: () => [],
	selected: undefined,
});

const emit = defineEmits<{
	/** Runs when someone chooses the item. The argument is the `value` of the item. */
	(event: 'select', value: string): void;
}>();

defineSlots<{ default?: () => unknown }>();

const context = inject(commandContextKey, undefined);
const groupId = inject(commandGroupKey, undefined);
const visible = computed(() => {
	return context?.isVisible(props.id) ?? true;
});
const highlighted = computed(() => {
	return context?.highlightedId.value === props.id;
});
const record = computed<CommandItemRecord>(() => {
	return {
		id: props.id,
		value: props.value,
		keywords: props.keywords,
		groupId: groupId?.value,
	};
});

// Register during setup, so that server rendering shows the items too.
const unregister = context?.register(record);

function choose(): void {
	if (!props.disabled) {
		emit('select', props.value);
	}
}

function onPointermove(): void {
	if (!props.disabled && !highlighted.value) {
		context?.highlight(props.id);
	}
}

onBeforeUnmount(() => unregister?.());
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
