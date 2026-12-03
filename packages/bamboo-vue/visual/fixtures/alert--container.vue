<template>
	<fixture-row title="bo-alert-container (top-right), alerts dispatched with useAlert, duration 0">
		<p class="m-0 text-sm">The container is fixed to the top-right corner of the viewport.</p>
	</fixture-row>
	<bo-alert-container position="top-right" />
</template>

<script setup lang="ts">
import { BoAlertContainer, useAlert } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const { show, clear } = useAlert();

clear();
show({ title: 'Saved', description: 'Your changes were saved.', duration: 0 });
show({ variant: 'primary', title: 'New version', description: 'Reload to update.', duration: 0 });
show({ variant: 'warning', title: 'Storage almost full', description: '90% used.', duration: 0 });
show({
	variant: 'destructive',
	title: 'Upload failed',
	description: 'The file could not be uploaded.',
	role: 'alert',
	duration: 0,
});
</script>
