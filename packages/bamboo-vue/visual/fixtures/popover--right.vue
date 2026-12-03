<template>
	<fixture-row title="open, placement right, empty content">
		<div class="flex h-40 w-full items-center ps-8">
			<bo-popover v-model:open="open" placement="right">
				<template #trigger>
					<bo-popover-trigger>Right</bo-popover-trigger>
				</template>
				<bo-popover-content />
			</bo-popover>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
