<template>
	<fieldset
		:id="id"
		:data-testid="dataTestId"
		data-slot="field-set"
		:disabled="disabled"
		:aria-label="ariaLabel"
		:aria-describedby="description ? descriptionId : undefined"
		:class="FIELD_MANIFEST.styles.set"
	>
		<legend v-if="legend" :class="legendClasses">{{ legend }}</legend>
		<p v-if="description" :id="descriptionId" :class="FIELD_MANIFEST.styles.setDescription">
			{{ description }}
		</p>
		<slot />
	</fieldset>
</template>

<script setup lang="ts">
import {
	FIELD_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoFieldSetProps,
} from '@workspace/bamboo-core';
import { computed } from 'vue';

const props = withDefaults(defineProps<BoFieldSetProps>(), {
	id: () => generateComponentId('field-set'),
	dataTestId: () => generateDataTestId('field-set'),
	legendVariant: () => FIELD_MANIFEST.defaults.legendVariant,
	disabled: () => FIELD_MANIFEST.defaults.disabled,
});

defineSlots<{ default?: () => unknown }>();

const descriptionId = computed<string>(() => `${props.id}-description`);

const legendClasses = computed<string>(() => {
	return mergeTwClasses(
		FIELD_MANIFEST.styles.legend,
		FIELD_MANIFEST.styles.legendVariant[props.legendVariant],
	);
});
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/field.manifest.css';
</style>
