<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="sidebar-provider"
		:data-state="collapsed ? 'collapsed' : 'expanded'"
		:class="SIDEBAR_MANIFEST.styles.provider"
	>
		<slot :collapsed="collapsed" :toggle="context.toggle" />
	</div>
</template>

<script setup lang="ts">
import type { BoSidebarProviderProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { provide } from 'vue';
import { createSidebarContext, sidebarContextKey } from './keys.js';

withDefaults(defineProps<BoSidebarProviderProps>(), {
	id: () => generateComponentId('sidebar-provider'),
	dataTestId: () => generateDataTestId('sidebar-provider'),
});
const collapsed = defineModel<boolean>('collapsed', { default: false });
const context = createSidebarContext(collapsed);
provide(sidebarContextKey, context);
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/sidebar.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
