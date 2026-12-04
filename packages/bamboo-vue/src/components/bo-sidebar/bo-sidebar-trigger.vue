<template>
	<button
		:id="id"
		:data-testid="dataTestId"
		type="button"
		:aria-expanded="expanded ? 'true' : 'false'"
		:aria-controls="isMobile && !expanded ? undefined : sidebarId"
		:aria-label="label"
		:class="SIDEBAR_MANIFEST.styles.trigger"
		@click="toggle"
	>
		<bo-icon icon="menu" size="sm" aria-hidden="true" />
	</button>
</template>

<script setup lang="ts">
import type { BoSidebarTriggerProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useSidebar } from '#/components/bo-sidebar/keys.js';

withDefaults(defineProps<BoSidebarTriggerProps>(), {
	id: () => generateComponentId('sidebar-trigger'),
	dataTestId: () => generateDataTestId('sidebar-trigger'),
	label: 'Toggle sidebar',
});
const { expanded, isMobile, sidebarId, toggle } = useSidebar();
</script>
