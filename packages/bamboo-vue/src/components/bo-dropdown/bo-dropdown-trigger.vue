<template>
	<button
		:id="context?.triggerId"
		ref="triggerRef"
		type="button"
		:class="DROPDOWN_MANIFEST.styles.trigger"
		:disabled="context?.disabled.value"
		aria-haspopup="menu"
		:aria-expanded="context?.open.value ? 'true' : 'false'"
		:aria-controls="context?.open.value ? context.contentId : undefined"
		@click="context?.toggle($event)"
		@keydown="onKeydown"
	>
		<slot />
	</button>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST } from '@workspace/bamboo-core';
import { inject, onMounted, useTemplateRef } from 'vue';
import { dropdownContextKey } from '#/components/bo-dropdown/keys.js';

const context = inject(dropdownContextKey, null);
const triggerRef = useTemplateRef<HTMLElement>('triggerRef');

onMounted(() => {
	if (context) {
		context.triggerRef.value = triggerRef.value;
	}
});

function onKeydown(event: KeyboardEvent): void {
	if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
		event.preventDefault();
		context?.openAndFocus(event.key === 'ArrowDown' ? 'first' : 'last');
	} else if (event.key === 'Escape' && context?.open.value) {
		event.preventDefault();
		event.stopPropagation();
		context.close();
	} else if (event.key === 'Tab' && context?.open.value) {
		context.close();
	}
}
</script>
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
