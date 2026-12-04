<template>
	<div
		v-if="!context?.isFiltering.value"
		:id="id"
		:data-testid="dataTestId"
		data-slot="command-separator"
		aria-hidden="true"
		:class="COMMAND_MANIFEST.styles.separator"
	/>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandSeparatorProps,
} from '@workspace/bamboo-core';
import { inject } from 'vue';
import { commandContextKey } from '#/components/bo-command/keys.js';

withDefaults(defineProps<BoCommandSeparatorProps>(), {
	id: () => generateComponentId('command-separator'),
	dataTestId: () => generateDataTestId('command-separator'),
});

const context = inject(commandContextKey, undefined);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
