<template>
	<fixture-row title="open: right side, default size, long scrolling body and footer">
		<bo-button size="sm" kind="outline">Open activity</bo-button>
	</fixture-row>
	<bo-drawer
		v-model:open="open"
		side="right"
		title="Activity"
		description="Recent changes in this workspace."
	>
		<p v-for="index in 20" :key="index">
			Change {{ index }}: a member updated the project settings and invited two collaborators.
		</p>
		<template #footer>
			<bo-button size="sm" @click="open = false">Done</bo-button>
		</template>
	</bo-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDrawer } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
