<template>
	<nav
		ref="rootRef"
		:id="id"
		:data-testid="dataTestId"
		:aria-label="ariaLabel"
		:class="NAVIGATION_MENU_MANIFEST.styles.base"
		@keydown="onKeydown"
		@focusout="onFocusout"
	>
		<ul :class="NAVIGATION_MENU_MANIFEST.styles.list">
			<slot />
		</ul>
	</nav>
</template>

<script setup lang="ts">
import type { BoNavigationMenuProps } from '@workspace/bamboo-core';
import { NAVIGATION_MENU_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { onMounted, onUnmounted, provide, ref, useTemplateRef } from 'vue';
import { navigationMenuContextKey } from './keys.js';

withDefaults(defineProps<BoNavigationMenuProps>(), {
	id: () => generateComponentId('navigation-menu'),
	dataTestId: () => generateDataTestId('navigation-menu'),
	ariaLabel: 'Navigation',
});
const TRIGGER = '[data-slot="navigation-menu-trigger"]';
const rootRef = useTemplateRef<HTMLElement>('rootRef');
const activeId = ref<string | null>(null);
function open(id: string): void {
	activeId.value = id;
}
function close(): void {
	activeId.value = null;
}
function toggle(id: string): void {
	activeId.value = activeId.value === id ? null : id;
}

function onKeydown(event: KeyboardEvent): void {
	const target = event.target as HTMLElement;
	if (event.key === 'Escape' && activeId.value) {
		event.preventDefault();
		event.stopPropagation();
		rootRef.value?.querySelector<HTMLElement>(`${TRIGGER}[aria-expanded="true"]`)?.focus();
		close();
		return;
	}
	// The content of a panel keeps its own keys, such as the arrow keys of a text field.
	if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key) || !target.matches(TRIGGER)) {
		return;
	}
	const triggers = [
		...(rootRef.value?.querySelectorAll<HTMLElement>(`${TRIGGER}:not(:disabled)`) ?? []),
	];
	event.preventDefault();
	const current = triggers.indexOf(target);
	const next =
		event.key === 'Home'
			? 0
			: event.key === 'End'
				? triggers.length - 1
				: (current + (event.key === 'ArrowRight' ? 1 : -1) + triggers.length) % triggers.length;
	triggers[next]?.focus();
}

function onFocusout(event: FocusEvent): void {
	const next = event.relatedTarget as Node | null;
	if (next && !rootRef.value?.contains(next)) {
		close();
	}
}

function onPointerdown(event: PointerEvent): void {
	if (activeId.value && !rootRef.value?.contains(event.target as Node)) {
		close();
	}
}

onMounted(() => document.addEventListener('pointerdown', onPointerdown));
onUnmounted(() => document.removeEventListener('pointerdown', onPointerdown));
provide(navigationMenuContextKey, { activeId, open, close, toggle });
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/navigation-menu.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
