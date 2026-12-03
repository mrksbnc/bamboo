<template>
	<fixture-row title="open dialog">
		<bo-button size="sm">Open</bo-button>
	</fixture-row>
	<bo-command-dialog v-model:open="open">
		<bo-command-input autofocus placeholder="Type a command or search..." />
		<bo-command-list>
			<bo-command-empty>No results found.</bo-command-empty>
			<bo-command-group heading="Suggestions">
				<bo-command-item value="Calendar"><bo-icon icon="calendar" />Calendar</bo-command-item>
				<bo-command-item value="Search Emoji"><bo-icon icon="smile" />Search Emoji</bo-command-item>
				<bo-command-item value="Calculator" disabled>
					<bo-icon icon="hash" />Calculator
				</bo-command-item>
			</bo-command-group>
			<bo-command-separator />
			<bo-command-group heading="Settings">
				<bo-command-item value="Profile">
					<bo-icon icon="user" />Profile<bo-command-shortcut>⌘P</bo-command-shortcut>
				</bo-command-item>
				<bo-command-item value="Settings">
					<bo-icon icon="settings" />Settings<bo-command-shortcut>⌘S</bo-command-shortcut>
				</bo-command-item>
			</bo-command-group>
		</bo-command-list>
	</bo-command-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoButton,
	BoCommandDialog,
	BoCommandEmpty,
	BoCommandGroup,
	BoCommandInput,
	BoCommandItem,
	BoCommandList,
	BoCommandSeparator,
	BoCommandShortcut,
	BoIcon,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
