<template>
	<fixture-row title="closed: text trigger and avatar-style trigger" class="items-center">
		<bo-hover-card>
			<bo-hover-card-trigger>
				<bo-button kind="link">@bamboo</bo-button>
			</bo-hover-card-trigger>
			<bo-hover-card-content>Hidden content.</bo-hover-card-content>
		</bo-hover-card>
		<bo-hover-card placement="right">
			<bo-hover-card-trigger>
				<span
					class="inline-flex size-9 items-center justify-center rounded-full bg-neutral-200 text-sm font-medium dark:bg-neutral-800"
				>
					AL
				</span>
			</bo-hover-card-trigger>
			<bo-hover-card-content>Hidden content.</bo-hover-card-content>
		</bo-hover-card>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoHoverCard, BoHoverCardContent, BoHoverCardTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
