<template>
	<kbd :id="id" :data-testid="dataTestId" data-slot="kbd-group" :class="KBD_MANIFEST.styles.group">
		<slot />
	</kbd>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	KBD_MANIFEST,
	type BoKbdGroupProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoKbdGroupProps>(), {
	id: () => generateComponentId('kbd-group'),
	dataTestId: () => generateDataTestId('kbd-group'),
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/kbd.manifest.css';
</style>
