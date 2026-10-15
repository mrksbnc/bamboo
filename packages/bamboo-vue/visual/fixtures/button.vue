<template>
	<fixture-row v-for="kind in kinds" :key="kind" :title="`kind: ${kind}`">
		<bo-button v-for="variant in variants" :key="variant" :kind="kind" :variant="variant">
			{{ variant }}
		</bo-button>
	</fixture-row>
	<fixture-row title="sizes" class="items-center">
		<bo-button v-for="size in sizes" :key="size" :size="size">Size {{ size }}</bo-button>
	</fixture-row>
	<fixture-row title="icon only" class="items-center">
		<bo-button v-for="size in sizes" :key="size" :size="size" prefix-icon="plus" aria-label="Add" />
	</fixture-row>
	<fixture-row title="icons, shapes and states" class="items-center">
		<bo-button prefix-icon="plus">Prefix</bo-button>
		<bo-button suffix-icon="arrow_right">Suffix</bo-button>
		<bo-button shape="pill">Pill</bo-button>
		<bo-button shape="flat">Flat</bo-button>
		<bo-button disabled>Disabled</bo-button>
		<bo-button kind="outline" disabled>Disabled outline</bo-button>
		<bo-button is-loading>Loading</bo-button>
		<bo-button kind="outline" pressed>Pressed</bo-button>
	</fixture-row>
	<fixture-row
		title="pressed false, aria-disabled (focusable), submit type, invalid"
		class="items-center"
	>
		<bo-button kind="outline" variant="secondary" :pressed="false">Not pressed</bo-button>
		<bo-button aria-disabled="true">Aria disabled</bo-button>
		<bo-button kind="outline" variant="secondary" :aria-disabled="true"
			>Aria disabled outline</bo-button
		>
		<bo-button type="submit">Submit</bo-button>
		<bo-button kind="outline" variant="secondary" aria-invalid="true">Invalid</bo-button>
	</fixture-row>
	<fixture-row title="icon only ghost secondary (row actions)" class="items-center">
		<bo-button kind="ghost" variant="secondary" size="sm" prefix-icon="edit" aria-label="Edit" />
		<bo-button
			kind="ghost"
			variant="destructive"
			size="sm"
			prefix-icon="trash"
			aria-label="Delete"
		/>
		<bo-button kind="outline" variant="secondary" prefix-icon="plus" aria-label="Add" />
	</fixture-row>
	<fixture-row title="full width">
		<bo-button full-width>Full width</bo-button>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoButtonKind, BoButtonSize, BoButtonVariant } from '@workspace/bamboo-core';
import { BoButton } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const kinds: BoButtonKind[] = ['default', 'outline', 'ghost', 'link'];
const variants: BoButtonVariant[] = [
	'primary',
	'secondary',
	'success',
	'warning',
	'destructive',
	'light',
	'dark',
];
const sizes: BoButtonSize[] = ['xs', 'sm', 'default', 'lg', 'xl'];
</script>
