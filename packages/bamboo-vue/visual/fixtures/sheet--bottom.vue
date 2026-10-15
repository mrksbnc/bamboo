<template>
	<fixture-row title="open, side bottom, default size, header slot, no close button">
		<bo-sheet v-model:open="open" side="bottom" :show-close="false" aria-label="Cookie preferences">
			<template #header>
				<div class="flex items-center gap-2">
					<bo-icon icon="shield" aria-hidden="true" />
					<strong>Cookie preferences</strong>
				</div>
			</template>
			We use cookies to keep you signed in and to understand how the product is used.
			<template #footer>
				<bo-button kind="outline" @click="open = false">Reject all</bo-button>
				<bo-button @click="open = false">Accept all</bo-button>
			</template>
		</bo-sheet>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoIcon, BoSheet } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
