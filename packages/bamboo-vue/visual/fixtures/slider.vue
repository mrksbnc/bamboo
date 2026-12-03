<template>
	<fixture-row title="values (0, 50, 100)" class="flex-col">
		<div class="w-80"><bo-slider v-model="zero" aria-label="Zero" /></div>
		<div class="w-80"><bo-slider v-model="half" aria-label="Half" /></div>
		<div class="w-80"><bo-slider v-model="full" aria-label="Full" /></div>
	</fixture-row>
	<fixture-row title="min, max and step" class="flex-col">
		<div class="w-80">
			<bo-slider v-model="stepped" :min="0" :max="100" :step="25" aria-label="Step 25" />
		</div>
		<div class="w-80">
			<bo-slider v-model="ranged" :min="-10" :max="10" :step="1" aria-label="Range -10 to 10" />
		</div>
	</fixture-row>
	<fixture-row title="disabled" class="flex-col">
		<div class="w-80"><bo-slider v-model="disabledValue" disabled aria-label="Disabled" /></div>
	</fixture-row>
	<fixture-row title="with label">
		<div class="flex w-80 flex-col gap-2">
			<label id="slider-volume-label" class="text-sm font-medium">Volume</label>
			<bo-slider v-model="volume" aria-labelledby="slider-volume-label" />
		</div>
	</fixture-row>
	<fixture-row title="vertical in a 240px tall container (fills the height)">
		<div class="flex h-60 gap-6">
			<bo-slider v-model="verticalLow" orientation="vertical" aria-label="Vertical fill low" />
			<bo-slider v-model="verticalHigh" orientation="vertical" aria-label="Vertical fill high" />
		</div>
	</fixture-row>
	<fixture-row title="vertical (default minimum height)">
		<bo-slider v-model="verticalLow" orientation="vertical" aria-label="Vertical low" />
		<bo-slider v-model="verticalHigh" orientation="vertical" aria-label="Vertical high" />
		<bo-slider
			v-model="verticalHigh"
			orientation="vertical"
			disabled
			aria-label="Vertical disabled"
		/>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoSlider } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const zero = ref(0);
const half = ref(50);
const full = ref(100);
const stepped = ref(75);
const ranged = ref(3);
const disabledValue = ref(40);
const volume = ref(30);
const verticalLow = ref(20);
const verticalHigh = ref(80);
</script>
