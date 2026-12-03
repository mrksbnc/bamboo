<template>
	<fixture-row title="ratios (default 16/9, 4/3, 1, 21/9, 9/16)" class="items-start">
		<div v-for="item in ratios" :key="item.label" class="w-40">
			<bo-aspect-ratio :ratio="item.ratio">
				<div
					class="flex h-full w-full items-center justify-center rounded-md bg-neutral-200 text-sm text-neutral-700"
				>
					{{ item.label }}
				</div>
			</bo-aspect-ratio>
		</div>
	</fixture-row>
	<fixture-row title="default ratio (no prop)">
		<div class="w-80">
			<bo-aspect-ratio>
				<div
					class="flex h-full w-full items-center justify-center rounded-md bg-blue-100 text-sm text-blue-900"
				>
					default
				</div>
			</bo-aspect-ratio>
		</div>
	</fixture-row>
	<fixture-row title="with image, overflowing content, empty">
		<div class="w-60">
			<bo-aspect-ratio :ratio="1">
				<img :src="avatarUrl" alt="Avatar" class="h-full w-full rounded-md object-cover" />
			</bo-aspect-ratio>
		</div>
		<div class="w-60">
			<bo-aspect-ratio :ratio="16 / 9">
				<div class="rounded-md bg-amber-100 p-2 text-sm text-amber-900">
					Overflowing content. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
					nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
				</div>
			</bo-aspect-ratio>
		</div>
		<div class="w-60 outline outline-dashed outline-neutral-400">
			<bo-aspect-ratio :ratio="4 / 3" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import avatarUrl from '../../src/components/bo-avatar/avatar.png';
import { BoAspectRatio } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const ratios = [
	{ label: '16 / 9', ratio: 16 / 9 },
	{ label: '4 / 3', ratio: 4 / 3 },
	{ label: '1 / 1', ratio: 1 },
	{ label: '21 / 9', ratio: 21 / 9 },
	{ label: '9 / 16', ratio: 9 / 16 },
];
</script>
