<template>
	<fixture-row title="open, side left, size sm, navigation content, no footer">
		<bo-sheet v-model:open="open" side="left" size="sm" title="Navigation">
			<nav class="flex flex-col gap-1">
				<a
					v-for="link in links"
					:key="link"
					href="#"
					class="rounded-md px-3 py-2 text-sm no-underline"
				>
					{{ link }}
				</a>
			</nav>
		</bo-sheet>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoSheet } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const links = ['Dashboard', 'Projects', 'Team', 'Settings'];
</script>
