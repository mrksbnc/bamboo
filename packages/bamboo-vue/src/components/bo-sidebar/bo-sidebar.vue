<template>
	<aside
		:id="id"
		:data-testid="dataTestId"
		:data-side="side"
		:data-collapsible="collapsible ? 'true' : 'false'"
		:data-state="isCollapsed ? 'collapsed' : 'expanded'"
		:aria-label="ariaLabel"
		:class="classValues"
		:style="styleValues"
	>
		<slot />
	</aside>
</template>

<script setup lang="ts">
import type { BoSidebarProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, inject, onUnmounted, provide, watchEffect, type StyleValue } from 'vue';
import { createSidebarContext, sidebarContextKey } from './keys.js';

const props = withDefaults(defineProps<BoSidebarProps>(), {
	id: () => generateComponentId('sidebar'),
	dataTestId: () => generateDataTestId('sidebar'),
	side: () => SIDEBAR_MANIFEST.defaults.side,
	width: '16rem',
	collapsible: () => SIDEBAR_MANIFEST.defaults.collapsible,
	ariaLabel: 'Sidebar',
});
const model = defineModel<boolean>('collapsed', { default: false });
const provided = inject(sidebarContextKey, undefined);
const context = provided ?? createSidebarContext(model);
provide(sidebarContextKey, context);
const { collapsed, sidebarId } = context;
const isCollapsed = computed(() => props.collapsible && collapsed.value);

watchEffect(() => {
	sidebarId.value = props.id;
});

onUnmounted(() => {
	if (sidebarId.value === props.id) {
		sidebarId.value = undefined;
	}
});

const classValues = computed(() => [
	SIDEBAR_MANIFEST.styles.base,
	SIDEBAR_MANIFEST.styles.side[props.side],
	isCollapsed.value ? SIDEBAR_MANIFEST.styles.collapsed : '',
]);
const styleValues = computed<StyleValue>(() =>
	props.side === 'top' || isCollapsed.value ? {} : { width: props.width },
);
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/sidebar.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
