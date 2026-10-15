<template>
	<fixture-row title="sizes" class="items-center">
		<bo-icon v-for="size in sizes" :key="size" icon="star" :size="size" />
	</fixture-row>
	<fixture-row title="numeric sizes (12, 20, 32, 48 px)" class="items-center">
		<bo-icon v-for="size in pixelSizes" :key="size" icon="star" :size="size" />
	</fixture-row>
	<fixture-row title="variants" class="items-center">
		<bo-icon v-for="variant in variants" :key="variant" icon="heart" size="xl" :variant="variant" />
		<span class="rounded bg-neutral-900 p-1 dark:bg-neutral-100">
			<bo-icon icon="heart" size="xl" variant="white" />
		</span>
	</fixture-row>
	<fixture-row title="custom color, inherit in coloured text, labelled icon" class="items-center">
		<bo-icon icon="zap" size="xl" custom-color="#7c3aed" />
		<span class="text-emerald-600">
			<bo-icon icon="check_circle" size="xl" variant="inherit" />
		</span>
		<bo-icon icon="info" size="xl" aria-label="Information" />
		<bo-icon icon="help_circle" size="xl" title="Help" />
	</fixture-row>
	<fixture-row title="solid and brand icons" class="items-center">
		<bo-icon v-for="name in solidIcons" :key="name" :icon="name" size="xl" />
	</fixture-row>
	<fixture-row title="common icons">
		<div class="grid w-full grid-cols-8 gap-x-4 gap-y-3">
			<span v-for="name in commonIcons" :key="name" class="flex flex-col items-center gap-1">
				<bo-icon :icon="name" size="lg" />
				<span class="text-[10px] text-neutral-500">{{ name }}</span>
			</span>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoIconSize, BoIconVariant, Icon } from '@workspace/bamboo-core';
import { BoIcon } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const sizes: BoIconSize[] = ['xs', 'sm', 'default', 'lg', 'xl'];
const pixelSizes: BoIconSize[] = [12, 20, 32, 48];
const variants: BoIconVariant[] = [
	'current',
	'inherit',
	'primary',
	'secondary',
	'success',
	'warning',
	'destructive',
	'black',
];
const solidIcons: Icon[] = [
	'fa_solid_house',
	'fa_solid_star',
	'fa_solid_heart',
	'fa_solid_user',
	'fa_regular_star',
	'fa_regular_heart',
	'fa_brands_github',
	'fa_brands_vuejs',
];
const commonIcons: Icon[] = [
	'alert_circle',
	'alert_triangle',
	'arrow_down',
	'arrow_left',
	'arrow_right',
	'arrow_up',
	'bell',
	'bookmark',
	'calendar',
	'check',
	'check_circle',
	'chevron_down',
	'chevron_left',
	'chevron_right',
	'chevron_up',
	'clock',
	'copy',
	'download',
	'edit',
	'external_link',
	'eye',
	'eye_off',
	'file',
	'filter',
	'folder',
	'heart',
	'home',
	'info',
	'link',
	'lock',
	'mail',
	'menu',
	'more_horizontal',
	'plus',
	'search',
	'settings',
	'star',
	'trash_2',
	'upload',
	'user',
	'x',
];
</script>
