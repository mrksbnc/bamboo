<template>
	<fixture-row title="variants (60%)" class="flex-col">
		<div v-for="variant in variants" :key="variant" class="w-96">
			<bo-progress :value="60" :variant="variant" :label="variant" show-value />
		</div>
	</fixture-row>
	<fixture-row title="sizes" class="flex-col">
		<div v-for="size in sizes" :key="size" class="w-96">
			<bo-progress :value="45" :size="size" :label="`Size ${size}`" />
		</div>
	</fixture-row>
	<fixture-row title="values: 0 (empty), 33, 100, over max, custom max" class="flex-col">
		<div class="w-96"><bo-progress :value="0" aria-label="Empty" show-value /></div>
		<div class="w-96"><bo-progress :value="33" aria-label="One third" show-value /></div>
		<div class="w-96">
			<bo-progress :value="100" aria-label="Complete" variant="success" show-value />
		</div>
		<div class="w-96"><bo-progress :value="150" aria-label="Over max" show-value /></div>
		<div class="w-96"><bo-progress :value="3" :max="8" label="3 of 8 steps" show-value /></div>
	</fixture-row>
	<fixture-row title="no label (bar only), long label" class="flex-col">
		<div class="w-96"><bo-progress :value="70" aria-label="Upload" /></div>
		<div class="w-96">
			<bo-progress
				:value="52"
				label="Uploading quarterly-financial-report-final-version-with-appendices.pdf to the shared drive"
				show-value
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoProgressSize, BoProgressVariant } from '@workspace/bamboo-core';
import { BoProgress } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants: BoProgressVariant[] = ['primary', 'secondary', 'destructive', 'warning', 'success'];
const sizes: BoProgressSize[] = ['sm', 'default', 'lg'];
</script>
