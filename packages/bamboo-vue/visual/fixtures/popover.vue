<template>
	<fixture-row title="closed triggers" class="items-center">
		<bo-popover v-for="placement in placements" :key="placement" :placement="placement">
			<template #trigger>
				<bo-popover-trigger>{{ placement }}</bo-popover-trigger>
			</template>
			<bo-popover-content>Content placed {{ placement }}.</bo-popover-content>
		</bo-popover>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoPopoverPlacement } from '@workspace/bamboo-core';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const placements: BoPopoverPlacement[] = ['bottom', 'top-start', 'right', 'left-end'];
</script>
