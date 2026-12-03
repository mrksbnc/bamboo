<template>
	<fixture-row
		title="destructive variant, open, header and default slots, long text, no cancel, close button"
		class="items-center"
	>
		<bo-button variant="destructive">Delete project</bo-button>
	</fixture-row>
	<bo-alert-dialog
		v-model:open="open"
		variant="destructive"
		title="Delete the project “Quarterly planning and roadmap review for the platform team”?"
		description="All boards, documents and comments in this project will be removed permanently. Members lose access immediately and the deletion cannot be reverted by support."
		confirm-text="Delete project"
		:show-cancel="false"
		show-close
	>
		<template #header>
			<span class="text-xs text-bo-muted-foreground">Header slot content</span>
		</template>
		<p class="m-0 text-sm">Default slot content: 12 boards, 48 documents and 310 comments.</p>
	</bo-alert-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
