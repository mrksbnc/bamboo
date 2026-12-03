<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="field-separator"
		:role="label || $slots['default'] ? undefined : 'separator'"
		:class="FIELD_MANIFEST.styles.separator"
	>
		<span v-if="label || $slots['default']" :class="FIELD_MANIFEST.styles.separatorLabel">
			<slot>{{ label }}</slot>
		</span>
	</div>
</template>

<script setup lang="ts">
import {
	FIELD_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoFieldSeparatorProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoFieldSeparatorProps>(), {
	id: () => generateComponentId('field-separator'),
	dataTestId: () => generateDataTestId('field-separator'),
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/field.manifest.css';
</style>
