<template>
	<fixture-row title="icon button with a visually hidden label" class="items-center">
		<bo-button kind="outline" prefix-icon="settings">
			<bo-visually-hidden>Open settings</bo-visually-hidden>
		</bo-button>
	</fixture-row>
	<fixture-row title="hidden text inside visible text (only the visible part shows)">
		<p class="m-0 text-sm">
			Price: $250.00<bo-visually-hidden> per month, billed annually</bo-visually-hidden>
		</p>
	</fixture-row>
	<fixture-row title="no layout impact (hidden content between two visible words)">
		<div class="relative w-64 border border-dashed border-neutral-300 p-2 dark:border-neutral-700">
			<span class="text-sm">Visible</span>
			<bo-visually-hidden
				>Hidden content that must not take space or show in the screenshot</bo-visually-hidden
			>
			<span class="text-sm"> text</span>
		</div>
	</fixture-row>
	<fixture-row title="with role=status (live region)">
		<bo-visually-hidden role="status">3 results found</bo-visually-hidden>
		<span class="text-sm text-neutral-500">(a status message is announced but not shown)</span>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoVisuallyHidden } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
