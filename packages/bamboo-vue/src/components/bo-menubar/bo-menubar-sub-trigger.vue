<template>
	<div
		:class="MENUBAR_MANIFEST.styles.menu"
		role="none"
		@pointerenter="onPointerenter"
		@pointerleave="onPointerleave"
	>
		<button
			ref="triggerRef"
			:id="id"
			:data-testid="dataTestId"
			type="button"
			role="menuitem"
			tabindex="-1"
			:disabled="disabled"
			:aria-haspopup="'menu'"
			:aria-expanded="model ? 'true' : 'false'"
			:aria-controls="contentId"
			:data-state="model ? 'open' : 'closed'"
			:class="[MENUBAR_MANIFEST.styles.item.base, MENUBAR_MANIFEST.styles.subTrigger]"
			@click="onTriggerClick"
			@keydown="onTriggerKeydown"
		>
			<slot name="trigger">{{ value }}</slot>
			<bo-icon
				icon="chevron_right"
				size="sm"
				aria-hidden="true"
				:class="MENUBAR_MANIFEST.styles.subTriggerIcon"
			/>
		</button>
		<Transition name="bo-menubar">
			<div
				v-if="model"
				:id="contentId"
				ref="contentRef"
				:data-side="side"
				:data-state="model ? 'open' : 'closed'"
				:class="MENUBAR_MANIFEST.styles.subContent"
				role="menu"
				:aria-labelledby="id"
				@keydown="onContentKeydown"
			>
				<slot />
			</div>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import type { BoMenubarItemProps } from '@workspace/bamboo-core';
import { MENUBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useSubmenu } from '#/composables/internal/use-submenu.js';

const props = withDefaults(defineProps<BoMenubarItemProps>(), {
	id: () => generateComponentId('menubar-sub-trigger'),
	dataTestId: () => generateDataTestId('menubar-sub-trigger'),
	disabled: false,
});
const model = defineModel<boolean>('open', { default: false });
const contentId = computed(() => `${props.id}-content`);
const triggerRef = useTemplateRef<HTMLElement>('triggerRef');
const contentRef = useTemplateRef<HTMLElement>('contentRef');
const { side, onTriggerClick, onTriggerKeydown, onContentKeydown, onPointerenter, onPointerleave } =
	useSubmenu({
		open: model,
		disabled: () => props.disabled,
		trigger: triggerRef,
		content: contentRef,
	});
</script>
