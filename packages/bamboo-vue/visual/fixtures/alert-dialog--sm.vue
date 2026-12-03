<template>
	<fixture-row title="size sm, open" class="items-center">
		<bo-button kind="outline">Connect accessory</bo-button>
	</fixture-row>
	<bo-alert-dialog
		v-model:open="open"
		size="sm"
		title="Connect the accessory?"
		description="The accessory can then read the battery level."
		confirm-text="Connect"
	/>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
