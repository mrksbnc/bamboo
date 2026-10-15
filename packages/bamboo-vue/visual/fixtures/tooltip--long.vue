<template>
	<fixture-row
		title="open (manual, placement bottom-start, long content, no arrow)"
		class="items-center"
	>
		<bo-tooltip
			content="Keyboard shortcuts let you move between panels, open the command palette, and toggle the sidebar without leaving the keyboard."
			trigger="manual"
			:visible="true"
			:show-delay="0"
			:arrow="false"
			placement="bottom-start"
		>
			<bo-button kind="ghost" prefix-icon="help_circle" aria-label="Keyboard shortcuts" />
		</bo-tooltip>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoTooltip } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
