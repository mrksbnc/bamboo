<template>
	<fixture-row title="horizontal (default)" class="flex-col">
		<div class="w-96">
			<div class="flex flex-col gap-1">
				<h4 class="m-0 text-sm font-medium leading-none">Bamboo UI</h4>
				<p class="m-0 text-sm text-neutral-500">An open-source Vue component library.</p>
			</div>
			<bo-separator class="my-4" />
			<div class="flex h-5 items-center gap-4 text-sm">
				<span>Blog</span>
				<bo-separator orientation="vertical" />
				<span>Docs</span>
				<bo-separator orientation="vertical" />
				<span>Source</span>
			</div>
		</div>
	</fixture-row>
	<fixture-row title="vertical in a fixed-height row" class="items-center">
		<div class="flex h-12 items-center gap-4 text-sm">
			<span>Left</span>
			<bo-separator orientation="vertical" />
			<span>Right</span>
		</div>
	</fixture-row>
	<fixture-row title="with label, long label" class="flex-col">
		<div class="w-96"><bo-separator label="Or continue with" /></div>
		<div class="w-96">
			<bo-separator
				label="A long separator label that may need to wrap or truncate inside a narrow container"
			/>
		</div>
	</fixture-row>
	<fixture-row title="semantic (not decorative)" class="flex-col">
		<div class="w-96"><bo-separator :decorative="false" aria-label="Section break" /></div>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoSeparator } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
