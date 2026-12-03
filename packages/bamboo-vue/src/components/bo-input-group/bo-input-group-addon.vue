<template>
	<div
		:id="id"
		ref="addon"
		:data-testid="dataTestId"
		data-slot="input-group-addon"
		:data-align="align"
		:class="addonClasses"
		@click="focusControl"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	INPUT_GROUP_MANIFEST,
	mergeTwClasses,
	type BoInputGroupAddonProps,
} from '@workspace/bamboo-core';
import { computed, useTemplateRef } from 'vue';

const props = withDefaults(defineProps<BoInputGroupAddonProps>(), {
	id: () => generateComponentId('input-group-addon'),
	dataTestId: () => generateDataTestId('input-group-addon'),
	align: () => INPUT_GROUP_MANIFEST.defaults.align,
});

defineSlots<{ default?: () => unknown }>();

const addonRef = useTemplateRef<HTMLElement>('addon');

const addonClasses = computed<string>(() => {
	return mergeTwClasses(
		INPUT_GROUP_MANIFEST.styles.addon,
		INPUT_GROUP_MANIFEST.styles.align[props.align],
	);
});

/** Focuses the control, unless the click is on an interactive element of the addon. */
function focusControl(event: MouseEvent): void {
	const interactive = 'a[href], button, input, select, textarea, label, [tabindex]';
	if (event.target instanceof Element && event.target.closest(interactive)) {
		return;
	}
	addonRef.value?.parentElement
		?.querySelector<HTMLElement>('.bo-input__field, .bo-textarea__field')
		?.focus();
}
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/input-group.manifest.css';
</style>
