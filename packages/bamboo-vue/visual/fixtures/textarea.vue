<template>
	<fixture-row title="default, with value, filled variant">
		<div class="w-80">
			<bo-textarea v-model="empty" placeholder="Type your message here." aria-label="Message" />
		</div>
		<div class="w-80"><bo-textarea v-model="filled" aria-label="Filled message" /></div>
		<div class="w-80">
			<bo-textarea
				v-model="empty"
				variant="filled"
				placeholder="Filled variant"
				aria-label="Filled variant"
			/>
		</div>
	</fixture-row>
	<fixture-row title="label, required, description and hint">
		<div class="w-80">
			<bo-textarea
				v-model="empty"
				label="Your message"
				description="Your message will be copied to the support team."
				hint="Max. 500 characters."
				placeholder="Type your message here."
				required
			/>
		</div>
	</fixture-row>
	<fixture-row title="states: valid and invalid with error">
		<div class="w-80">
			<bo-textarea v-model="filled" state="valid" label="Valid" hint="Looks good." />
		</div>
		<div class="w-80">
			<bo-textarea
				v-model="filled"
				state="invalid"
				label="Invalid"
				error="Bio must be at most 40 characters."
			/>
		</div>
	</fixture-row>
	<fixture-row title="disabled and read-only">
		<div class="w-80"><bo-textarea v-model="filled" label="Disabled" disabled /></div>
		<div class="w-80"><bo-textarea v-model="filled" label="Read-only" read-only /></div>
	</fixture-row>
	<fixture-row title="prefix and suffix icons">
		<div class="w-80">
			<bo-textarea
				v-model="empty"
				prefix-icon="message_square"
				placeholder="With prefix icon"
				aria-label="Prefix"
			/>
		</div>
		<div class="w-80">
			<bo-textarea
				v-model="empty"
				suffix-icon="send"
				placeholder="With suffix icon"
				aria-label="Suffix"
			/>
		</div>
	</fixture-row>
	<fixture-row title="rows, resizable, fixed height and max height">
		<div class="w-48">
			<bo-textarea v-model="empty" :rows="2" placeholder="rows=2" aria-label="Two rows" />
		</div>
		<div class="w-48">
			<bo-textarea v-model="empty" resizable placeholder="resizable" aria-label="Resizable" />
		</div>
		<div class="w-48">
			<bo-textarea
				v-model="empty"
				:height="160"
				placeholder="height=160"
				aria-label="Fixed height"
			/>
		</div>
		<div class="w-48"><bo-textarea v-model="long" :max-height="120" aria-label="Max height" /></div>
	</fixture-row>
	<fixture-row title="rows 2 and 6 are honoured, auto-resize grows with content">
		<div class="w-48">
			<bo-textarea v-model="filled" :rows="2" label="Two rows" />
		</div>
		<div class="w-48">
			<bo-textarea v-model="filled" :rows="6" label="Six rows" />
		</div>
		<div class="w-48">
			<bo-textarea v-model="long" auto-resize label="Auto-resize" />
		</div>
	</fixture-row>
	<fixture-row title="error without invalid state, invalid through aria-invalid">
		<div class="w-80">
			<bo-textarea v-model="filled" label="Error only" error="Bio is too long." />
		</div>
		<div class="w-80">
			<bo-textarea v-model="filled" label="aria-invalid" aria-invalid="true" />
		</div>
	</fixture-row>
	<fixture-row title="long text (wrapping and scrolling)">
		<div class="w-80"><bo-textarea v-model="long" label="Long content" /></div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoTextarea } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const empty = ref('');
const filled = ref('I build accessible interfaces with Vue and Tailwind.');
const long = ref(
	'This is a long message that spans several lines. It is here to show how the textarea wraps text and how it grows with its content when field-sizing is supported. Antidisestablishmentarianism-is-a-very-long-word-without-spaces-that-has-to-break. The last sentence closes the paragraph.',
);
</script>
