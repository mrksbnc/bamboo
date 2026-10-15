<template>
	<fixture-row title="vertical overflow (max-height 200)">
		<div class="w-64 rounded-md border border-neutral-200 dark:border-neutral-800">
			<bo-scroll-area :max-height="200" aria-label="Tags">
				<div class="p-4">
					<h4 class="mb-4 mt-0 text-sm font-medium leading-none">Tags</h4>
					<div
						v-for="tag in tags"
						:key="tag"
						class="border-b border-neutral-200 py-2 text-sm dark:border-neutral-800"
					>
						{{ tag }}
					</div>
				</div>
			</bo-scroll-area>
		</div>
	</fixture-row>
	<fixture-row title="horizontal overflow">
		<div class="w-96 rounded-md border border-neutral-200 dark:border-neutral-800">
			<bo-scroll-area :max-height="180" aria-label="Artwork">
				<div class="flex w-max gap-4 p-4">
					<figure v-for="artist in artists" :key="artist" class="m-0 shrink-0">
						<div class="h-24 w-36 rounded-md bg-neutral-200 dark:bg-neutral-800" />
						<figcaption class="pt-2 text-xs text-neutral-500">Photo by {{ artist }}</figcaption>
					</figure>
				</div>
			</bo-scroll-area>
		</div>
	</fixture-row>
	<fixture-row title="both directions (corner), masked">
		<div class="w-80 rounded-md border border-neutral-200 dark:border-neutral-800">
			<bo-scroll-area :max-height="160" aria-label="Both directions">
				<div class="w-[640px] p-4 text-sm">
					<p v-for="n in 10" :key="n" class="mt-0">
						Row {{ n }}: a wide line of content that is wider than the viewport.
					</p>
				</div>
			</bo-scroll-area>
		</div>
		<div class="w-64 rounded-md border border-neutral-200 dark:border-neutral-800">
			<bo-scroll-area :max-height="160" masked aria-label="Masked">
				<div class="p-4 text-sm">
					<p v-for="n in 10" :key="n" class="mt-0">Masked line {{ n }}</p>
				</div>
			</bo-scroll-area>
		</div>
	</fixture-row>
	<fixture-row title="content fits (no scrollbar), empty">
		<div class="w-64 rounded-md border border-neutral-200 dark:border-neutral-800">
			<bo-scroll-area :max-height="160">
				<p class="m-0 p-4 text-sm">Short content.</p>
			</bo-scroll-area>
		</div>
		<div class="h-20 w-64 rounded-md border border-neutral-200 dark:border-neutral-800">
			<bo-scroll-area aria-label="Empty" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoScrollArea } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const tags = Array.from({ length: 30 }, (_, index) => `v1.2.0-beta.${30 - index}`);
const artists = ['Ornella Binni', 'Tom Byrom', 'Vladimir Malyavko', 'Alex Knight'];
</script>
