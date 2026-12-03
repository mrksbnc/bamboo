<template>
	<fixture-row v-for="kind in kinds" :key="kind" :title="`kind: ${kind}`" class="items-center">
		<bo-badge
			v-for="variant in variants"
			:key="variant"
			:kind="kind"
			:variant="variant"
			:label="variant"
		/>
	</fixture-row>
	<fixture-row title="shapes" class="items-center">
		<bo-badge v-for="shape in shapes" :key="shape" :shape="shape" :label="shape" />
		<bo-badge shape="circle" prefix-icon="check" aria-label="Done" />
		<bo-badge shape="circle" kind="outline" prefix-icon="star" aria-label="Starred" />
	</fixture-row>
	<fixture-row title="sizes" class="items-center">
		<bo-badge v-for="size in sizes" :key="size" :size="size" :label="`Size ${size}`" />
		<bo-badge
			v-for="size in sizes"
			:key="`circle-${size}`"
			:size="size"
			shape="circle"
			prefix-icon="bell"
			aria-label="Notifications"
		/>
	</fixture-row>
	<fixture-row title="icons: prefix, suffix, both, icon only" class="items-center">
		<bo-badge prefix-icon="check" label="Prefix" variant="success" />
		<bo-badge suffix-icon="x" label="Suffix" variant="secondary" />
		<bo-badge prefix-icon="star" suffix-icon="chevron_down" label="Both" kind="outline" />
		<bo-badge prefix-icon="bell" aria-label="Notifications" />
		<bo-badge suffix-icon="zap" variant="warning" aria-label="Fast" />
	</fixture-row>
	<fixture-row title="default slot, custom colors, empty, long text" class="items-center">
		<bo-badge variant="secondary"><span>Slot content 12</span></bo-badge>
		<bo-badge custom-color="#7c3aed" custom-text-color="#ffffff" label="Custom" />
		<bo-badge kind="outline" custom-color="#0891b2" label="Custom outline" />
		<bo-badge />
		<div class="w-48">
			<bo-badge label="A very long badge label that keeps going and going past its container" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type {
	BoBadgeKind,
	BoBadgeShape,
	BoBadgeSize,
	BoBadgeVariant,
} from '@workspace/bamboo-core';
import { BoBadge } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const kinds: BoBadgeKind[] = ['default', 'outline', 'ghost', 'link'];
const variants: BoBadgeVariant[] = [
	'primary',
	'secondary',
	'destructive',
	'warning',
	'success',
	'light',
	'black',
];
const shapes: BoBadgeShape[] = ['default', 'pill', 'flat', 'circle'];
const sizes: BoBadgeSize[] = ['sm', 'default', 'lg'];
</script>
