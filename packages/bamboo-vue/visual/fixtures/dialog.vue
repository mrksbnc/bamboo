<template>
	<fixture-row title="closed dialogs render only their triggers" class="items-center">
		<bo-button size="sm">Open dialog</bo-button>
		<bo-button size="sm" kind="outline" variant="primary">Info</bo-button>
		<bo-button size="sm" kind="outline" variant="warning">Warning</bo-button>
		<bo-button size="sm" kind="outline" variant="destructive">Delete project</bo-button>
		<bo-dialog
			v-for="variant in variants"
			:key="variant"
			v-model:open="closed"
			:variant="variant"
			:title="`Closed ${variant} dialog`"
			description="This dialog is closed and must not render."
		>
			<p>Hidden body.</p>
		</bo-dialog>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoDialogVariant } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoButton, BoDialog } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const closed = ref(false);
const variants: BoDialogVariant[] = ['default', 'info', 'warning', 'destructive'];
</script>
