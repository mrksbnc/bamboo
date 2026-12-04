<template>
	<button
		:id="id"
		:data-testid="dataTestId"
		type="button"
		:disabled="disabled"
		:aria-label="label"
		:class="SIDEBAR_MANIFEST.styles.groupAction"
	>
		<slot><bo-icon :icon="icon" size="xs" aria-hidden="true" /></slot>
	</button>
</template>

<script setup lang="ts">
import type { BoSidebarGroupActionProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { BoIcon } from '#/components/bo-icon/index.js';

withDefaults(defineProps<BoSidebarGroupActionProps>(), {
	id: () => generateComponentId('sidebar-group-action'),
	dataTestId: () => generateDataTestId('sidebar-group-action'),
	disabled: false,
	label: 'Toggle group',
	icon: 'chevron_down',
});
</script>
