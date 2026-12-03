<template>
	<kbd :id="id" :data-testid="dataTestId" data-slot="kbd" :class="KBD_MANIFEST.styles.base">
		<slot />
	</kbd>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	KBD_MANIFEST,
	type BoKbdProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoKbdProps>(), {
	id: () => generateComponentId('kbd'),
	dataTestId: () => generateDataTestId('kbd'),
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/kbd.manifest.css';
</style>
