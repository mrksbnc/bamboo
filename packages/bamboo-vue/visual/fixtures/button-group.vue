<template>
	<fixture-row title="attached (default), single selection v-model" class="items-center">
		<bo-button-group v-model="alignment">
			<bo-button-group-item value="left">Left</bo-button-group-item>
			<bo-button-group-item value="center">Center</bo-button-group-item>
			<bo-button-group-item value="right">Right</bo-button-group-item>
		</bo-button-group>
		<bo-button-group>
			<bo-button-group-item value="back">Back</bo-button-group-item>
			<bo-button-group-item value="next">Next</bo-button-group-item>
		</bo-button-group>
	</fixture-row>
	<fixture-row title="multiple selection" class="items-center">
		<bo-button-group v-model="filters" multiple>
			<bo-button-group-item value="open">Open</bo-button-group-item>
			<bo-button-group-item value="assigned">Assigned</bo-button-group-item>
			<bo-button-group-item value="review">Review</bo-button-group-item>
		</bo-button-group>
	</fixture-row>
	<fixture-row title="variants (first item selected)" class="flex-col">
		<bo-button-group
			v-for="variant in variants"
			:key="variant"
			:variant="variant"
			:model-value="'one'"
		>
			<bo-button-group-item value="one">{{ variant }}</bo-button-group-item>
			<bo-button-group-item value="two">Two</bo-button-group-item>
			<bo-button-group-item value="three">Three</bo-button-group-item>
		</bo-button-group>
	</fixture-row>
	<fixture-row title="sizes" class="flex-col">
		<bo-button-group v-for="size in sizes" :key="size" :size="size" :model-value="'a'">
			<bo-button-group-item value="a">Size {{ size }}</bo-button-group-item>
			<bo-button-group-item value="b">Second</bo-button-group-item>
		</bo-button-group>
	</fixture-row>
	<fixture-row title="not attached, vertical, vertical full width" class="items-start">
		<bo-button-group :attached="false" :model-value="'list'">
			<bo-button-group-item value="list">List</bo-button-group-item>
			<bo-button-group-item value="board">Board</bo-button-group-item>
		</bo-button-group>
		<bo-button-group orientation="vertical" :model-value="'activity'">
			<bo-button-group-item value="overview">Overview</bo-button-group-item>
			<bo-button-group-item value="activity">Activity</bo-button-group-item>
			<bo-button-group-item value="settings">Settings</bo-button-group-item>
		</bo-button-group>
		<div class="w-60">
			<bo-button-group orientation="vertical" full-width>
				<bo-button-group-item value="overview">Overview</bo-button-group-item>
				<bo-button-group-item value="activity">Activity</bo-button-group-item>
			</bo-button-group>
		</div>
	</fixture-row>
	<fixture-row title="full width horizontal">
		<div class="w-[480px]">
			<bo-button-group full-width :model-value="'week'">
				<bo-button-group-item value="day">Day</bo-button-group-item>
				<bo-button-group-item value="week">Week</bo-button-group-item>
				<bo-button-group-item value="month">Month</bo-button-group-item>
			</bo-button-group>
		</div>
	</fixture-row>
	<fixture-row
		title="icon items, per-item size and variant, disabled item, single item"
		class="items-center"
	>
		<bo-button-group v-model="view">
			<bo-button-group-item value="list" aria-label="List view">
				<bo-icon icon="list" aria-hidden="true" />
			</bo-button-group-item>
			<bo-button-group-item value="grid" aria-label="Grid view">
				<bo-icon icon="grid" aria-hidden="true" />
			</bo-button-group-item>
		</bo-button-group>
		<bo-button-group>
			<bo-button-group-item value="sm" size="sm">Small item</bo-button-group-item>
			<bo-button-group-item value="lg" size="lg" variant="primary"
				>Large primary item</bo-button-group-item
			>
		</bo-button-group>
		<bo-button-group :model-value="'disabled'">
			<bo-button-group-item value="on">Available</bo-button-group-item>
			<bo-button-group-item value="disabled" disabled>Disabled selected</bo-button-group-item>
			<bo-button-group-item value="off" disabled>Disabled</bo-button-group-item>
		</bo-button-group>
		<bo-button-group>
			<bo-button-group-item value="only">Only item</bo-button-group-item>
		</bo-button-group>
	</fixture-row>
	<fixture-row title="toolbar with icons and text (multiple, two pressed)" class="items-center">
		<bo-button-group v-model="formatting" multiple>
			<bo-button-group-item value="bold" aria-label="Bold"
				><bo-icon icon="bold" aria-hidden="true"
			/></bo-button-group-item>
			<bo-button-group-item value="italic" aria-label="Italic"
				><bo-icon icon="italic" aria-hidden="true"
			/></bo-button-group-item>
			<bo-button-group-item value="underline" aria-label="Underline"
				><bo-icon icon="underline" aria-hidden="true"
			/></bo-button-group-item>
		</bo-button-group>
		<bo-button-group>
			<bo-button-group-item value="copy"
				><bo-icon icon="copy" aria-hidden="true" />Copy</bo-button-group-item
			>
			<bo-button-group-item value="share"
				><bo-icon icon="share" aria-hidden="true" />Share</bo-button-group-item
			>
		</bo-button-group>
	</fixture-row>
	<fixture-row title="buttons joined in a group (inherits size sm)" class="items-center">
		<bo-button-group size="sm">
			<bo-button kind="outline" variant="secondary">Archive</bo-button>
			<bo-button kind="outline" variant="secondary">Report</bo-button>
			<bo-button kind="outline" variant="secondary" prefix-icon="chevron_down" aria-label="More" />
		</bo-button-group>
		<bo-button-group>
			<bo-button>Save</bo-button>
			<bo-button prefix-icon="chevron_down" aria-label="More save options" />
		</bo-button-group>
		<bo-button-group orientation="vertical">
			<bo-button kind="outline" variant="secondary" prefix-icon="plus" aria-label="Zoom in" />
			<bo-button kind="outline" variant="secondary" prefix-icon="minus" aria-label="Zoom out" />
		</bo-button-group>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoButtonSize, BoButtonVariant } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoButton, BoButtonGroup, BoButtonGroupItem, BoIcon } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const alignment = ref<string | number>('center');
const filters = ref<(string | number)[]>(['open', 'review']);
const view = ref<string | number>('list');
const formatting = ref<(string | number)[]>(['bold', 'italic']);

const variants: BoButtonVariant[] = [
	'primary',
	'secondary',
	'success',
	'warning',
	'destructive',
	'light',
	'dark',
];
const sizes: BoButtonSize[] = ['xs', 'sm', 'default', 'lg', 'xl'];
</script>
