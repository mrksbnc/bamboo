<template>
	<!-- A hidden group stays in the document, so that its items keep taking part in the search. -->
	<div
		v-show="visible"
		:id="id"
		:data-testid="dataTestId"
		data-slot="command-group"
		role="group"
		:aria-labelledby="heading ? headingId : undefined"
		:class="COMMAND_MANIFEST.styles.group"
	>
		<div v-if="heading" :id="headingId" :class="COMMAND_MANIFEST.styles.groupHeading">
			{{ heading }}
		</div>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandGroupProps,
} from '@workspace/bamboo-core';
import { computed, inject, provide } from 'vue';
import { commandContextKey, commandGroupKey } from '#/components/bo-command/keys.js';

const props = withDefaults(defineProps<BoCommandGroupProps>(), {
	id: () => generateComponentId('command-group'),
	dataTestId: () => generateDataTestId('command-group'),
});

defineSlots<{ default?: () => unknown }>();

const context = inject(commandContextKey, undefined);
const headingId = computed(() => `${props.id}-heading`);
const visible = computed(() => {
	return !context?.isFiltering.value || context.isGroupVisible(props.id);
});

provide(
	commandGroupKey,
	computed(() => props.id),
);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
