<template>
	<fixture-row
		v-for="variant in variants"
		:key="variant"
		:title="`variant: ${variant} (single, center selected)`"
	>
		<bo-toggle-group :variant="variant" default-value="center" aria-label="Text alignment">
			<bo-toggle-group-item value="left" aria-label="Align left">
				<bo-icon icon="align_left" size="sm" aria-hidden="true" />
			</bo-toggle-group-item>
			<bo-toggle-group-item value="center" aria-label="Align center">
				<bo-icon icon="align_center" size="sm" aria-hidden="true" />
			</bo-toggle-group-item>
			<bo-toggle-group-item value="right" aria-label="Align right">
				<bo-icon icon="align_right" size="sm" aria-hidden="true" />
			</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title="multiple (bold and underline selected)">
		<bo-toggle-group v-model="formats" multiple variant="outline" aria-label="Text formatting">
			<bo-toggle-group-item value="bold" aria-label="Bold">
				<bo-icon icon="bold" size="sm" aria-hidden="true" />
			</bo-toggle-group-item>
			<bo-toggle-group-item value="italic" aria-label="Italic">
				<bo-icon icon="italic" size="sm" aria-hidden="true" />
			</bo-toggle-group-item>
			<bo-toggle-group-item value="underline" aria-label="Underline">
				<bo-icon icon="underline" size="sm" aria-hidden="true" />
			</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title='one-way :model-value="week" (should select Week)'>
		<bo-toggle-group :model-value="'week'" variant="outline" aria-label="One-way range">
			<bo-toggle-group-item value="day">Day</bo-toggle-group-item>
			<bo-toggle-group-item value="week">Week</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title="sizes" class="flex-col">
		<bo-toggle-group
			v-for="size in sizes"
			:key="size"
			:size="size"
			variant="outline"
			default-value="week"
			:aria-label="`Range ${size}`"
		>
			<bo-toggle-group-item value="day">Day</bo-toggle-group-item>
			<bo-toggle-group-item value="week">Week</bo-toggle-group-item>
			<bo-toggle-group-item value="month">Month</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title="nothing selected, text and icon items">
		<bo-toggle-group aria-label="View">
			<bo-toggle-group-item value="grid">
				<bo-icon icon="grid" size="sm" aria-hidden="true" />
				Grid
			</bo-toggle-group-item>
			<bo-toggle-group-item value="list">
				<bo-icon icon="list" size="sm" aria-hidden="true" />
				List
			</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title="disabled item, disabled group">
		<bo-toggle-group variant="outline" default-value="day" aria-label="Disabled item">
			<bo-toggle-group-item value="day">Day</bo-toggle-group-item>
			<bo-toggle-group-item value="week" disabled>Week</bo-toggle-group-item>
			<bo-toggle-group-item value="month">Month</bo-toggle-group-item>
		</bo-toggle-group>
		<bo-toggle-group variant="outline" default-value="day" disabled aria-label="Disabled group">
			<bo-toggle-group-item value="day">Day</bo-toggle-group-item>
			<bo-toggle-group-item value="week">Week</bo-toggle-group-item>
			<bo-toggle-group-item value="month">Month</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title="vertical">
		<bo-toggle-group
			orientation="vertical"
			variant="outline"
			default-value="sun"
			aria-label="Theme"
		>
			<bo-toggle-group-item value="sun">
				<bo-icon icon="sun" size="sm" aria-hidden="true" />
				Light
			</bo-toggle-group-item>
			<bo-toggle-group-item value="moon">
				<bo-icon icon="moon" size="sm" aria-hidden="true" />
				Dark
			</bo-toggle-group-item>
			<bo-toggle-group-item value="settings">
				<bo-icon icon="settings" size="sm" aria-hidden="true" />
				System preference
			</bo-toggle-group-item>
		</bo-toggle-group>
		<bo-toggle-group orientation="vertical" default-value="moon" aria-label="Theme default variant">
			<bo-toggle-group-item value="sun">Light</bo-toggle-group-item>
			<bo-toggle-group-item value="moon">Dark</bo-toggle-group-item>
		</bo-toggle-group>
	</fixture-row>
	<fixture-row title="full width (stretched items)">
		<div class="w-96">
			<bo-toggle-group
				variant="outline"
				default-value="monthly"
				class="w-full"
				aria-label="Billing period"
			>
				<bo-toggle-group-item value="monthly">Monthly</bo-toggle-group-item>
				<bo-toggle-group-item value="yearly">Yearly billing with a long label</bo-toggle-group-item>
			</bo-toggle-group>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoToggleSize, BoToggleVariant } from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoIcon, BoToggleGroup, BoToggleGroupItem } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants: BoToggleVariant[] = ['default', 'outline'];
const sizes: BoToggleSize[] = ['sm', 'default', 'lg'];
const formats = ref(['bold', 'underline']);
</script>
