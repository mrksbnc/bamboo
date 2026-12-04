<template>
	<div
		v-if="isActive || forceMount"
		:id="contentId"
		:data-testid="dataTestId"
		role="tabpanel"
		:data-state="isActive ? 'active' : 'inactive'"
		:aria-labelledby="triggerId"
		:aria-hidden="isActive ? 'false' : 'true'"
		:hidden="!isActive"
		tabindex="0"
		:class="TABS_MANIFEST.styles.content"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import { TABS_MANIFEST, generateDataTestId, type BoTabsContentProps } from '@workspace/bamboo-core';
import { computed, inject } from 'vue';
import {
	tabsActiveValueKey,
	tabsIdKey,
	tabsItemsKey,
	tabsValueKey,
} from '#/components/bo-tabs/keys.js';

const props = withDefaults(defineProps<BoTabsContentProps>(), {
	dataTestId: () => generateDataTestId('tabs-content'),
	forceMount: false,
});

const activeValue = inject(tabsActiveValueKey);
const items = inject(tabsItemsKey);
const groupId = inject(tabsIdKey, undefined);

const isActive = computed(() => {
	return activeValue?.value === props.value;
});
const contentId = computed(() => {
	return props.id ?? `${groupId?.value ?? 'tabs'}-content-${tabsValueKey(props.value)}`;
});
const triggerId = computed(() => {
	return (
		items?.value.find((item) => item.value === props.value)?.id ??
		`${groupId?.value ?? 'tabs'}-trigger-${tabsValueKey(props.value)}`
	);
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/tabs.manifest.css';
</style>
