<template>
	<div :class="COMMAND_MANIFEST.styles.inputWrapper" data-slot="command-input-wrapper">
		<bo-icon icon="search" :class="COMMAND_MANIFEST.styles.inputIcon" aria-hidden="true" />
		<input
			v-bind="$attrs"
			:id="id"
			ref="inputRef"
			v-model="context.search.value"
			:data-testid="dataTestId"
			data-slot="command-input"
			type="text"
			role="combobox"
			autocomplete="off"
			autocorrect="off"
			spellcheck="false"
			aria-autocomplete="list"
			aria-expanded="true"
			:aria-controls="context.listId.value"
			:aria-activedescendant="context.highlightedId.value"
			:aria-label="context.ariaLabel.value"
			:placeholder="placeholder"
			:disabled="disabled"
			:class="COMMAND_MANIFEST.styles.input"
		/>
	</div>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandInputProps,
} from '@workspace/bamboo-core';
import { inject, onMounted, useTemplateRef } from 'vue';
import { commandContextKey } from '#/components/bo-command/keys.js';
import { BoIcon } from '#/components/bo-icon/index.js';

const props = withDefaults(defineProps<BoCommandInputProps>(), {
	id: () => generateComponentId('command-input'),
	dataTestId: () => generateDataTestId('command-input'),
});
defineOptions({ inheritAttrs: false });

const injected = inject(commandContextKey);
if (!injected) {
	throw new Error('BoCommandInput must be used inside BoCommand');
}
const context = injected;
const inputRef = useTemplateRef<HTMLInputElement>('inputRef');

onMounted(() => {
	if (props.autofocus) {
		inputRef.value?.focus({ preventScroll: true });
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
