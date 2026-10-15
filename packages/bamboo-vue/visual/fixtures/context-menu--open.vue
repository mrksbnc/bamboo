<template>
	<fixture-row
		title="open via v-model:open (labels, inset, icons, disabled, checkbox, radio, separator, destructive)"
	>
		<bo-context-menu v-model:open="open">
			<bo-context-menu-trigger>
				<div
					class="flex h-36 w-80 items-center justify-center rounded-md border border-dashed border-neutral-400 text-sm"
				>
					Right click here
				</div>
			</bo-context-menu-trigger>
			<bo-context-menu-content>
				<bo-context-menu-label>Actions</bo-context-menu-label>
				<bo-context-menu-item><bo-icon icon="copy" aria-hidden="true" />Copy</bo-context-menu-item>
				<bo-context-menu-item
					><bo-icon icon="scissors" aria-hidden="true" />Cut</bo-context-menu-item
				>
				<bo-context-menu-item disabled
					><bo-icon icon="clipboard" aria-hidden="true" />Paste</bo-context-menu-item
				>
				<bo-context-menu-item inset>Inset item</bo-context-menu-item>
				<bo-context-menu-separator />
				<bo-context-menu-label inset>View</bo-context-menu-label>
				<bo-context-menu-checkbox-item v-model:checked="showBookmarks"
					>Show bookmarks</bo-context-menu-checkbox-item
				>
				<bo-context-menu-checkbox-item v-model:checked="showUrls"
					>Show full URLs</bo-context-menu-checkbox-item
				>
				<bo-context-menu-separator />
				<bo-context-menu-label inset>People</bo-context-menu-label>
				<bo-context-menu-radio-group v-model:value="person">
					<bo-context-menu-radio-item value="pedro">Pedro Duarte</bo-context-menu-radio-item>
					<bo-context-menu-radio-item value="colm">Colm Tuite</bo-context-menu-radio-item>
					<bo-context-menu-radio-item value="disabled" disabled
						>Unavailable person</bo-context-menu-radio-item
					>
				</bo-context-menu-radio-group>
				<bo-context-menu-separator />
				<bo-context-menu-item variant="destructive"
					><bo-icon icon="trash" aria-hidden="true" />Delete</bo-context-menu-item
				>
			</bo-context-menu-content>
		</bo-context-menu>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoContextMenu,
	BoContextMenuCheckboxItem,
	BoContextMenuContent,
	BoContextMenuItem,
	BoContextMenuLabel,
	BoContextMenuRadioGroup,
	BoContextMenuRadioItem,
	BoContextMenuSeparator,
	BoContextMenuTrigger,
	BoIcon,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const showBookmarks = ref(true);
const showUrls = ref(false);
const person = ref<string | number>('pedro');
</script>
