<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="field-group"
		:class="FIELD_MANIFEST.styles.group"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	FIELD_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoFieldGroupProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoFieldGroupProps>(), {
	id: () => generateComponentId('field-group'),
	dataTestId: () => generateDataTestId('field-group'),
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/field.manifest.css';
</style>
