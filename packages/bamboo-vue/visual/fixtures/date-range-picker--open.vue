<template>
	<fixture-row title="open through v-model:open: range 9-20 March 2026 across two months">
		<div class="flex h-96 w-full items-start">
			<bo-date-range-picker v-model="range" v-model:open="open" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoDateRangePicker } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

interface DateRange {
	start?: Date;
	end?: Date;
}

const range = ref<DateRange>({ start: new Date(2026, 2, 9), end: new Date(2026, 2, 20) });
const open = ref(true);
</script>
