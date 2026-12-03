<template>
	<fixture-row title="sizes" class="flex-col gap-2">
		<bo-text v-for="size in sizes" :key="size" :font-size="size" white-space="nowrap">
			{{ size }} Bamboo
		</bo-text>
	</fixture-row>
	<fixture-row title="weights" class="flex-col gap-1">
		<bo-text v-for="weight in weights" :key="weight" :font-weight="weight" font-size="lg">
			{{ weight }}: The quick brown fox jumps over the lazy dog
		</bo-text>
	</fixture-row>
	<fixture-row title="variants" class="flex-col gap-1">
		<bo-text v-for="variant in variants" :key="variant" :variant="variant">
			{{ variant }}: The quick brown fox jumps over the lazy dog
		</bo-text>
		<div class="rounded bg-neutral-900 p-2">
			<bo-text variant="white">white (on a dark surface)</bo-text>
		</div>
		<div class="text-orange-600">
			<bo-text variant="inherit">inherit (parent is orange)</bo-text>
			<bo-text variant="currentColor"> / currentColor (parent is orange)</bo-text>
		</div>
		<bo-text custom-color="#9333ea">customColor #9333ea</bo-text>
	</fixture-row>
	<fixture-row title="font families" class="flex-col gap-1">
		<bo-text v-for="family in families" :key="family" :font-family="family">
			{{ family }}: Sphinx of black quartz, judge my vow 0123456789
		</bo-text>
	</fixture-row>
	<fixture-row title="alignment" class="flex-col gap-2">
		<div
			v-for="align in aligns"
			:key="align"
			class="w-96 border border-dashed border-neutral-300 dark:border-neutral-700"
		>
			<bo-text :text-align="align" class="block">
				{{ align }}: Pack my box with five dozen liquor jugs and keep the text long enough to wrap.
			</bo-text>
		</div>
	</fixture-row>
	<fixture-row title="text transform" class="flex-col gap-1">
		<bo-text v-for="transform in transforms" :key="transform" :text-transform="transform">
			{{ transform }}: the Quick brown FOX
		</bo-text>
	</fixture-row>
	<fixture-row title="white space" class="flex-col gap-2">
		<div class="w-64 border border-dashed border-neutral-300 dark:border-neutral-700">
			<bo-text white-space="nowrap" class="block overflow-hidden"
				>nowrap: this line should not wrap inside the narrow box</bo-text
			>
		</div>
		<div class="w-64 border border-dashed border-neutral-300 dark:border-neutral-700">
			<bo-text white-space="pre-line" class="block">{{ multiline }}</bo-text>
		</div>
	</fixture-row>
	<fixture-row title="line clamp (2 lines, 3 lines, none)">
		<div class="w-64">
			<bo-text :line-clamp="2">{{ longText }}</bo-text>
		</div>
		<div class="w-64">
			<bo-text :line-clamp="3" font-size="sm" variant="secondary">{{ longText }}</bo-text>
		</div>
		<div class="w-64">
			<bo-text line-clamp="none" font-size="sm">{{ longText }}</bo-text>
		</div>
	</fixture-row>
	<fixture-row title="inline in a sentence">
		<p class="m-0 w-96">
			Plain paragraph text with
			<bo-text font-weight="semibold" variant="primary">a highlighted bo-text</bo-text>
			and
			<bo-text font-family="mono" font-size="sm">inline code-like text</bo-text>
			continuing after it.
		</p>
	</fixture-row>
</template>

<script setup lang="ts">
import type {
	BoFontFamily,
	BoFontSize,
	BoFontWeight,
	BoTextAlign,
	BoTextTransform,
	BoTextVariant,
} from '@workspace/bamboo-core';
import { BoText } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const sizes: BoFontSize[] = [
	'xs',
	'sm',
	'default',
	'lg',
	'xl',
	'2xl',
	'3xl',
	'4xl',
	'5xl',
	'6xl',
	'7xl',
	'8xl',
	'9xl',
];
const weights: BoFontWeight[] = [
	'thin',
	'extra-light',
	'light',
	'regular',
	'medium',
	'semibold',
	'bold',
	'extra-bold',
	'black',
];
const variants: BoTextVariant[] = [
	'default',
	'primary',
	'secondary',
	'disabled',
	'success',
	'warning',
	'destructive',
	'black',
];
const families: BoFontFamily[] = ['inherit', 'sans', 'serif', 'mono'];
const aligns: BoTextAlign[] = ['left', 'center', 'right', 'justify'];
const transforms: BoTextTransform[] = ['none', 'capitalize', 'uppercase', 'lowercase'];
const multiline = 'pre-line:\nfirst line\nsecond line';
const longText =
	'Bamboo is a component library for building accessible interfaces. This paragraph is intentionally long so that the line clamp cuts it off after a fixed number of lines and shows an ellipsis at the end of the last visible line.';
</script>
