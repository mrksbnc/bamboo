<template>
	<fixture-row title="open (manual, visible, placement top, with arrow)" class="items-center pt-16">
		<bo-tooltip
			content="Add to library"
			trigger="manual"
			:visible="true"
			:show-delay="0"
			placement="top"
		>
			<bo-button kind="outline">Hover</bo-button>
		</bo-tooltip>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoTooltip } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
