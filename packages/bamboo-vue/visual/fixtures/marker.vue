<template>
	<fixture-row title="variants" class="items-center">
		<span v-for="variant in variants" :key="variant" class="flex items-center gap-2 text-sm">
			<bo-marker :variant="variant" />
			{{ variant }}
		</span>
	</fixture-row>
	<fixture-row title="as a labelled status indicator" class="flex-col">
		<span class="flex items-center gap-2 text-sm">
			<bo-marker variant="success" role="img" aria-label="Online" />
			api.example.com is online
		</span>
		<span class="flex items-center gap-2 text-sm">
			<bo-marker variant="warning" role="img" aria-label="Degraded" />
			queue.example.com is degraded
		</span>
		<span class="flex items-center gap-2 text-sm">
			<bo-marker variant="destructive" role="img" aria-label="Offline" />
			mail.example.com is offline
		</span>
	</fixture-row>
	<fixture-row title="next to large text and inside a button" class="items-center">
		<span class="flex items-center gap-2 text-2xl font-semibold">
			<bo-marker variant="primary" />
			Release 2.0
		</span>
		<bo-button kind="outline">
			<bo-marker variant="destructive" />
			Notifications
		</bo-button>
	</fixture-row>
	<fixture-row title="long text wrapping next to a marker">
		<span class="flex w-64 items-center gap-2 text-sm">
			<bo-marker variant="warning" />
			Scheduled maintenance for the database cluster in the Frankfurt region starts at midnight
		</span>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoMarkerVariant } from '@workspace/bamboo-core';
import { BoButton, BoMarker } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants: BoMarkerVariant[] = [
	'default',
	'primary',
	'secondary',
	'success',
	'warning',
	'destructive',
];
</script>
