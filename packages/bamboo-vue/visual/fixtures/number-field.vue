<template>
	<fixture-row title="default, placeholder, empty">
		<div class="w-64"><bo-number-field v-model="quantity" aria-label="Quantity" /></div>
		<div class="w-64">
			<bo-number-field v-model="empty" placeholder="Enter a number" aria-label="Amount" />
		</div>
	</fixture-row>
	<fixture-row title="label, required, description, hint">
		<div class="w-64">
			<bo-number-field
				v-model="guests"
				label="Guests"
				required
				description="Up to 12 guests per booking."
				min="1"
				max="12"
			/>
		</div>
		<div class="w-64">
			<bo-number-field v-model="price" label="Price" hint="In euros, two decimals." step="0.01" />
		</div>
	</fixture-row>
	<fixture-row title="min / max reached (stepper disabled)">
		<div class="w-64"><bo-number-field v-model="atMin" label="At minimum" min="0" max="10" /></div>
		<div class="w-64"><bo-number-field v-model="atMax" label="At maximum" min="0" max="10" /></div>
	</fixture-row>
	<fixture-row title="error, disabled, read-only">
		<div class="w-64">
			<bo-number-field v-model="invalid" label="Seats" error="Choose at least 1 seat." min="1" />
		</div>
		<div class="w-64">
			<bo-number-field v-model="invalid" label="Invalid" aria-invalid="true" />
		</div>
		<div class="w-64"><bo-number-field v-model="quantity" label="Disabled" disabled /></div>
		<div class="w-64"><bo-number-field v-model="quantity" label="Read-only" read-only /></div>
	</fixture-row>
	<fixture-row title="long label and description">
		<div class="w-64">
			<bo-number-field
				v-model="big"
				label="Maximum number of concurrent background jobs per workspace"
				description="Jobs above this limit wait in the queue until a slot frees up, which can delay scheduled exports."
				allow-exponent
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoNumberField } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const quantity = ref<number | undefined>(4);
const empty = ref<number | undefined>(undefined);
const guests = ref<number | undefined>(2);
const price = ref<number | undefined>(19.99);
const atMin = ref<number | undefined>(0);
const atMax = ref<number | undefined>(10);
const invalid = ref<number | undefined>(0);
const big = ref<number | undefined>(1250000);
</script>
