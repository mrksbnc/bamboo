<template>
	<fixture-row title="toast viewport (top-right, three stacked toasts from useToast)">
		<p class="m-0 text-sm text-neutral-500">
			The viewport is fixed to the top-right corner of the page.
		</p>
	</fixture-row>
	<bo-toast-viewport position="top-right" />
</template>

<script setup lang="ts">
import { onUnmounted } from 'vue';
import { BoToastViewport, useToast } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const { show, clear } = useToast();

show({ title: 'Event created', description: 'Sunday, March 22, 2026 at 9:00 AM', duration: 0 });
show({
	title: 'Payment received',
	description: 'Invoice INV-002 was paid.',
	variant: 'success',
	duration: 0,
});
show({
	title: 'Sync failed',
	description: 'Check your connection and try again.',
	variant: 'destructive',
	duration: 0,
});

onUnmounted(clear);
</script>
