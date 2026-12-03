<template>
	<fixture-row title="default (no props)">
		<div class="w-96"><bo-file-input /></div>
	</fixture-row>
	<fixture-row title="label and description">
		<div class="w-96">
			<bo-file-input label="Attachments" description="Choose a file to attach." />
		</div>
	</fixture-row>
	<fixture-row title="multiple with accept, required and hint">
		<div class="w-96">
			<bo-file-input
				v-model="files"
				label="Attachments"
				description="Up to four PDF or PNG files"
				hint="Files are scanned before upload."
				accept=".pdf,.png"
				multiple
				:max-files="4"
				required
			/>
		</div>
	</fixture-row>
	<fixture-row title="image accept">
		<div class="w-96"><bo-file-input label="Profile image" accept="image/*" /></div>
	</fixture-row>
	<fixture-row title="error">
		<div class="w-96">
			<bo-file-input label="Required upload" required error="A project document is required." />
		</div>
	</fixture-row>
	<fixture-row title="disabled">
		<div class="w-96"><bo-file-input label="Disabled input" disabled /></div>
	</fixture-row>
	<fixture-row title="full width">
		<bo-file-input label="Full width" full-width />
	</fixture-row>
	<fixture-row title="v-model preset with two files">
		<div class="w-96">
			<bo-file-input v-model="presetFiles" label="Selected files" multiple />
		</div>
	</fixture-row>
	<fixture-row title="v-model preset with one file (single input)">
		<div class="w-96">
			<bo-file-input v-model="presetFile" label="Contract" accept=".pdf" />
		</div>
	</fixture-row>
	<fixture-row title="long label, description and accept list">
		<div class="w-96">
			<bo-file-input
				label="Signed contract and every supporting document for the onboarding review"
				description="Upload the documents that the legal team asked for during the last review meeting."
				accept=".pdf,.docx,.png,.jpg,.jpeg,.heic,.webp,.txt,.md"
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoFileInput } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const lastModified = new Date(2026, 2, 18).getTime();
const files = ref<File | File[] | null>(null);
const presetFiles = ref<File | File[] | null>([
	new File(['report'], 'quarterly-report.pdf', { type: 'application/pdf', lastModified }),
	new File(['logo'], 'logo.png', { type: 'image/png', lastModified }),
]);
const presetFile = ref<File | File[] | null>(
	new File(['contract'], 'signed-contract.pdf', { type: 'application/pdf', lastModified }),
);
</script>
