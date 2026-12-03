<template>
	<fixture-row title="states">
		<div v-for="state in states" :key="state" class="w-64">
			<bo-input :state="state" :label="`State ${state}`" placeholder="Placeholder" />
		</div>
	</fixture-row>
	<fixture-row title="types">
		<div v-for="type in types" :key="type" class="w-64">
			<bo-input :type="type" :label="`Type ${type}`" :model-value="typeValues[type]" />
		</div>
	</fixture-row>
	<fixture-row title="label, description, hint, error and required">
		<div class="w-64">
			<bo-input label="Username" description="Choose a public name." />
		</div>
		<div class="w-64">
			<bo-input label="Display name" hint="Shown on your profile." />
		</div>
		<div class="w-64">
			<bo-input label="Invite code" state="invalid" error="Code not found." model-value="ABC-123" />
		</div>
		<div class="w-64">
			<bo-input label="Email" required placeholder="you@example.com" />
		</div>
		<div class="w-64">
			<bo-input label="Valid email" state="valid" model-value="ada@example.com" />
		</div>
		<div class="w-64">
			<bo-input label="Error without invalid state" error="Something went wrong." />
		</div>
		<div class="w-64">
			<bo-input label="Invalid through aria-invalid" aria-invalid="true" model-value="abc" />
		</div>
	</fixture-row>
	<fixture-row title="disabled and read-only">
		<div class="w-64">
			<bo-input label="Disabled empty" placeholder="Disabled" disabled />
		</div>
		<div class="w-64">
			<bo-input label="Disabled with value" model-value="Locked value" disabled />
		</div>
		<div class="w-64">
			<bo-input label="Read-only" model-value="Read-only value" read-only />
		</div>
	</fixture-row>
	<fixture-row title="prefix and suffix icons">
		<div class="w-64">
			<bo-input prefix-icon="search" placeholder="Search" aria-label="Search" />
		</div>
		<div class="w-64">
			<bo-input suffix-icon="mail" placeholder="Email" aria-label="Email" />
		</div>
		<div class="w-64">
			<bo-input
				prefix-icon="dollar_sign"
				suffix-icon="info"
				model-value="1200"
				aria-label="Amount"
			/>
		</div>
	</fixture-row>
	<fixture-row title="reveal password, top-right slot">
		<div class="w-64">
			<bo-input v-model="password" label="Password" type="password" reveal-password />
		</div>
		<div class="w-64">
			<bo-input label="Password" type="password" model-value="secret-value">
				<template #topRightContent>
					<a href="#" class="text-xs text-neutral-500 underline">Forgot?</a>
				</template>
			</bo-input>
		</div>
	</fixture-row>
	<fixture-row title="full width">
		<bo-input label="Full width" placeholder="Stretches to the row" full-width />
	</fixture-row>
	<fixture-row title="long value, label and helper text">
		<div class="w-64">
			<bo-input
				label="The full legal name of the organisation as registered with the authority"
				model-value="Bamboo Component Library International Holdings Limited Liability Company"
				description="This name is printed on every invoice and must match the name on your registration documents."
			/>
		</div>
		<div class="w-64">
			<bo-input
				label="Tax number"
				state="invalid"
				error="The tax number does not match the country you selected in the previous step of the form."
			/>
		</div>
	</fixture-row>
	<fixture-row title="empty (no props)">
		<div class="w-64"><bo-input aria-label="Empty input" /></div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoInputState, BoInputType } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoInput } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const states: BoInputState[] = ['default', 'valid', 'invalid'];
const types: BoInputType[] = [
	'text',
	'email',
	'password',
	'number',
	'search',
	'tel',
	'url',
	'date',
];
const typeValues: Partial<Record<BoInputType, string>> = {
	text: 'Plain text',
	email: 'ada@example.com',
	password: 'hunter2',
	number: '42',
	search: 'components',
	tel: '+36 1 234 5678',
	url: 'https://example.com',
	date: '2026-03-18',
};
const password = ref('correct horse battery staple');
</script>
