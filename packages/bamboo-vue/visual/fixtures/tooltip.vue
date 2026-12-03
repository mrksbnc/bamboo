<template>
	<fixture-row title="closed triggers (hover, focus, click, disabled)" class="items-center">
		<bo-tooltip content="Add to library">
			<bo-button kind="outline">Hover</bo-button>
		</bo-tooltip>
		<bo-tooltip content="Shown on focus" trigger="focus">
			<bo-button kind="outline">Focus</bo-button>
		</bo-tooltip>
		<bo-tooltip content="Click for details" trigger="click">
			<bo-button kind="outline">Click</bo-button>
		</bo-tooltip>
		<bo-tooltip content="Never shown" disabled>
			<bo-button kind="outline" disabled>Disabled</bo-button>
		</bo-tooltip>
		<bo-tooltip content="More information">
			<bo-button kind="ghost" prefix-icon="info" aria-label="More information" />
		</bo-tooltip>
	</fixture-row>
	<fixture-row title="manual, not visible" class="items-center">
		<bo-tooltip content="Hidden manual tooltip" trigger="manual" :visible="false">
			<bo-button kind="outline">Manual (hidden)</bo-button>
		</bo-tooltip>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoTooltip } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
