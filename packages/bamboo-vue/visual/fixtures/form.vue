<template>
	<fixture-row title="form with fields around input, select, textarea, checkbox and input-otp">
		<div class="w-md">
			<bo-form aria-label="Account" novalidate>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Email"
					description="Use your work address."
					required
				>
					<bo-input
						:id="id"
						v-model="email"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
						type="email"
						placeholder="you@example.com"
					/>
				</bo-form-field>
				<bo-form-field v-slot="{ id, ariaDescribedBy }" label="Role">
					<bo-select
						:id="id"
						v-model="role"
						:aria-described-by="ariaDescribedBy"
						:options="roles"
						placeholder="Choose a role"
					/>
				</bo-form-field>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Bio"
					description="A few sentences about you."
				>
					<bo-textarea
						:id="id"
						v-model="bio"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
						:rows="3"
					/>
				</bo-form-field>
				<bo-form-field v-slot="{ id, ariaDescribedBy }" label="Verification code">
					<bo-input-otp :id="id" v-model="code" :aria-described-by="ariaDescribedBy" />
				</bo-form-field>
				<bo-form-field v-slot="{ id, ariaDescribedBy }">
					<bo-checkbox
						:id="id"
						v-model="terms"
						:aria-described-by="ariaDescribedBy"
						label="I agree to the terms of service"
					/>
				</bo-form-field>
				<div class="flex gap-2">
					<bo-button type="submit">Save</bo-button>
					<bo-button type="reset" kind="outline">Reset</bo-button>
				</div>
			</bo-form>
		</div>
	</fixture-row>
	<fixture-row title="error state">
		<div class="w-md">
			<bo-form aria-label="Sign up" novalidate>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Password"
					error="Use at least 8 characters."
					required
				>
					<bo-input
						:id="id"
						v-model="password"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
						type="password"
					/>
				</bo-form-field>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Message"
					description="Tell us what went wrong."
					error="The message is required."
				>
					<bo-textarea
						:id="id"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
						:rows="3"
					/>
				</bo-form-field>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Verification code"
					error="The code is incorrect."
				>
					<bo-input-otp
						:id="id"
						v-model="code"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
					/>
				</bo-form-field>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Guests"
					error="Choose at most 12 guests."
				>
					<bo-number-field
						:id="id"
						:model-value="20"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
					/>
				</bo-form-field>
				<bo-form-field
					v-slot="{ id, ariaDescribedBy, ariaInvalid }"
					label="Country"
					error="Choose a country."
				>
					<bo-native-select
						:id="id"
						:aria-described-by="ariaDescribedBy"
						:aria-invalid="ariaInvalid"
						:options="countries"
						placeholder="Select a country"
						full-width
					/>
				</bo-form-field>
				<bo-form-field v-slot="{ id, ariaDescribedBy }" error="You must accept the terms.">
					<bo-checkbox :id="id" :aria-described-by="ariaDescribedBy" label="I agree to the terms" />
				</bo-form-field>
			</bo-form>
		</div>
	</fixture-row>
	<fixture-row title="disabled field">
		<div class="w-md">
			<bo-form-field
				v-slot="{ id, ariaDescribedBy }"
				label="Workspace URL"
				description="Contact an administrator to change it."
				disabled
			>
				<bo-input
					:id="id"
					:aria-described-by="ariaDescribedBy"
					model-value="bamboo.example.com"
					disabled
				/>
			</bo-form-field>
		</div>
	</fixture-row>
	<fixture-row title="required without label, and long label, description and error">
		<div class="flex w-md flex-col gap-4">
			<bo-form-field v-slot="{ id }" required>
				<bo-input :id="id" aria-label="Unlabelled required field" />
			</bo-form-field>
			<bo-form-field
				v-slot="{ id, ariaDescribedBy, ariaInvalid }"
				label="The legal name of the organisation as it appears on your registration documents"
				description="This name is printed on every invoice and must match the name your tax authority has on record."
				error="The organisation name does not match the registration number you entered in the previous step."
			>
				<bo-input :id="id" :aria-described-by="ariaDescribedBy" :aria-invalid="ariaInvalid" />
			</bo-form-field>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoSelectOptionItem } from '@workspace/bamboo-core';
import { ref } from 'vue';
import {
	BoButton,
	BoCheckbox,
	BoForm,
	BoFormField,
	BoInput,
	BoInputOtp,
	BoNativeSelect,
	BoNumberField,
	BoSelect,
	BoTextarea,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const email = ref('ada@example.com');
const role = ref<string | number | undefined>('editor');
const bio = ref('Mathematician and writer.');
const code = ref('123');
const terms = ref(true);
const password = ref('abc');
const countries = [
	{ value: 'hu', label: 'Hungary' },
	{ value: 'de', label: 'Germany' },
];
const roles: BoSelectOptionItem[] = [
	{ value: 'viewer', label: 'Viewer' },
	{ value: 'editor', label: 'Editor' },
	{ value: 'admin', label: 'Administrator' },
];
</script>
