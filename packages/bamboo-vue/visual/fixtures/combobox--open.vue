<template>
	<fixture-row title="open with a selected option">
		<div class="h-72">
			<bo-combobox
				:options="frameworks"
				aria-label="Framework"
				model-value="nuxt"
				open
				@update:open="keepOpen"
				search-placeholder="Search framework..."
			/>
		</div>
	</fixture-row>
	<fixture-row title="groups and descriptions, several values">
		<div class="h-96">
			<bo-combobox
				:options="timezones"
				aria-label="Time zones"
				multiple
				:model-value="['cet', 'est']"
				open
				@update:open="keepOpen"
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoCombobox } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const frameworks = [
	{ value: 'next', label: 'Next.js' },
	{ value: 'svelte', label: 'SvelteKit' },
	{ value: 'nuxt', label: 'Nuxt' },
	{ value: 'remix', label: 'Remix', disabled: true },
	{ value: 'astro', label: 'Astro' },
];

// Focus moves from one list to the other, which closes the first one.
function keepOpen(): void {}

const timezones = [
	{ value: 'cet', label: 'Budapest', description: 'UTC+1', group: 'Europe' },
	{ value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
	{ value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
];
</script>
