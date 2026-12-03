<template>
	<fixture-row title="open: left side, sm size, navigation list, no footer">
		<bo-button size="sm" kind="outline">Open navigation</bo-button>
	</fixture-row>
	<bo-drawer v-model:open="open" side="left" size="sm" title="Navigation">
		<nav class="flex flex-col gap-1">
			<bo-button v-for="item in items" :key="item" kind="ghost" variant="secondary" full-width>
				{{ item }}
			</bo-button>
		</nav>
	</bo-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDrawer } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const items = ['Overview', 'Projects', 'Members', 'Billing', 'Settings'];
</script>
