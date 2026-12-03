<template>
	<fixture-row title="placeholder, selected value">
		<bo-select v-model="empty" :options="fruits" aria-label="Fruit" />
		<bo-select v-model="fruit" :options="fruits" aria-label="Selected fruit" />
	</fixture-row>
	<fixture-row title="sizes" class="items-center">
		<bo-select
			v-for="size in sizes"
			:key="size"
			v-model="fruit"
			:size="size"
			:options="fruits"
			:aria-label="`Size ${size}`"
		/>
	</fixture-row>
	<fixture-row title="label, required, description, hint">
		<bo-select
			v-model="fruit"
			:options="fruits"
			label="Favourite fruit"
			required
			description="Shown on your profile."
		/>
		<bo-select
			v-model="empty"
			:options="fruits"
			label="Snack"
			hint="You can change this later."
			placeholder="Pick a snack"
		/>
	</fixture-row>
	<fixture-row title="error, disabled">
		<bo-select
			v-model="empty"
			:options="fruits"
			label="Fruit"
			error="Choose a fruit to continue."
		/>
		<bo-select v-model="fruit" :options="fruits" label="Disabled" disabled />
	</fixture-row>
	<fixture-row title="full width">
		<div class="w-full">
			<bo-select v-model="fruit" :options="fruits" label="Full width" full-width />
		</div>
	</fixture-row>
	<fixture-row title="long selected label, slot options (selected label shows while closed)">
		<div class="w-64"><bo-select v-model="long" :options="longOptions" label="Time zone" /></div>
		<bo-select v-model="slotValue" label="Slot options" placeholder="Choose a plan">
			<bo-select-option value="free" label="Free" />
			<bo-select-option value="pro" label="Pro" description="Unlimited projects" />
		</bo-select>
	</fixture-row>
	<fixture-row title="open (v-model:open): selected, highlighted, disabled and described options">
		<div class="h-72">
			<bo-select v-model="fruit" v-model:open="open" :options="fruits" label="Open list" />
		</div>
		<div class="h-72">
			<bo-select
				v-model="slotValue"
				:open="true"
				label="Open slot options"
				placeholder="Choose a plan"
			>
				<bo-select-option value="free" label="Free" />
				<bo-select-option value="pro" label="Pro" description="Unlimited projects" />
				<bo-select-option value="team" label="Team" description="Shared workspaces" disabled />
			</bo-select>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoSelectOptionItem, BoSelectSize } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoSelect, BoSelectOption } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const fruits: BoSelectOptionItem[] = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'blueberry', label: 'Blueberry' },
	{ value: 'grapes', label: 'Grapes', disabled: true },
	{ value: 'pineapple', label: 'Pineapple' },
];
const longOptions: BoSelectOptionItem[] = [
	{ value: 'cet', label: 'Central European Time (CET), Budapest, Vienna, Berlin, Paris' },
	{ value: 'utc', label: 'Coordinated Universal Time (UTC)' },
];
const sizes: BoSelectSize[] = ['sm', 'default', 'lg'];
const empty = ref<string | number | undefined>(undefined);
const fruit = ref<string | number | undefined>('banana');
const long = ref<string | number | undefined>('cet');
const slotValue = ref<string | number | undefined>('pro');
const open = ref(true);
</script>
