<template>
	<div :class="[DROPDOWN_MANIFEST.styles.label, inset && DROPDOWN_MANIFEST.styles.labelInset]">
		<slot />
	</div>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST } from '@workspace/bamboo-core';
import type { BoDropdownLabelProps } from '@workspace/bamboo-core';
defineProps<BoDropdownLabelProps>();
</script>
<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
