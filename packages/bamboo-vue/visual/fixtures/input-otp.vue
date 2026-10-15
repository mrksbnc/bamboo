<template>
	<fixture-row title="lengths 4, 6 and 8 (empty)">
		<div class="flex flex-col gap-4">
			<bo-input-otp
				v-for="length in lengths"
				:key="length"
				:length="length"
				:aria-label="`${length} digit code`"
			/>
		</div>
	</fixture-row>
	<fixture-row title="value: partial, complete, password type">
		<div class="w-96"><bo-input-otp v-model="partial" label="Partially filled" /></div>
		<div class="w-96"><bo-input-otp v-model="complete" label="Complete" /></div>
		<div class="w-96">
			<bo-input-otp v-model="recovery" type="password" :length="4" label="Recovery code" />
		</div>
	</fixture-row>
	<fixture-row title="label, hint, description, error and required">
		<div class="w-96">
			<bo-input-otp
				v-model="hinted"
				label="Verification code"
				hint="Enter the code sent to your email."
			/>
		</div>
		<div class="w-96">
			<bo-input-otp
				label="Authenticator code"
				description="Open your authenticator app."
				required
			/>
		</div>
		<div class="w-96">
			<bo-input-otp v-model="wrong" label="Verification code" error="The code is incorrect." />
		</div>
	</fixture-row>
	<fixture-row title="disabled and read-only">
		<div class="w-96"><bo-input-otp v-model="complete" label="Disabled" disabled /></div>
		<div class="w-96"><bo-input-otp v-model="complete" label="Read-only" read-only /></div>
	</fixture-row>
	<fixture-row title="groups of 3 with a separator, invalid through aria-invalid">
		<div class="w-96">
			<bo-input-otp v-model="partial" :group-size="3" label="Grouped code" />
		</div>
		<div class="w-96">
			<bo-input-otp v-model="wrong" label="Invalid" aria-invalid="true" />
		</div>
	</fixture-row>
	<fixture-row title="alphanumeric pattern">
		<div class="w-96">
			<bo-input-otp
				v-model="alpha"
				label="Invite code"
				pattern="[A-Za-z0-9]"
				input-mode="text"
				:length="5"
			/>
		</div>
	</fixture-row>
	<fixture-row title="long label and helper text">
		<div class="w-96">
			<bo-input-otp
				label="Enter the six digit verification code that we sent to the phone number ending in 42"
				hint="The code expires after ten minutes. If you did not receive it, wait a minute and request a new one from the previous screen."
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoInputOtp } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const lengths = [4, 6, 8];
const partial = ref('12');
const complete = ref('123456');
const recovery = ref('9876');
const hinted = ref('');
const wrong = ref('000000');
const alpha = ref('AB12');
</script>
