<template>
	<fixture-row title="closed: trigger area (right-click opens the menu)">
		<bo-context-menu>
			<bo-context-menu-trigger>
				<div
					class="flex h-36 w-80 items-center justify-center rounded-md border border-dashed border-neutral-400 text-sm"
				>
					Right click here
				</div>
			</bo-context-menu-trigger>
			<bo-context-menu-content>
				<bo-context-menu-item>Back</bo-context-menu-item>
				<bo-context-menu-item>Forward</bo-context-menu-item>
			</bo-context-menu-content>
		</bo-context-menu>
	</fixture-row>
</template>

<script setup lang="ts">
import {
	BoContextMenu,
	BoContextMenuContent,
	BoContextMenuItem,
	BoContextMenuTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
