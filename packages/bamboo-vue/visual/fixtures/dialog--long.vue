<template>
	<fixture-row title="open: lg warning dialog with long title and long content">
		<bo-button size="sm" kind="outline" variant="warning">Review changes</bo-button>
	</fixture-row>
	<bo-dialog
		v-model:open="open"
		size="lg"
		variant="warning"
		title="Review the pending changes to the production deployment configuration before you continue"
		description="These changes affect the next deployment of every service in this workspace."
	>
		<p v-for="index in 8" :key="index">
			Paragraph {{ index }}: the configuration for the build pipeline, the environment variables and
			the release channel will be replaced. Services that depend on the previous values must be
			updated before the next deployment starts, or they will fail their health checks.
		</p>
		<template #footer>
			<bo-button size="sm" variant="secondary">Cancel</bo-button>
			<bo-button size="sm" variant="warning">Deploy anyway</bo-button>
		</template>
	</bo-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDialog } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
