<template>
	<fixture-row title="closed drawers render only their triggers" class="items-center">
		<bo-button size="sm">Open drawer</bo-button>
		<bo-button size="sm" kind="outline">Open navigation</bo-button>
		<bo-drawer
			v-for="side in sides"
			:key="side"
			v-model:open="closed"
			:side="side"
			:title="`Closed ${side} drawer`"
			description="This drawer is closed and must not render."
		>
			<p>Hidden body.</p>
		</bo-drawer>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoDrawerSide } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoButton, BoDrawer } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const closed = ref(false);
const sides: BoDrawerSide[] = ['top', 'bottom', 'left', 'right'];
</script>
