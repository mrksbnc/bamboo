<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="sidebar-group"
		:data-state="open ? 'open' : 'closed'"
		:class="SIDEBAR_MANIFEST.styles.group"
	>
		<div
			:data-state="open ? 'open' : 'closed'"
			:class="SIDEBAR_MANIFEST.styles.groupLabelContainer"
		>
			<span v-if="label" :class="SIDEBAR_MANIFEST.styles.groupLabel">{{ label }}</span>
			<slot name="label" />
			<slot name="action" />
			<button
				v-if="collapsible"
				type="button"
				:aria-expanded="open ? 'true' : 'false'"
				:aria-controls="contentId"
				:aria-label="toggleLabel ?? label ?? 'Toggle group'"
				:class="SIDEBAR_MANIFEST.styles.groupAction"
				@click="open = !open"
			>
				<bo-icon
					icon="chevron_down"
					size="xs"
					aria-hidden="true"
					:class="SIDEBAR_MANIFEST.styles.groupToggleIcon"
				/>
			</button>
		</div>
		<div
			:id="contentId"
			:inert="!open || undefined"
			:data-state="open ? 'open' : 'closed'"
			:class="SIDEBAR_MANIFEST.styles.groupContent"
		>
			<div :class="SIDEBAR_MANIFEST.styles.groupContentInner"><slot /></div>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { BoSidebarGroupProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';

const props = withDefaults(defineProps<BoSidebarGroupProps>(), {
	id: () => generateComponentId('sidebar-group'),
	dataTestId: () => generateDataTestId('sidebar-group'),
	collapsible: false,
});
const open = defineModel<boolean>('open', { default: true });
const contentId = computed(() => `${props.id}-content`);
</script>
