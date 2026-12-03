<template>
	<fixture-row title="open: default variant with title, description, body and footer">
		<bo-button size="sm">Open dialog</bo-button>
	</fixture-row>
	<bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
		<div class="flex flex-col gap-3">
			<bo-input label="Name" model-value="Ada Lovelace" />
			<bo-input label="Username" model-value="@ada" />
		</div>
		<template #footer>
			<bo-button size="sm" variant="secondary">Cancel</bo-button>
			<bo-button size="sm">Save changes</bo-button>
		</template>
	</bo-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDialog, BoInput } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
