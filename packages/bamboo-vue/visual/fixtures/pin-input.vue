<template>
	<fixture-row title="defaults (length 6, type text): empty, filled">
		<bo-pin-input v-model="empty" aria-label="Default empty" />
		<bo-pin-input v-model="six" aria-label="Default filled" />
	</fixture-row>
	<fixture-row title="type password (length 4)">
		<bo-pin-input v-model="four" type="password" :length="4" aria-label="Masked PIN" />
	</fixture-row>
	<fixture-row title="length 4: empty with placeholder, partially filled, complete">
		<bo-pin-input v-model="empty" :length="4" placeholder="○" aria-label="Code with placeholder" />
		<bo-pin-input v-model="partial" :length="4" aria-label="Partial code" />
		<bo-pin-input v-model="four" :length="4" aria-label="Complete code" />
	</fixture-row>
	<fixture-row title="lengths 6 and 8 (alphanumeric pattern)">
		<bo-pin-input v-model="six" :length="6" aria-label="Six digits" />
		<bo-pin-input
			v-model="eight"
			:length="8"
			pattern="[A-Za-z0-9]"
			input-mode="text"
			aria-label="Eight characters"
		/>
	</fixture-row>
	<fixture-row title="label, required, description, hint">
		<bo-pin-input
			v-model="partial"
			label="Verification code"
			required
			description="We sent a code to your phone."
		/>
		<bo-pin-input v-model="empty" label="Backup PIN" hint="Use the PIN from your recovery sheet." />
	</fixture-row>
	<fixture-row title="error, disabled, read-only">
		<bo-pin-input v-model="partial" label="Code" error="The code is incorrect." />
		<bo-pin-input v-model="partial" label="Invalid" aria-invalid="true" />
		<bo-pin-input v-model="four" label="Disabled" disabled />
		<bo-pin-input v-model="four" label="Read-only" read-only />
	</fixture-row>
	<fixture-row title="long label and description">
		<div class="w-80">
			<bo-pin-input
				v-model="empty"
				:length="6"
				label="Enter the six-digit code from your authenticator application"
				description="Codes refresh every 30 seconds. If the code is rejected, wait for the next one and try again."
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoPinInput } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const empty = ref('');
const partial = ref('48');
const four = ref('4829');
const six = ref('482913');
const eight = ref('AB12');
</script>
