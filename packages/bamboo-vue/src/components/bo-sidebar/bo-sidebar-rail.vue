<template>
	<button
		:id="id"
		:data-testid="dataTestId"
		type="button"
		:aria-label="label"
		:aria-expanded="expanded ? 'true' : 'false'"
		:aria-controls="isMobile && !expanded ? undefined : sidebarId"
		:class="SIDEBAR_MANIFEST.styles.rail"
		@click="toggle"
	/>
</template>

<script setup lang="ts">
import type { BoSidebarRailProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { useSidebar } from '#/components/bo-sidebar/keys.js';

withDefaults(defineProps<BoSidebarRailProps>(), {
	id: () => generateComponentId('sidebar-rail'),
	dataTestId: () => generateDataTestId('sidebar-rail'),
	label: 'Toggle sidebar',
});
const { expanded, isMobile, sidebarId, toggle } = useSidebar();
</script>
