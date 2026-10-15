<template>
	<fixture-row title="open, side right (default), default size, title, description, form, footer">
		<bo-button kind="outline">Edit profile</bo-button>
		<bo-sheet
			v-model:open="open"
			title="Edit profile"
			description="Make changes to your profile here. Click save when you're done."
		>
			<div class="flex flex-col gap-4">
				<bo-input v-model="name" label="Name" />
				<bo-input v-model="username" label="Username" />
			</div>
			<template #footer>
				<bo-button kind="outline" @click="open = false">Cancel</bo-button>
				<bo-button @click="open = false">Save changes</bo-button>
			</template>
		</bo-sheet>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoInput, BoSheet } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const name = ref('Pedro Duarte');
const username = ref('@peduarte');
</script>
