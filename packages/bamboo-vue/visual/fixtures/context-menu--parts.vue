<template>
	<fixture-row title="open: shortcuts, submenu, checkbox and radio items">
		<bo-context-menu v-model:open="open">
			<bo-context-menu-trigger><div class="h-80 w-96">Target</div></bo-context-menu-trigger>
			<bo-context-menu-content>
				<bo-context-menu-item shortcut="⌘[">Back</bo-context-menu-item>
				<bo-context-menu-item disabled shortcut="⌘]">Forward</bo-context-menu-item>
				<bo-context-menu-sub label="More tools" :open="true">
					<bo-context-menu-item shortcut="⌘S">Save page</bo-context-menu-item>
					<bo-context-menu-item>Create shortcut</bo-context-menu-item>
					<bo-context-menu-separator />
					<bo-context-menu-item>Developer tools</bo-context-menu-item>
				</bo-context-menu-sub>
				<bo-context-menu-sub inset label="Inset submenu" />
				<bo-context-menu-separator />
				<bo-context-menu-checkbox-item v-model:checked="bookmarks" shortcut="⌘B"
					>Bookmarks</bo-context-menu-checkbox-item
				>
				<bo-context-menu-checkbox-item v-model:checked="urls"
					>Full URLs</bo-context-menu-checkbox-item
				>
				<bo-context-menu-separator />
				<bo-context-menu-label inset>People</bo-context-menu-label>
				<bo-context-menu-radio-group v-model:value="person" aria-label="People">
					<bo-context-menu-radio-item value="pedro">Pedro Duarte</bo-context-menu-radio-item>
					<bo-context-menu-radio-item value="colm">Colm Tuite</bo-context-menu-radio-item>
				</bo-context-menu-radio-group>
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
	BoContextMenuSub,
	BoContextMenuTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const bookmarks = ref(true);
const urls = ref(false);
const person = ref<string | number>('pedro');
</script>
