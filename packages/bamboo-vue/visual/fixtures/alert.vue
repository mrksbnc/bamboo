<template>
	<fixture-row title="variants" class="flex-col">
		<div v-for="variant in variants" :key="variant" class="w-[560px]">
			<bo-alert
				:variant="variant"
				:title="`Variant: ${variant}`"
				description="Your changes were saved."
			/>
		</div>
	</fixture-row>
	<fixture-row title="title only, description only" class="flex-col">
		<div class="w-[560px]">
			<bo-alert variant="primary" title="Heads up" />
		</div>
		<div class="w-[560px]">
			<bo-alert variant="warning" description="Only a description, without a title." />
		</div>
	</fixture-row>
	<fixture-row title="icons: hidden, custom icon" class="flex-col">
		<div class="w-[560px]">
			<bo-alert
				variant="destructive"
				:show-icon="false"
				title="No icon"
				description="show-icon is false."
			/>
		</div>
		<div class="w-[560px]">
			<bo-alert
				variant="primary"
				icon="bell"
				title="Custom icon"
				description="The icon prop overrides the variant icon."
			/>
		</div>
		<div class="w-[560px]">
			<bo-alert
				icon="info"
				title="Default variant with icon"
				description="The default variant has no icon unless one is passed."
			/>
		</div>
	</fixture-row>
	<fixture-row title="role status, default slot" class="flex-col">
		<div class="w-[560px]">
			<bo-alert
				variant="primary"
				role="status"
				title="Status role"
				description="Announced politely."
			/>
		</div>
		<div class="w-[560px]">
			<bo-alert variant="primary">
				<strong>Custom content.</strong>
				<span>The default slot replaces the generated title and description.</span>
			</bo-alert>
		</div>
	</fixture-row>
	<fixture-row title="long text" class="flex-col">
		<div class="w-[560px]">
			<bo-alert
				variant="warning"
				title="A long alert title that keeps going to show how the title wraps when it does not fit on one line"
				description="A long description. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
			/>
		</div>
	</fixture-row>
	<fixture-row title="empty (no title, no description)" class="flex-col">
		<div class="w-[560px]">
			<bo-alert />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoAlertVariant } from '@workspace/bamboo-core';
import { BoAlert } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants: BoAlertVariant[] = ['default', 'primary', 'success', 'warning', 'destructive'];
</script>
