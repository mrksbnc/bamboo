<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:data-orientation="orientation"
		:data-disabled="disabled ? 'true' : undefined"
		:class="TABS_MANIFEST.styles.base"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	TABS_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoTabsProps,
	type BoTabsValue,
} from '@workspace/bamboo-core';
import { computed, provide, ref } from 'vue';
import {
	tabsActivationModeKey,
	tabsActiveValueKey,
	tabsDisabledKey,
	tabsIdKey,
	tabsItemsKey,
	tabsOrientationKey,
	tabsRegisterKey,
	tabsSelectKey,
	tabsUnregisterKey,
	type TabsItem,
} from '#/components/bo-tabs/keys.js';

const props = withDefaults(defineProps<BoTabsProps>(), {
	id: () => generateComponentId('tabs'),
	dataTestId: () => generateDataTestId('tabs'),
	orientation: () => TABS_MANIFEST.defaults.orientation,
	activationMode: () => TABS_MANIFEST.defaults.activationMode,
});

const model = defineModel<BoTabsValue>();
const selected = ref<BoTabsValue | undefined>(props.defaultValue);
const items = ref<TabsItem[]>([]);
const activeValue = computed(() => {
	return model.value ?? selected.value;
});
const orientation = computed(() => {
	return props.orientation || TABS_MANIFEST.defaults.orientation;
});
const activationMode = computed(() => {
	return props.activationMode || TABS_MANIFEST.defaults.activationMode;
});

function select(value: BoTabsValue): void {
	if (props.disabled || items.value.find((item) => item.value === value)?.disabled) {
		return;
	}
	selected.value = value;
	model.value = value;
}

function register(item: TabsItem): void {
	const index = items.value.findIndex((current) => current.value === item.value);
	items.value =
		index === -1 ? [...items.value, item] : items.value.map((c, i) => (i === index ? item : c));

	if (activeValue.value === undefined && !item.disabled) {
		select(item.value);
	}
}

function unregister(value: BoTabsValue): void {
	items.value = items.value.filter((item) => item.value !== value);
}

provide(
	tabsIdKey,
	computed(() => {
		return props.id;
	}),
);
provide(tabsActiveValueKey, activeValue);
provide(tabsSelectKey, select);
provide(tabsItemsKey, items);
provide(tabsRegisterKey, register);
provide(tabsUnregisterKey, unregister);
provide(tabsOrientationKey, orientation);
provide(tabsActivationModeKey, activationMode);
provide(
	tabsDisabledKey,
	computed(() => {
		return props.disabled;
	}),
);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/tabs.manifest.css';
</style>
