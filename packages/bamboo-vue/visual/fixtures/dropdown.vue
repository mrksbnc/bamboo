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
import { BoDropdown, BoDropdownItem, BoIcon } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
