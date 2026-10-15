<template>
	<fixture-row title="closed, open (v-model:open)">
		<div class="w-80">
			<bo-collapsible v-model:open="closed" label="Show details">
				<p class="m-0 text-sm">Hidden details.</p>
			</bo-collapsible>
		</div>
		<div class="w-80">
			<bo-collapsible v-model:open="open" label="Order #4021 details">
				<ul class="m-0 flex flex-col gap-1 ps-4 text-sm">
					<li>2 × Bamboo notebook</li>
					<li>1 × Fountain pen</li>
					<li>Shipped 18 March 2026</li>
				</ul>
			</bo-collapsible>
		</div>
	</fixture-row>
	<fixture-row title="disabled closed, disabled open">
		<div class="w-80">
			<bo-collapsible disabled label="Disabled" />
		</div>
		<div class="w-80">
			<bo-collapsible :open="true" disabled label="Disabled and open">
				<p class="m-0 text-sm">Content stays visible.</p>
			</bo-collapsible>
		</div>
	</fixture-row>
	<fixture-row title="trigger slot, aria-label, long label, empty content">
		<div class="w-80">
			<bo-collapsible v-model:open="slotOpen" aria-label="Toggle repositories">
				<template #trigger>
					<span class="flex items-center gap-2">
						<bo-icon icon="folder" size="sm" aria-hidden="true" />
						<span>3 repositories</span>
					</span>
				</template>
				<div class="flex flex-col gap-2 text-sm">
					<div class="rounded-md border border-neutral-300 px-3 py-2">@bamboo/core</div>
					<div class="rounded-md border border-neutral-300 px-3 py-2">@bamboo/vue</div>
				</div>
			</bo-collapsible>
		</div>
		<div class="w-80">
			<bo-collapsible
				:open="true"
				label="A very long trigger label that keeps going to show how the collapsible trigger wraps"
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoCollapsible, BoIcon } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const closed = ref(false);
const open = ref(true);
const slotOpen = ref(true);
</script>
