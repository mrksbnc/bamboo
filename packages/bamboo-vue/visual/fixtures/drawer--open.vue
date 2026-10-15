<template>
	<fixture-row title="open: bottom side (default) with handle, description, body and footer">
		<bo-button size="sm">Open drawer</bo-button>
	</fixture-row>
	<bo-drawer
		v-model:open="open"
		title="Project details"
		description="Review the current project before you publish it."
	>
		<div class="flex flex-col gap-3">
			<bo-input label="Project name" model-value="Bamboo" />
			<bo-input label="Repository" model-value="github.com/mrksbnc/bamboo" />
		</div>
		<template #footer>
			<bo-button size="sm" variant="secondary">Cancel</bo-button>
			<bo-button size="sm">Publish</bo-button>
		</template>
	</bo-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDrawer, BoInput } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
