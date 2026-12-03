<template>
	<fixture-row
		title="placement top (fixed, as shipped), start / main / end slots, disabled trigger"
	>
		<bo-menubar aria-label="Workspace menu">
			<template #start><strong class="px-2 text-sm">Bamboo</strong></template>
			<template #main>
				<bo-menubar-trigger label="File">
					<bo-menubar-item value="new">New file</bo-menubar-item>
				</bo-menubar-trigger>
				<bo-menubar-trigger label="Edit">
					<bo-menubar-item value="undo">Undo</bo-menubar-item>
				</bo-menubar-trigger>
				<bo-menubar-trigger>
					<template #trigger>View</template>
					<bo-menubar-item value="sidebar">Sidebar</bo-menubar-item>
				</bo-menubar-trigger>
				<bo-menubar-trigger label="Archive" disabled>
					<bo-menubar-item value="restore">Restore</bo-menubar-item>
				</bo-menubar-trigger>
			</template>
			<template #end><bo-button size="sm" kind="outline">Account</bo-button></template>
		</bo-menubar>
		<p class="m-0 text-sm text-neutral-500">
			The menubar is position: fixed and floats at the top centre of the viewport.
		</p>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoMenubar, BoMenubarItem, BoMenubarTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
