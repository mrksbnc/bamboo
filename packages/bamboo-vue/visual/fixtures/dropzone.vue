<template>
	<fixture-row title="default (no props)">
		<div class="w-96"><bo-dropzone /></div>
	</fixture-row>
	<fixture-row title="label and description, multiple with accept and max files">
		<div class="w-96">
			<bo-dropzone
				v-model="files"
				label="Upload documents"
				description="PDF files up to 5 MB"
				accept=".pdf"
				multiple
				:max-files="3"
			/>
		</div>
	</fixture-row>
	<fixture-row title="hint and required">
		<div class="w-96">
			<bo-dropzone label="Images" hint="PNG or JPG, up to 5 MB" accept="image/*" required />
		</div>
	</fixture-row>
	<fixture-row title="error">
		<div class="w-96">
			<bo-dropzone
				label="Upload documents"
				description="PDF files up to 5 MB"
				error="A project document is required."
			/>
		</div>
	</fixture-row>
	<fixture-row title="error replaces the hint">
		<div class="w-96">
			<bo-dropzone
				label="Images"
				hint="PNG or JPG, up to 5 MB"
				error="Upload at least one image."
			/>
		</div>
	</fixture-row>
	<fixture-row title="disabled">
		<div class="w-96">
			<bo-dropzone label="Uploads are paused" description="Try again later." disabled />
		</div>
	</fixture-row>
	<fixture-row title="v-model preset with two files">
		<div class="w-96">
			<bo-dropzone v-model="presetFiles" label="Attachments" multiple />
		</div>
	</fixture-row>
	<fixture-row title="long label and description">
		<div class="w-96">
			<bo-dropzone
				label="Drop the signed contract, the onboarding questionnaire and every supporting document here"
				description="Accepted formats are PDF, DOCX and PNG. Each file can be up to 25 MB and you can upload up to ten files at a time."
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoDropzone } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const lastModified = new Date(2026, 2, 18).getTime();
const files = ref<File | File[] | null>(null);
const presetFiles = ref<File | File[] | null>([
	new File(['report'], 'quarterly-report.pdf', { type: 'application/pdf', lastModified }),
	new File(['logo'], 'logo.png', { type: 'image/png', lastModified }),
]);
</script>
