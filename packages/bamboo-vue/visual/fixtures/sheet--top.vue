<template>
	<fixture-row title="open, side top, size full, description only, long title">
		<bo-sheet
			v-model:open="open"
			side="top"
			size="full"
			title="Scheduled maintenance on 18 March 2026 between 22:00 and 23:30 UTC for all workspaces"
			description="Some features may be unavailable for a short time while we upgrade the database."
		/>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoSheet } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
