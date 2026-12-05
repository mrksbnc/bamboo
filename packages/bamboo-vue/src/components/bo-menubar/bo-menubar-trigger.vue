<template>
	<div :id="wrapperId" :class="MENUBAR_MANIFEST.styles.menu">
		<button
			ref="triggerRef"
			:id="id"
			:data-testid="dataTestId"
			type="button"
			role="menuitem"
			:tabindex="isTabStop ? 0 : -1"
			:disabled="disabled"
			:aria-haspopup="'menu'"
			:aria-expanded="model ? 'true' : 'false'"
			:aria-controls="contentId"
			:data-state="model ? 'open' : 'closed'"
			:data-menubar-trigger="true"
			:class="triggerClasses"
			@click="toggle"
			@focus="context?.setTabStop(id)"
			@mouseenter="onPointerEnter"
			@keydown="onTriggerKeydown"
		>
			<slot name="trigger">{{ label }}</slot>
		</button>
		<Transition name="bo-menubar">
			<div
				v-if="model"
				:id="contentId"
				role="menu"
				:aria-labelledby="id"
				:data-state="model ? 'open' : 'closed'"
				:class="MENUBAR_MANIFEST.styles.content"
				@keydown="onContentKeydown"
			>
				<slot />
			</div>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import type { BoMenubarTriggerProps } from '@workspace/bamboo-core';
import { MENUBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, inject, nextTick, onMounted, onUnmounted, useTemplateRef } from 'vue';
import { menubarContextKey } from '#/components/bo-menubar/keys.js';
import { getArrowKeys } from '#/composables/internal/direction.js';
import { getMenuItems, moveMenuFocus } from '#/composables/internal/menu.js';

const props = withDefaults(defineProps<BoMenubarTriggerProps>(), {
	id: () => generateComponentId('menubar-trigger'),
	dataTestId: () => generateDataTestId('menubar-trigger'),
});
const model = defineModel<boolean>('open', { default: false });
const context = inject(menubarContextKey, null);
const triggerRef = useTemplateRef<HTMLElement>('triggerRef');
const wrapperId = computed(() => {
	return `${props.id}-wrapper`;
});
const contentId = computed(() => {
	return `${props.id}-content`;
});
const isTabStop = computed(() => {
	const tabStopId = context?.tabStopId.value;
	return !tabStopId || tabStopId === props.id;
});
const triggerClasses = computed(() => {
	return [
		MENUBAR_MANIFEST.styles.trigger.base,
		model.value ? MENUBAR_MANIFEST.styles.trigger.active : '',
	];
});

function open(): void {
	if (!props.disabled) {
		if (context) {
			context.openTrigger(props.id, true);
		} else model.value = true;
	}
}

function openAndFocus(): void {
	open();
	void nextTick(() => focusMenuItem(0));
}

function openAndFocusLast(): void {
	open();
	void nextTick(() => focusMenuItem(-1));
}

function close(): void {
	if (context) {
		context.openTrigger(props.id, false);
	} else model.value = false;
}
function toggle(): void {
	if (!props.disabled) {
		if (context) {
			context.openTrigger(props.id, !model.value);
		} else model.value = !model.value;
	}
}
function onTriggerKeydown(event: KeyboardEvent): void {
	if (props.disabled) {
		return;
	}
	if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
		event.preventDefault();
		openAndFocus();
	} else if (event.key === 'ArrowUp') {
		event.preventDefault();
		openAndFocusLast();
	} else if (event.key === 'Escape') {
		event.preventDefault();
		close();
		triggerRef.value?.focus();
	} else if (event.key === 'Tab') {
		close();
	}
}
function onContentKeydown(event: KeyboardEvent): void {
	if (moveMenuFocus(event, event.currentTarget as HTMLElement)) {
		return;
	}
	if (event.key === 'Escape') {
		event.preventDefault();
		event.stopPropagation();
		close();
		triggerRef.value?.focus();
	} else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
		event.preventDefault();
		const keys = getArrowKeys(event.currentTarget as Element);
		context?.openNext(event.key === keys.next ? 1 : -1);
	} else if (event.key === 'Tab') {
		// Focus the trigger first, so that the browser moves on from there.
		triggerRef.value?.focus();
		close();
	}
}

/** While one menu is open, pointing at another trigger switches to its menu. */
function onPointerEnter(): void {
	if (!props.disabled && context?.activeId.value && context.activeId.value !== props.id) {
		context.openTrigger(props.id, true);
		triggerRef.value?.focus();
	}
}

function focusMenuItem(index: number): void {
	getMenuItems(document.getElementById(contentId.value)).at(index)?.focus();
}

onMounted(() => {
	context?.register({
		id: props.id,
		open: model,
		disabled: () => Boolean(props.disabled),
		element: triggerRef,
	});
});

onUnmounted(() => context?.unregister(props.id));
</script>
