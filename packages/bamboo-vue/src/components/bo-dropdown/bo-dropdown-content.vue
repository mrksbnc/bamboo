<template>
	<div
		v-if="context?.open.value"
		:id="context.contentId"
		ref="contentRef"
		:class="DROPDOWN_MANIFEST.styles.content"
		role="menu"
		tabindex="-1"
		:data-side="side"
		:data-align="align"
		:aria-labelledby="context.triggerId"
		@keydown="onKeydown"
	>
		<slot />
	</div>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST } from '@workspace/bamboo-core';
import { inject, useTemplateRef, watch } from 'vue';
import { dropdownContextKey } from '#/components/bo-dropdown/keys.js';
import { moveMenuFocus } from '#/composables/internal/menu.js';
import { useFlip } from '#/composables/internal/use-flip.js';

const context = inject(dropdownContextKey, null);
const contentRef = useTemplateRef<HTMLElement>('contentRef');

const { side, align } = useFlip({
	open: () => context?.open.value,
	trigger: () => context?.triggerRef.value,
	content: contentRef,
	align: 'end',
});

watch(contentRef, (element) => {
	if (context) {
		context.contentRef.value = element;
	}
});

function onKeydown(event: KeyboardEvent): void {
	if (moveMenuFocus(event, contentRef.value)) {
		return;
	}
	if (event.key === 'Escape') {
		event.preventDefault();
		event.stopPropagation();
		context?.close();
	} else if (event.key === 'Tab') {
		// Focus the trigger first, so that the browser moves on from there.
		context?.triggerRef.value?.focus();
		context?.close();
	}
}
</script>
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
