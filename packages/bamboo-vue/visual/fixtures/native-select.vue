<template>
	<fixture-row title="default and small, placeholder, with value">
		<bo-native-select
			v-model="empty"
			:options="fruits"
			placeholder="Select a fruit"
			aria-label="Fruit"
		/>
		<bo-native-select v-model="fruit" :options="fruits" aria-label="Fruit with value" />
		<bo-native-select v-model="fruit" :options="fruits" size="sm" aria-label="Small fruit select" />
	</fixture-row>
	<fixture-row title="label, required, description, hint">
		<div class="w-64">
			<bo-native-select
				v-model="empty"
				:options="fruits"
				label="Favourite fruit"
				placeholder="Select a fruit"
				description="We use it to tailor recipes."
				required
				full-width
			/>
		</div>
		<div class="w-64">
			<bo-native-select
				v-model="fruit"
				:options="fruits"
				label="Snack"
				hint="You can change it later."
				full-width
			/>
		</div>
	</fixture-row>
	<fixture-row title="error, aria-invalid, disabled">
		<div class="w-64">
			<bo-native-select
				v-model="empty"
				:options="fruits"
				label="Fruit"
				placeholder="Select a fruit"
				error="Choose a fruit."
				full-width
			/>
		</div>
		<div class="w-64">
			<bo-native-select
				v-model="fruit"
				:options="fruits"
				label="Invalid"
				aria-invalid="true"
				full-width
			/>
		</div>
		<div class="w-64">
			<bo-native-select v-model="fruit" :options="fruits" label="Disabled" disabled full-width />
		</div>
	</fixture-row>
	<fixture-row title="slot options with groups, numeric values">
		<bo-native-select v-model="city" aria-label="City">
			<optgroup label="Hungary">
				<option value="budapest">Budapest</option>
				<option value="debrecen">Debrecen</option>
			</optgroup>
			<optgroup label="Austria">
				<option value="vienna">Vienna</option>
			</optgroup>
		</bo-native-select>
		<bo-native-select v-model="count" :options="counts" aria-label="Count" />
	</fixture-row>
	<fixture-row title="long option label, full width">
		<div class="w-64">
			<bo-native-select v-model="plan" :options="plans" label="Plan" full-width />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoNativeSelectValue } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoNativeSelect } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const fruits = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'blueberry', label: 'Blueberry' },
	{ value: 'grapes', label: 'Grapes', disabled: true },
];
const counts = [1, 2, 3].map((value) => ({ value, label: `${value} items` }));
const plans = [
	{
		value: 'team',
		label: 'Team plan with unlimited projects and priority support for every member',
	},
	{ value: 'solo', label: 'Solo' },
];
const empty = ref<BoNativeSelectValue | undefined>(undefined);
const fruit = ref<BoNativeSelectValue | undefined>('banana');
const city = ref<BoNativeSelectValue | undefined>('budapest');
const count = ref<BoNativeSelectValue | undefined>(2);
const plan = ref<BoNativeSelectValue | undefined>('team');
</script>
