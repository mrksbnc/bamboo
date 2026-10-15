<template>
	<fixture-row title="default variant, open" class="items-center">
		<bo-button kind="outline">Open dialog</bo-button>
	</fixture-row>
	<bo-alert-dialog
		v-model:open="open"
		title="Are you absolutely sure?"
		description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
		confirm-text="Continue"
		cancel-text="Cancel"
	/>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
