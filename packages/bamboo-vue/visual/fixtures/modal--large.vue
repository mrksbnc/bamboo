<template>
	<fixture-row title="open: size xl with long, scrolling content">
		<bo-modal
			:open="open"
			size="xl"
			title="Terms of service for the Bamboo workspace and its integrations"
			@close="open = false"
		>
			<p v-for="n in 12" :key="n" class="mt-0">
				Section {{ n }}. By using the workspace you agree that shared content may be visible to
				members of your organisation. Administrators can export, archive or delete projects at any
				time, and integrations may read the metadata that they need to work.
			</p>
			<template #footer>
				<bo-button kind="outline" @click="open = false">Decline</bo-button>
				<bo-button @click="open = false">Accept</bo-button>
			</template>
		</bo-modal>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoModal } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
