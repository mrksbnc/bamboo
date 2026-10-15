<template>
	<fixture-row title="sizes" class="items-center">
		<bo-loading-ring v-for="size in sizes" :key="size" :size="size" />
	</fixture-row>
	<fixture-row title="sizes with text" class="items-center">
		<bo-loading-ring v-for="size in sizes" :key="size" :size="size" :loader-text="`Size ${size}`" />
	</fixture-row>
	<fixture-row title="variants" class="items-center">
		<bo-loading-ring
			v-for="variant in variants"
			:key="variant"
			size="lg"
			:variant="variant"
			:loader-text="variant"
		/>
		<span class="rounded-md bg-neutral-900 p-2 dark:bg-neutral-700">
			<bo-loading-ring size="lg" variant="white" loader-text="white" />
		</span>
	</fixture-row>
	<fixture-row title="text positions" class="items-center">
		<bo-loading-ring
			v-for="position in positions"
			:key="position"
			:text-position="position"
			:loader-text="position"
		/>
	</fixture-row>
	<fixture-row title="custom color and current colour inside coloured text" class="items-center">
		<bo-loading-ring size="lg" custom-color="#7c3aed" loader-text="Custom colour" />
		<span class="text-emerald-600">
			<bo-loading-ring size="lg" variant="current" loader-text="Current colour" />
		</span>
	</fixture-row>
	<fixture-row title="inside a button-sized container" class="items-center">
		<span
			class="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 dark:border-neutral-700"
		>
			<bo-loading-ring size="sm" variant="current" loader-text="Saving" />
		</span>
	</fixture-row>
	<fixture-row title="default slot and custom classes" class="items-center">
		<bo-loading-ring size="lg"><strong class="text-sm">Syncing 3 of 12</strong></bo-loading-ring>
		<bo-loading-ring
			size="lg"
			custom-container-css-class="rounded-md border border-neutral-300 p-2"
			loader-text="Bordered container"
		/>
		<bo-loading-ring size="xl" custom-ring-class="opacity-50" loader-text="Faded ring" />
	</fixture-row>
	<fixture-row title="long text">
		<div class="w-64">
			<bo-loading-ring
				loader-text="Loading the quarterly report for every team in the organisation, this may take a minute"
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoLoaderSize, BoLoaderTextPosition, BoLoaderVariant } from '@workspace/bamboo-core';
import { BoLoadingRing } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const sizes: BoLoaderSize[] = ['xs', 'sm', 'default', 'lg', 'xl'];
const variants: BoLoaderVariant[] = [
	'primary',
	'secondary',
	'success',
	'warning',
	'destructive',
	'current',
];
const positions: BoLoaderTextPosition[] = ['before', 'after', 'top', 'bottom'];
</script>
