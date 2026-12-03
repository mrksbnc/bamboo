<template>
	<fixture-row title="open: default size, title, body and footer">
		<bo-modal :open="open" title="Project settings" @close="open = false">
			<div class="flex flex-col gap-4">
				<p class="m-0">
					Update the name and visibility of this project. Changes apply to every member.
				</p>
				<bo-input v-model="name" label="Project name" />
			</div>
			<template #footer>
				<bo-button kind="outline" @click="open = false">Cancel</bo-button>
				<bo-button @click="open = false">Save changes</bo-button>
			</template>
		</bo-modal>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoInput, BoModal } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const name = ref('Bamboo design system');
</script>
