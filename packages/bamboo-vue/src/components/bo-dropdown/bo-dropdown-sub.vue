<template>
	<div
		:class="DROPDOWN_MANIFEST.styles.sub"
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
				DROPDOWN_MANIFEST.styles.item,
				DROPDOWN_MANIFEST.styles.subTrigger,
				inset && DROPDOWN_MANIFEST.styles.itemInset,
			]"
			@click="onTriggerClick"
			@keydown="onTriggerKeydown"
		>
			<slot name="trigger">{{ label }}</slot>
			<bo-icon
				icon="chevron_right"
				size="sm"
				aria-hidden="true"
				:class="DROPDOWN_MANIFEST.styles.subTriggerIcon"
			/>
		</button>
		<div
			v-if="open"
			:id="contentId"
			ref="contentRef"
			:class="DROPDOWN_MANIFEST.styles.subContent"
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
import { DROPDOWN_MANIFEST, generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import type { BoDropdownSubProps } from '@workspace/bamboo-core';
import { computed, useTemplateRef, type VNode } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useSubmenu } from '#/composables/internal/use-submenu.js';

const props = withDefaults(defineProps<BoDropdownSubProps>(), {
	id: () => generateComponentId('dropdown-sub'),
	dataTestId: () => generateDataTestId('dropdown-sub'),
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
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
