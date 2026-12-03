<template>
	<fixture-row
		title="open menu: label, icons, shortcuts, inset, disabled, destructive, open sub menu"
	>
		<bo-menubar aria-label="Editor menu">
			<template #start><strong class="px-2 text-sm">Bamboo</strong></template>
			<template #main>
				<bo-menubar-trigger label="File">
					<bo-menubar-item value="new">New file</bo-menubar-item>
				</bo-menubar-trigger>
				<bo-menubar-trigger v-model:open="open" label="View">
					<bo-menubar-label>Panels</bo-menubar-label>
					<bo-menubar-item icon="columns" value="sidebar" shortcut="⌘B">Sidebar</bo-menubar-item>
					<bo-menubar-item icon="terminal" value="terminal" shortcut="⌘J">Terminal</bo-menubar-item>
					<bo-menubar-item inset value="minimap">Minimap</bo-menubar-item>
					<bo-menubar-item icon="download" value="export" disabled>Export layout</bo-menubar-item>
					<bo-menubar-separator />
					<bo-menubar-sub-trigger v-model:open="subOpen" value="appearance">
						<template #trigger>Appearance</template>
						<bo-menubar-item value="zoom-in" shortcut="⌘+">Zoom in</bo-menubar-item>
						<bo-menubar-item value="zoom-out" shortcut="⌘-">Zoom out</bo-menubar-item>
						<bo-menubar-item value="focus">Focus mode</bo-menubar-item>
					</bo-menubar-sub-trigger>
					<bo-menubar-separator />
					<bo-menubar-item icon="trash_2" value="reset" variant="destructive">
						Reset workspace layout to its defaults
					</bo-menubar-item>
				</bo-menubar-trigger>
				<bo-menubar-trigger label="Help">
					<bo-menubar-item value="docs">Documentation</bo-menubar-item>
				</bo-menubar-trigger>
			</template>
			<template #end><bo-button size="sm" kind="outline">Account</bo-button></template>
		</bo-menubar>
		<div class="h-80" />
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoButton,
	BoMenubar,
	BoMenubarItem,
	BoMenubarLabel,
	BoMenubarSeparator,
	BoMenubarSubTrigger,
	BoMenubarTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const subOpen = ref(true);
</script>
