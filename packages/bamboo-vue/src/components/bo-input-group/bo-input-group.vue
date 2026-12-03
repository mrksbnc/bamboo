<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		role="group"
		data-slot="input-group"
		:aria-label="ariaLabel"
		:aria-labelledby="ariaLabelledBy"
		:class="INPUT_GROUP_MANIFEST.styles.base"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	INPUT_GROUP_MANIFEST,
	type BoInputGroupProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoInputGroupProps>(), {
	id: () => generateComponentId('input-group'),
	dataTestId: () => generateDataTestId('input-group'),
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/input-group.manifest.css';
</style>
