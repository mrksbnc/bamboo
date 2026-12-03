<template>
	<fixture-row title="open: labels, icons, separators, disabled and destructive items">
		<div class="flex h-96 w-full items-start justify-center">
			<bo-dropdown v-model:open="open">
				<template #trigger>Actions</template>
				<bo-dropdown-label>Project</bo-dropdown-label>
				<bo-dropdown-item>
					<bo-icon icon="folder" aria-hidden="true" />
					Open project
				</bo-dropdown-item>
				<bo-dropdown-item>
					<bo-icon icon="copy" aria-hidden="true" />
					Duplicate
				</bo-dropdown-item>
				<bo-dropdown-item>
					<bo-icon icon="download" aria-hidden="true" />
					Download archive
				</bo-dropdown-item>
				<bo-dropdown-item disabled>
					<bo-icon icon="share_2" aria-hidden="true" />
					Share (unavailable)
				</bo-dropdown-item>
				<bo-dropdown-separator />
				<bo-dropdown-label>Danger zone</bo-dropdown-label>
				<bo-dropdown-item destructive>
					<bo-icon icon="trash_2" aria-hidden="true" />
					Delete permanently
				</bo-dropdown-item>
			</bo-dropdown>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoDropdown,
	BoDropdownItem,
	BoDropdownLabel,
	BoDropdownSeparator,
	BoIcon,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
