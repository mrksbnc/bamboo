<template>
	<fixture-row title="open: bottom placement with profile content">
		<div class="flex h-64 w-full items-start justify-center">
			<bo-hover-card v-model:open="open">
				<bo-hover-card-trigger>
					<bo-button kind="link">@bamboo</bo-button>
				</bo-hover-card-trigger>
				<bo-hover-card-content>
					<div class="flex gap-4">
						<span
							class="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-sm font-medium dark:bg-neutral-800"
						>
							BV
						</span>
						<div class="flex flex-col gap-1">
							<strong class="text-sm">@bamboo</strong>
							<p class="m-0 text-sm">A Vue 3 component library built on Tailwind CSS.</p>
							<span class="flex items-center gap-1 text-xs text-neutral-500">
								<bo-icon icon="calendar" size="xs" aria-hidden="true" />
								Joined March 2026
							</span>
						</div>
					</div>
				</bo-hover-card-content>
			</bo-hover-card>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoButton,
	BoHoverCard,
	BoHoverCardContent,
	BoHoverCardTrigger,
	BoIcon,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
