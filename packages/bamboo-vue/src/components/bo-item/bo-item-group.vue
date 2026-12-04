<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="item-group"
		role="list"
		:aria-label="ariaLabel"
		:class="ITEM_MANIFEST.styles.group"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	ITEM_MANIFEST,
	type BoItemGroupProps,
} from '@workspace/bamboo-core';
import { provide } from 'vue';
import { itemGroupKey } from '#/components/bo-item/keys.js';

withDefaults(defineProps<BoItemGroupProps>(), {
	id: () => generateComponentId('item-group'),
	dataTestId: () => generateDataTestId('item-group'),
});

defineSlots<{ default?: () => unknown }>();

provide(itemGroupKey, true);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/item.manifest.css';
</style>
