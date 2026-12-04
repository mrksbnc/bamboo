<template>
	<button
		type="button"
		role="menuitemcheckbox"
		tabindex="-1"
		:disabled="disabled"
		:aria-checked="checked ? 'true' : 'false'"
		:class="[
			DROPDOWN_MANIFEST.styles.item,
			destructive && DROPDOWN_MANIFEST.styles.itemDestructive,
		]"
		@click="select"
	>
		<span :class="DROPDOWN_MANIFEST.styles.itemIndicator" aria-hidden="true">
			<bo-icon v-if="checked" icon="check" size="sm" />
		</span>
		<slot />
		<span v-if="shortcut" :class="DROPDOWN_MANIFEST.styles.itemShortcut">{{ shortcut }}</span>
	</button>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST } from '@workspace/bamboo-core';
import type { BoDropdownCheckboxItemProps } from '@workspace/bamboo-core';
import { inject } from 'vue';
import { dropdownContextKey } from '#/components/bo-dropdown/keys.js';
import { BoIcon } from '#/components/bo-icon/index.js';

defineProps<BoDropdownCheckboxItemProps>();
const checked = defineModel<boolean>('checked', { default: false });
const context = inject(dropdownContextKey, null);

function select(): void {
	checked.value = !checked.value;
	context?.close();
}
</script>
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
