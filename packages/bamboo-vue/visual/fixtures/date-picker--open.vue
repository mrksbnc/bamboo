<template>
	<fixture-row title="open through v-model:open: selected 12 March 2026, calendar opens on March">
		<div class="flex h-96 w-full items-start">
			<bo-date-picker v-model="selected" v-model:open="open" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoDatePicker } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const selected = ref<Date | undefined>(new Date(2026, 2, 12));
const open = ref(true);
</script>
