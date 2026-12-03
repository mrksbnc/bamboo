<template>
	<fixture-row title="empty with placeholder">
		<div class="w-80">
			<bo-tags-input v-model="empty" placeholder="Add a tag..." aria-label="Tags" />
		</div>
	</fixture-row>
	<fixture-row title="with tags">
		<div class="w-80">
			<bo-tags-input v-model="frameworks" placeholder="Add framework" aria-label="Frameworks" />
		</div>
	</fixture-row>
	<fixture-row title="label, required and description">
		<div class="w-80">
			<bo-tags-input
				v-model="frameworks"
				label="Frameworks"
				description="Press Enter or type a comma to add a tag."
				placeholder="Add framework"
				required
			/>
		</div>
		<div class="w-80">
			<bo-tags-input
				v-model="empty"
				label="Keywords"
				hint="Up to 5 keywords."
				placeholder="Add keyword"
			/>
		</div>
	</fixture-row>
	<fixture-row title="error">
		<div class="w-80">
			<bo-tags-input
				v-model="frameworks"
				label="Frameworks"
				description="This description is replaced by the error."
				error="Remove at least one framework."
				placeholder="Add framework"
			/>
		</div>
	</fixture-row>
	<fixture-row title="invalid through aria-invalid">
		<div class="w-80">
			<bo-tags-input v-model="frameworks" label="Invalid" aria-invalid="true" />
		</div>
	</fixture-row>
	<fixture-row title="disabled and read-only">
		<div class="w-80">
			<bo-tags-input v-model="frameworks" label="Disabled" disabled placeholder="Disabled" />
		</div>
		<div class="w-80">
			<bo-tags-input v-model="frameworks" label="Read-only" read-only placeholder="Read-only" />
		</div>
	</fixture-row>
	<fixture-row title="max tags reached">
		<div class="w-80">
			<bo-tags-input
				v-model="frameworks"
				label="Max 3 tags"
				:max-tags="3"
				placeholder="Limit reached"
			/>
		</div>
	</fixture-row>
	<fixture-row title="many and long tags (wrapping)">
		<div class="w-80">
			<bo-tags-input v-model="many" label="Recipients" placeholder="Add email" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoTagsInput } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const empty = ref<string[]>([]);
const frameworks = ref(['Vue', 'React', 'Svelte']);
const many = ref([
	'olivia.martin@example.com',
	'jackson.lee@example.com',
	'ops',
	'a-very-long-distribution-list-name-without-spaces@subsidiary.example.co.uk',
	'design',
	'qa',
]);
</script>
