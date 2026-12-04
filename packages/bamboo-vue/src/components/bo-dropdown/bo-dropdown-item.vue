<template>
	<button
		type="button"
		role="menuitem"
		tabindex="-1"
		:disabled="disabled"
		:class="[
			DROPDOWN_MANIFEST.styles.item,
			destructive && DROPDOWN_MANIFEST.styles.itemDestructive,
			inset && DROPDOWN_MANIFEST.styles.itemInset,
		]"
		@click="select"
	>
		<slot />
		<span v-if="shortcut" :class="DROPDOWN_MANIFEST.styles.itemShortcut">{{ shortcut }}</span>
	</button>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST } from '@workspace/bamboo-core';
import type { BoDropdownItemProps } from '@workspace/bamboo-core';
import { computed, inject } from 'vue';
import { dropdownContextKey } from '#/components/bo-dropdown/keys.js';
const props = withDefaults(defineProps<BoDropdownItemProps>(), {
	destructive: false,
});
const disabled = computed(() => props.disabled);
const destructive = computed(() => props.destructive);
const emit = defineEmits<{
	(event: 'select', payload: MouseEvent): void;
}>();
const context = inject(dropdownContextKey);
function select(event: MouseEvent): void {
	emit('select', event);
	context?.close();
}
</script>
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
