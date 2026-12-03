<template>
	<fixture-row title="open, placement bottom (default), form content">
		<div class="flex h-80 w-full justify-center pt-4">
			<bo-popover v-model:open="open">
				<template #trigger>
					<bo-popover-trigger>Dimensions</bo-popover-trigger>
				</template>
				<bo-popover-content>
					<div class="flex flex-col gap-1">
						<strong class="text-sm">Dimensions</strong>
						<span class="text-sm text-neutral-500">Set the dimensions for the layer.</span>
					</div>
					<bo-input v-model="width" label="Width" />
					<bo-input v-model="height" label="Height" />
				</bo-popover-content>
			</bo-popover>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoInput, BoPopover, BoPopoverContent, BoPopoverTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const width = ref('100%');
const height = ref('25px');
</script>
