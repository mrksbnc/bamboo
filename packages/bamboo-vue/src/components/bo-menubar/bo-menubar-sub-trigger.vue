<template>
	<div :class="MENUBAR_MANIFEST.styles.menu">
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
			@click="toggle"
			@keydown="onKeydown"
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
import { computed, nextTick, useTemplateRef } from 'vue';
import { getMenuItems, moveMenuFocus } from '../../composables/internal/menu';
import { BoIcon } from '../bo-icon';

const props = withDefaults(defineProps<BoMenubarItemProps>(), {
	id: () => generateComponentId('menubar-sub-trigger'),
	dataTestId: () => generateDataTestId('menubar-sub-trigger'),
	disabled: false,
});
const model = defineModel<boolean>('open', { default: false });
const contentId = computed(() => `${props.id}-content`);
const triggerRef = useTemplateRef<HTMLElement>('triggerRef');

function onKeydown(event: KeyboardEvent): void {
	if (props.disabled) {
		return;
	}
	if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight') {
		event.preventDefault();
		event.stopPropagation();
		openAndFocus();
	} else if (model.value && (event.key === 'ArrowLeft' || event.key === 'Escape')) {
		event.preventDefault();
		event.stopPropagation();
		closeAndFocus();
	}
}

function toggle(): void {
	if (!props.disabled) {
		model.value = !model.value;
		if (model.value) {
			void nextTick(() => focusMenuItem(0));
		}
	}
}

function openAndFocus(): void {
	if (props.disabled) {
		return;
	}
	model.value = true;
	void nextTick(() => focusMenuItem(0));
}

function closeAndFocus(): void {
	model.value = false;
	triggerRef.value?.focus();
}

function onContentKeydown(event: KeyboardEvent): void {
	if (event.key === 'Escape' || event.key === 'ArrowLeft') {
		event.preventDefault();
		event.stopPropagation();
		closeAndFocus();
		return;
	}
	if (moveMenuFocus(event, event.currentTarget as HTMLElement)) {
		event.stopPropagation();
	}
}

function focusMenuItem(index: number): void {
	getMenuItems(document.getElementById(contentId.value))[index]?.focus();
}
</script>
