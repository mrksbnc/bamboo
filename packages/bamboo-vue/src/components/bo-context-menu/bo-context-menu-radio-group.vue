<template>
	<div role="group" :aria-label="ariaLabel"><slot /></div>
</template>

<script setup lang="ts">
import type { BoContextMenuRadioGroupProps } from '@workspace/bamboo-core';
import { provide } from 'vue';
import { contextMenuRadioValueKey } from '#/components/bo-context-menu/keys.js';

defineProps<BoContextMenuRadioGroupProps>();
const value = defineModel<string | number>('value');
provide(contextMenuRadioValueKey, value);
</script>
