<template>
	<fixture-row title="placement bottom (fixed), open menu opens upwards">
		<bo-menubar placement="bottom" aria-label="Bottom menu">
			<template #left><strong class="px-2 text-sm">Player</strong></template>
			<template #main>
				<bo-menubar-trigger v-model:open="open" label="Playback">
					<bo-menubar-item icon="play" value="play" shortcut="Space">Play</bo-menubar-item>
					<bo-menubar-item icon="skip_forward" value="next">Next track</bo-menubar-item>
					<bo-menubar-item icon="shuffle" value="shuffle">Shuffle</bo-menubar-item>
				</bo-menubar-trigger>
				<bo-menubar-trigger label="Library" />
			</template>
			<template #right><span class="px-2 text-sm text-neutral-500">Online</span></template>
		</bo-menubar>
		<div class="h-[600px]" />
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoMenubar, BoMenubarItem, BoMenubarTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
