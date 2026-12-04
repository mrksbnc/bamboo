<template>
	<div><slot /></div>
</template>

<script setup lang="ts">
import { CONTEXT_MENU_MANIFEST, type BoContextMenuProps } from '@workspace/bamboo-core';
import { provide, ref } from 'vue';
import { contextMenuContextKey } from '#/components/bo-context-menu/keys.js';
import { useDismiss } from '#/composables/internal/use-dismiss.js';

const props = withDefaults(defineProps<BoContextMenuProps>(), {
	closeOnOutside: () => CONTEXT_MENU_MANIFEST.defaults.closeOnOutside,
	closeOnEscape: () => CONTEXT_MENU_MANIFEST.defaults.closeOnEscape,
	role: () => CONTEXT_MENU_MANIFEST.defaults.role,
});

const open = defineModel<boolean>('open', { default: false });
const position = ref({ x: 0, y: 0 });
const contentRef = ref<HTMLElement | null>(null);

function close(): void {
	open.value = false;
}

function openAt(x: number, y: number): void {
	position.value = { x, y };
	open.value = true;
}

provide(contextMenuContextKey, { open, position, contentRef, close, openAt });
useDismiss({
	open,
	inside: () => [contentRef.value],
	closeOnOutside: () => props.closeOnOutside,
	closeOnEscape: () => props.closeOnEscape,
	onDismiss: close,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/context-menu.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
