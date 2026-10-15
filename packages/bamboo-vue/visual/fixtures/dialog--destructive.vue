<template>
	<fixture-row title="open: destructive variant as an alertdialog">
		<bo-button size="sm" kind="outline" variant="destructive">Delete project</bo-button>
	</fixture-row>
	<bo-dialog
		v-model:open="open"
		variant="destructive"
		role="alertdialog"
		title="Delete project?"
		description="This action cannot be undone."
	>
		<p>The project and its data will be permanently removed.</p>
		<template #footer>
			<bo-button size="sm" variant="secondary">Cancel</bo-button>
			<bo-button size="sm" variant="destructive">Delete project</bo-button>
		</template>
	</bo-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDialog } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
