<template>
	<div
		v-if="mounted && context?.visibleCount.value === 0"
		:id="id"
		:data-testid="dataTestId"
		data-slot="command-empty"
		role="presentation"
		:class="COMMAND_MANIFEST.styles.empty"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandEmptyProps,
} from '@workspace/bamboo-core';
import { inject, onMounted, ref } from 'vue';
import { commandContextKey } from '#/components/bo-command/keys.js';

withDefaults(defineProps<BoCommandEmptyProps>(), {
	id: () => generateComponentId('command-empty'),
	dataTestId: () => generateDataTestId('command-empty'),
});

defineSlots<{ default?: () => unknown }>();

const context = inject(commandContextKey, undefined);
// The items register while they render, so the list is always empty before the first render ends.
const mounted = ref(false);

onMounted(() => {
	mounted.value = true;
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
