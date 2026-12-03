<template>
	<fixture-row title="single keys">
		<bo-kbd>Esc</bo-kbd>
		<bo-kbd>K</bo-kbd>
		<bo-kbd>⌘</bo-kbd>
		<bo-kbd>Backspace</bo-kbd>
		<bo-kbd><bo-icon icon="arrow_up" /></bo-kbd>
	</fixture-row>
	<fixture-row title="group">
		<bo-kbd-group>
			<bo-kbd>Ctrl</bo-kbd>
			<bo-kbd>Shift</bo-kbd>
			<bo-kbd>P</bo-kbd>
		</bo-kbd-group>
		<bo-kbd-group>
			<bo-kbd>Ctrl</bo-kbd>
			<span>+</span>
			<bo-kbd>B</bo-kbd>
		</bo-kbd-group>
	</fixture-row>
	<fixture-row title="in text and in a button">
		<p class="m-0 text-sm">Press <bo-kbd>Esc</bo-kbd> to close the dialog.</p>
		<bo-button kind="outline" size="sm">Accept <bo-kbd>⏎</bo-kbd></bo-button>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoIcon, BoKbd, BoKbdGroup } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
