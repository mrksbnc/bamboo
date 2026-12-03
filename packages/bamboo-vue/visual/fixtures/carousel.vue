<template>
	<fixture-row title="first slide (prev enabled because loop defaults to true)">
		<div class="w-[440px]">
			<bo-carousel v-model="first" :autoplay="false" aria-label="Project highlights">
				<template #item-0
					><div class="slide bg-blue-100 text-blue-900">Project overview</div></template
				>
				<template #item-1
					><div class="slide bg-emerald-100 text-emerald-900">Team activity</div></template
				>
				<template #item-2
					><div class="slide bg-amber-100 text-amber-900">Release notes</div></template
				>
			</bo-carousel>
		</div>
		<div class="w-[440px]">
			<bo-carousel v-model="middle" :autoplay="false" aria-label="Middle slide active">
				<template #item-0
					><div class="slide bg-blue-100 text-blue-900">Project overview</div></template
				>
				<template #item-1
					><div class="slide bg-emerald-100 text-emerald-900">Team activity (active)</div></template
				>
				<template #item-2
					><div class="slide bg-amber-100 text-amber-900">Release notes</div></template
				>
			</bo-carousel>
		</div>
	</fixture-row>
	<fixture-row title="loop false: first slide (prev disabled), last slide (next disabled)">
		<div class="w-[440px]">
			<bo-carousel
				v-model="noLoopFirst"
				:loop="false"
				:autoplay="false"
				aria-label="No loop, first"
			>
				<template #item-0
					><div class="slide border border-neutral-300">Faster builds</div></template
				>
				<template #item-1
					><div class="slide border border-neutral-300">New integrations</div></template
				>
				<template #item-2><div class="slide border border-neutral-300">Better docs</div></template>
				<template #item-3
					><div class="slide border border-neutral-300">Smaller bundles</div></template
				>
			</bo-carousel>
		</div>
		<div class="w-[440px]">
			<bo-carousel v-model="noLoopLast" :loop="false" :autoplay="false" aria-label="No loop, last">
				<template #item-0
					><div class="slide border border-neutral-300">Faster builds</div></template
				>
				<template #item-1
					><div class="slide border border-neutral-300">New integrations</div></template
				>
				<template #item-2><div class="slide border border-neutral-300">Better docs</div></template>
				<template #item-3
					><div class="slide border border-neutral-300">Smaller bundles (last)</div></template
				>
			</bo-carousel>
		</div>
	</fixture-row>
	<fixture-row title="vertical orientation (second slide)">
		<div class="w-[440px]">
			<bo-carousel
				v-model="vertical"
				orientation="vertical"
				:autoplay="false"
				aria-label="Vertical"
			>
				<template #item-0><div class="slide bg-blue-100 text-blue-900">Vertical one</div></template>
				<template #item-1
					><div class="slide bg-emerald-100 text-emerald-900">Vertical two</div></template
				>
				<template #item-2
					><div class="slide bg-amber-100 text-amber-900">Vertical three</div></template
				>
			</bo-carousel>
		</div>
	</fixture-row>
	<fixture-row title="rich content, single slide (no controls), empty (default slot)">
		<div class="w-[440px]">
			<bo-carousel v-model="rich" :autoplay="false" aria-label="Release highlights">
				<template #item-0>
					<article class="flex flex-col gap-2 rounded-lg border border-neutral-300 p-6">
						<h3 class="m-0 text-base font-semibold">Faster builds</h3>
						<p class="m-0 text-sm">
							Incremental builds now reuse cached manifests, which cuts cold start times by more
							than half on large workspaces.
						</p>
						<div><bo-button size="sm">Read more</bo-button></div>
					</article>
				</template>
				<template #item-1>
					<article class="rounded-lg border border-neutral-300 p-6">
						<h3 class="m-0 text-base font-semibold">New integrations</h3>
					</article>
				</template>
			</bo-carousel>
		</div>
		<div class="w-[200px]">
			<bo-carousel :autoplay="false" aria-label="Single slide">
				<template #item-0
					><div class="slide bg-neutral-100 text-neutral-900">Only slide</div></template
				>
			</bo-carousel>
		</div>
		<div class="w-[200px]">
			<bo-carousel :autoplay="false" aria-label="Empty">
				<div class="slide border border-dashed border-neutral-400">Default slot, no items</div>
			</bo-carousel>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoCarousel } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const first = ref(0);
const middle = ref(1);
const noLoopFirst = ref(0);
const noLoopLast = ref(3);
const vertical = ref(1);
const rich = ref(0);
</script>

<style scoped>
.slide {
	display: flex;
	height: 8rem;
	align-items: center;
	justify-content: center;
	border-radius: 0.75rem;
	font-size: 0.875rem;
}
</style>
