<template>
	<fixture-row
		title="closed: default trigger, custom trigger, icon trigger, disabled"
		class="items-center"
	>
		<bo-dropdown>
			<bo-dropdown-item>Rename</bo-dropdown-item>
		</bo-dropdown>
		<bo-dropdown>
			<template #trigger>Actions</template>
			<bo-dropdown-item>Rename</bo-dropdown-item>
		</bo-dropdown>
		<bo-dropdown aria-label="More actions">
			<template #trigger><bo-icon icon="more_horizontal" aria-hidden="true" /></template>
			<bo-dropdown-item>Rename</bo-dropdown-item>
		</bo-dropdown>
		<bo-dropdown disabled>
			<template #trigger>Disabled</template>
			<bo-dropdown-item>Rename</bo-dropdown-item>
		</bo-dropdown>
	</fixture-row>
	<fixture-row
		title="selected radio item: two selections at the same width, hideSelection on an icon trigger"
		class="items-center"
	>
		<bo-dropdown v-for="value in ['newest', 'popular']" :key="value">
			<template #trigger>Sort</template>
			<bo-dropdown-radio-group :value="value" aria-label="Sort">
				<bo-dropdown-radio-item value="newest">Newest</bo-dropdown-radio-item>
				<bo-dropdown-radio-item value="popular">Most popular</bo-dropdown-radio-item>
			</bo-dropdown-radio-group>
		</bo-dropdown>
		<bo-dropdown aria-label="Sort" hide-selection>
			<template #trigger><bo-icon icon="more_horizontal" aria-hidden="true" /></template>
			<bo-dropdown-radio-group value="newest" aria-label="Sort">
				<bo-dropdown-radio-item value="newest">Newest</bo-dropdown-radio-item>
			</bo-dropdown-radio-group>
		</bo-dropdown>
	</fixture-row>
	<fixture-row title="long trigger text">
		<div class="w-48">
			<bo-dropdown>
				<template #trigger>Workspace settings for the marketing team</template>
				<bo-dropdown-item>Rename</bo-dropdown-item>
			</bo-dropdown>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import {
	BoDropdown,
	BoDropdownItem,
	BoDropdownRadioGroup,
	BoDropdownRadioItem,
	BoIcon,
} from '#/index.js';
import FixtureRow from '#visual/fixture-row.vue';
</script>
