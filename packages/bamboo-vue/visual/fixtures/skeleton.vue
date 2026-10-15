<template>
	<fixture-row title="variants" class="items-center">
		<div class="w-64"><bo-skeleton variant="text" aria-label="Loading text" /></div>
		<bo-skeleton variant="circle" aria-label="Loading avatar" />
		<div class="w-64"><bo-skeleton variant="rect" aria-label="Loading block" /></div>
	</fixture-row>
	<fixture-row title="default (rect)">
		<div class="w-64"><bo-skeleton /></div>
	</fixture-row>
	<fixture-row title="custom width and height" class="items-end">
		<bo-skeleton variant="text" width="120px" height="0.75rem" />
		<bo-skeleton variant="circle" width="64px" height="64px" />
		<bo-skeleton variant="rect" width="200px" height="120px" />
		<bo-skeleton variant="rect" width="4rem" height="4rem" />
	</fixture-row>
	<fixture-row title="not animated" class="items-center">
		<div class="w-64"><bo-skeleton variant="text" :animated="false" /></div>
		<bo-skeleton variant="circle" :animated="false" />
		<div class="w-64"><bo-skeleton :animated="false" /></div>
	</fixture-row>
	<fixture-row title="composition: card placeholder">
		<div
			class="flex w-80 flex-col gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800"
		>
			<div class="flex items-center gap-3">
				<bo-skeleton variant="circle" aria-label="Loading avatar" />
				<div class="flex flex-1 flex-col gap-2">
					<bo-skeleton variant="text" width="60%" />
					<bo-skeleton variant="text" width="40%" />
				</div>
			</div>
			<bo-skeleton variant="rect" height="8rem" />
			<bo-skeleton variant="text" />
			<bo-skeleton variant="text" width="80%" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoSkeleton } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
