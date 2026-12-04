<template>
	<li :id="itemId" :class="NAVIGATION_MENU_MANIFEST.styles.item">
		<button
			:id="id"
			:data-testid="dataTestId"
			type="button"
			:data-slot="'navigation-menu-trigger'"
			:disabled="disabled"
			:aria-expanded="isOpen ? 'true' : 'false'"
			:aria-controls="isOpen ? panelId : undefined"
			:data-state="isOpen ? 'open' : 'closed'"
			:class="NAVIGATION_MENU_MANIFEST.styles.trigger"
			@click="toggle"
			@keydown.arrow-down.prevent="open"
		>
			{{ label }}
			<bo-icon icon="chevron_down" size="sm" aria-hidden="true" :class="iconClasses" />
		</button>
		<div v-if="isOpen" :id="panelId" :class="NAVIGATION_MENU_MANIFEST.styles.panel">
			<slot />
		</div>
	</li>
</template>

<script setup lang="ts">
import type { BoNavigationMenuTriggerProps } from '@workspace/bamboo-core';
import { NAVIGATION_MENU_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, inject, provide, useId } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import {
	defaultNavigationMenuContext,
	navigationMenuContextKey,
	navigationMenuTriggerKey,
} from '#/components/bo-navigation-menu/keys.js';

const props = withDefaults(defineProps<BoNavigationMenuTriggerProps>(), {
	id: () => generateComponentId('navigation-trigger'),
	dataTestId: () => generateDataTestId('navigation-trigger'),
});
const context = inject(navigationMenuContextKey, defaultNavigationMenuContext);
const itemId = useId();
const panelId = `${itemId}-panel`;
const isOpen = computed(() => context.activeId.value === itemId);
const iconClasses = computed(() => (isOpen.value ? 'rotate-180' : ''));
provide(navigationMenuTriggerKey, { id: itemId });
function open(): void {
	if (!props.disabled) {
		context.open(itemId);
	}
}
function toggle(): void {
	if (!props.disabled) {
		context.toggle(itemId);
	}
}
</script>
