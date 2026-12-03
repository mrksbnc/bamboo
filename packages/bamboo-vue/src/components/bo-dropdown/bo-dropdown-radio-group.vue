<template>
	<div role="group" :aria-label="ariaLabel"><slot /></div>
</template>
<script setup lang="ts">
import type { BoDropdownRadioGroupProps } from '@workspace/bamboo-core';
import { provide } from 'vue';
import { dropdownRadioValueKey } from './keys';

defineProps<BoDropdownRadioGroupProps>();
const value = defineModel<string | number>('value');
provide(dropdownRadioValueKey, value);
</script>
