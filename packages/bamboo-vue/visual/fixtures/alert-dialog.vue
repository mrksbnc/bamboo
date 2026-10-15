<template>
	<fixture-row title="closed (renders nothing but the trigger)" class="items-center">
		<bo-button kind="outline" @click="open = true">Delete account</bo-button>
		<bo-alert-dialog
			v-model:open="open"
			title="Are you absolutely sure?"
			description="This action cannot be undone."
		/>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(false);
</script>
