<template>
	<button
		type="button"
		role="menuitemradio"
		tabindex="-1"
		:disabled="disabled"
		:aria-checked="isSelected ? 'true' : 'false'"
		:class="[
			DROPDOWN_MANIFEST.styles.item,
			destructive && DROPDOWN_MANIFEST.styles.itemDestructive,
		]"
		@click="select"
	>
		<span :class="DROPDOWN_MANIFEST.styles.itemIndicator" aria-hidden="true">
			<span v-if="isSelected" :class="DROPDOWN_MANIFEST.styles.itemRadio" />
		</span>
		<slot />
		<span v-if="shortcut" :class="DROPDOWN_MANIFEST.styles.itemShortcut">{{ shortcut }}</span>
	</button>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST } from '@workspace/bamboo-core';
import type { BoDropdownRadioItemProps } from '@workspace/bamboo-core';
import { computed, inject } from 'vue';
import { dropdownContextKey, dropdownRadioValueKey } from '#/components/bo-dropdown/keys.js';

const props = defineProps<BoDropdownRadioItemProps>();
const context = inject(dropdownContextKey, null);
const selected = inject(dropdownRadioValueKey);
if (!selected) {
	throw new Error('BoDropdownRadioItem must be used inside BoDropdownRadioGroup');
}
const groupValue = selected;
const isSelected = computed(() => groupValue.value === props.value);

function select(): void {
	groupValue.value = props.value;
	context?.close();
}
</script>
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
