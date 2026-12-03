<template>
	<fixture-row title="placeholder, value, several values">
		<bo-combobox :options="frameworks" aria-label="Framework" />
		<bo-combobox :options="frameworks" aria-label="Framework" model-value="nuxt" />
		<bo-combobox
			:options="frameworks"
			aria-label="Frameworks"
			multiple
			:model-value="['next', 'svelte', 'astro']"
		/>
	</fixture-row>
	<fixture-row title="sizes">
		<bo-combobox :options="frameworks" aria-label="Framework" size="sm" />
		<bo-combobox :options="frameworks" aria-label="Framework" />
		<bo-combobox :options="frameworks" aria-label="Framework" size="lg" />
	</fixture-row>
	<fixture-row title="disabled, invalid">
		<bo-combobox :options="frameworks" aria-label="Framework" model-value="nuxt" disabled />
		<bo-combobox :options="frameworks" aria-label="Framework" aria-invalid="true" />
	</fixture-row>
	<fixture-row title="full width in a field">
		<bo-field
			v-slot="field"
			class="w-80"
			label="Framework"
			description="Pick the framework of the project."
		>
			<bo-combobox v-bind="field" :options="frameworks" full-width />
		</bo-field>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoCombobox, BoField } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const frameworks = [
	{ value: 'next', label: 'Next.js' },
	{ value: 'svelte', label: 'SvelteKit' },
	{ value: 'nuxt', label: 'Nuxt' },
	{ value: 'remix', label: 'Remix', disabled: true },
	{ value: 'astro', label: 'Astro' },
];
</script>
