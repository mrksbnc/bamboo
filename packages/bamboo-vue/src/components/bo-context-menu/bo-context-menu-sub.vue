<template>
	<div
		:class="CONTEXT_MENU_MANIFEST.styles.sub"
		role="none"
		@pointerenter="onPointerenter"
		@pointerleave="onPointerleave"
	>
		<button
			:id="id"
			ref="triggerRef"
			:data-testid="dataTestId"
			type="button"
			role="menuitem"
			tabindex="-1"
			:disabled="disabled"
			aria-haspopup="menu"
			:aria-expanded="open ? 'true' : 'false'"
			:aria-controls="open ? contentId : undefined"
			:data-state="open ? 'open' : 'closed'"
			:class="[
				CONTEXT_MENU_MANIFEST.styles.item,
				CONTEXT_MENU_MANIFEST.styles.subTrigger,
				inset && CONTEXT_MENU_MANIFEST.styles.itemInset,
			]"
			@click="onTriggerClick"
			@keydown="onTriggerKeydown"
		>
			<slot name="trigger">{{ label }}</slot>
			<bo-icon
				icon="chevron_right"
				size="sm"
				aria-hidden="true"
				:class="CONTEXT_MENU_MANIFEST.styles.subTriggerIcon"
			/>
		</button>
		<div
			v-if="open"
			:id="contentId"
			ref="contentRef"
			:class="CONTEXT_MENU_MANIFEST.styles.subContent"
			role="menu"
			:aria-labelledby="id"
			:data-side="side"
			@keydown="onContentKeydown"
		>
			<slot />
		</div>
	</div>
</template>
<script setup lang="ts">
import {
	CONTEXT_MENU_MANIFEST,
	generateComponentId,
	generateDataTestId,
} from '@workspace/bamboo-core';
import type { BoContextMenuSubProps } from '@workspace/bamboo-core';
import { computed, useTemplateRef, type VNode } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useSubmenu } from '#/composables/internal/use-submenu.js';

const props = withDefaults(defineProps<BoContextMenuSubProps>(), {
	id: () => generateComponentId('context-menu-sub'),
	dataTestId: () => generateDataTestId('context-menu-sub'),
});
defineSlots<{
	/** The items of the submenu. */
	default?: () => VNode[];
	/** The content of the item that opens the submenu. */
	trigger?: () => VNode[];
}>();
const open = defineModel<boolean>('open', { default: false });
const contentId = computed(() => `${props.id}-content`);
const triggerRef = useTemplateRef<HTMLElement>('triggerRef');
const contentRef = useTemplateRef<HTMLElement>('contentRef');
const { side, onTriggerClick, onTriggerKeydown, onContentKeydown, onPointerenter, onPointerleave } =
	useSubmenu({
		open,
		disabled: () => props.disabled,
		trigger: triggerRef,
		content: contentRef,
	});
</script>
