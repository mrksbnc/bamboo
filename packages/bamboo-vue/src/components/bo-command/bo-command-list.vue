<template>
	<div
		:id="id"
		ref="listRef"
		:data-testid="dataTestId"
		data-slot="command-list"
		role="listbox"
		:aria-label="context.ariaLabel.value"
		:class="COMMAND_MANIFEST.styles.list"
		@mousedown.prevent
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateDataTestId,
	type BoCommandListProps,
} from '@workspace/bamboo-core';
import { inject, useTemplateRef, watch } from 'vue';
import { commandContextKey } from '#/components/bo-command/keys.js';

const props = withDefaults(defineProps<BoCommandListProps>(), {
	dataTestId: () => generateDataTestId('command-list'),
});

defineSlots<{ default?: () => unknown }>();

const injected = inject(commandContextKey);
if (!injected) {
	throw new Error('BoCommandList must be used inside BoCommand');
}
const context = injected;
const listRef = useTemplateRef<HTMLElement>('listRef');
const id = context.listId;

watch(
	() => props.id,
	(value) => {
		if (value) {
			context.listId.value = value;
		}
	},
	{ immediate: true },
);
watch(
	listRef,
	(element) => {
		context.listElement.value = element;
	},
	{ flush: 'sync' },
);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
