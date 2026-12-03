<template>
	<fixture-row title="open, placement top-start, offset 12, long text">
		<div class="flex h-72 w-full items-end ps-8">
			<bo-popover v-model:open="open" placement="top-start" :offset="12">
				<template #trigger>
					<bo-popover-trigger>Top start</bo-popover-trigger>
				</template>
				<bo-popover-content>
					<p class="m-0">
						Popover content wraps when the text is longer than the panel width, so long descriptions
						stay readable without stretching the panel across the page.
					</p>
				</bo-popover-content>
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
