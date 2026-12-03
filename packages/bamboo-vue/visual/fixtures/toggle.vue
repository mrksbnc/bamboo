<template>
	<fixture-row
		v-for="variant in variants"
		:key="variant"
		:title="`variant: ${variant} (off, on, disabled, disabled on)`"
		class="items-center"
	>
		<bo-toggle :variant="variant" v-model="off" aria-label="Bold off">
			<bo-icon icon="bold" size="sm" aria-hidden="true" />
		</bo-toggle>
		<bo-toggle :variant="variant" v-model="on" aria-label="Bold on">
			<bo-icon icon="bold" size="sm" aria-hidden="true" />
		</bo-toggle>
		<bo-toggle :variant="variant" v-model="off" disabled aria-label="Bold disabled">
			<bo-icon icon="bold" size="sm" aria-hidden="true" />
		</bo-toggle>
		<bo-toggle :variant="variant" v-model="on" disabled aria-label="Bold disabled on">
			<bo-icon icon="bold" size="sm" aria-hidden="true" />
		</bo-toggle>
	</fixture-row>
	<fixture-row title="sizes (icon only)" class="items-center">
		<bo-toggle v-for="size in sizes" :key="size" :size="size" variant="outline" aria-label="Italic">
			<bo-icon icon="italic" size="sm" aria-hidden="true" />
		</bo-toggle>
	</fixture-row>
	<fixture-row title="sizes (icon and text)" class="items-center">
		<bo-toggle
			v-for="size in sizes"
			:key="size"
			:size="size"
			variant="outline"
			:default-value="true"
		>
			<bo-icon icon="italic" size="sm" aria-hidden="true" />
			Italic {{ size }}
		</bo-toggle>
	</fixture-row>
	<fixture-row title="label prop" class="items-center">
		<bo-toggle label="Underline" />
		<bo-toggle label="Underline" variant="outline" :default-value="true" />
	</fixture-row>
	<fixture-row title='one-way :model-value="true" (should render pressed)' class="items-center">
		<bo-toggle :model-value="true" variant="outline" label="Pressed via :model-value" />
	</fixture-row>
	<fixture-row title="v-model">
		<bo-toggle v-model="pressed" variant="outline" aria-label="Star">
			<bo-icon icon="star" size="sm" aria-hidden="true" />
			Starred
		</bo-toggle>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoToggleSize, BoToggleVariant } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoIcon, BoToggle } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants: BoToggleVariant[] = ['default', 'outline'];
const sizes: BoToggleSize[] = ['sm', 'default', 'lg'];
const pressed = ref(true);
const off = ref(false);
const on = ref(true);
</script>
