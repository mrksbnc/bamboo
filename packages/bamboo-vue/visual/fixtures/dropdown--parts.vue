<template>
	<fixture-row title="open: shortcuts, submenu, checkbox and radio items">
		<div class="flex h-96 w-full items-start justify-start ps-40">
			<bo-dropdown v-model:open="open">
				<template #trigger>View</template>
				<bo-dropdown-item shortcut="⌘[">Back</bo-dropdown-item>
				<bo-dropdown-item disabled shortcut="⌘]">Forward</bo-dropdown-item>
				<bo-dropdown-sub label="More tools" :open="true">
					<bo-dropdown-item shortcut="⌘S">Save page</bo-dropdown-item>
					<bo-dropdown-item>Create shortcut</bo-dropdown-item>
					<bo-dropdown-separator />
					<bo-dropdown-item>Developer tools</bo-dropdown-item>
				</bo-dropdown-sub>
				<bo-dropdown-sub inset label="Inset submenu" />
				<bo-dropdown-separator />
				<bo-dropdown-checkbox-item v-model:checked="bookmarks" shortcut="⌘B"
					>Bookmarks</bo-dropdown-checkbox-item
				>
				<bo-dropdown-checkbox-item v-model:checked="urls">Full URLs</bo-dropdown-checkbox-item>
				<bo-dropdown-separator />
				<bo-dropdown-label inset>People</bo-dropdown-label>
				<bo-dropdown-radio-group v-model:value="person" aria-label="People">
					<bo-dropdown-radio-item value="pedro">Pedro Duarte</bo-dropdown-radio-item>
					<bo-dropdown-radio-item value="colm">Colm Tuite</bo-dropdown-radio-item>
				</bo-dropdown-radio-group>
			</bo-dropdown>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoDropdown,
	BoDropdownCheckboxItem,
	BoDropdownItem,
	BoDropdownLabel,
	BoDropdownRadioGroup,
	BoDropdownRadioItem,
	BoDropdownSeparator,
	BoDropdownSub,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
const bookmarks = ref(true);
const urls = ref(false);
const person = ref<string | number>('pedro');
</script>
