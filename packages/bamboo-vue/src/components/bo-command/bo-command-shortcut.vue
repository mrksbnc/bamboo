<template>
	<span
		:id="id"
		:data-testid="dataTestId"
		data-slot="command-shortcut"
		:class="COMMAND_MANIFEST.styles.shortcut"
	>
		<slot />
	</span>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandShortcutProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoCommandShortcutProps>(), {
	id: () => generateComponentId('command-shortcut'),
	dataTestId: () => generateDataTestId('command-shortcut'),
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
