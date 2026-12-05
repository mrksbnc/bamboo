<template>
	<button
		:id="triggerId"
		:data-testid="dataTestId"
		type="button"
		role="tab"
		:data-state="isActive ? 'active' : 'inactive'"
		:aria-selected="isActive ? 'true' : 'false'"
		:aria-controls="contentId"
		:aria-label="ariaLabel"
		:tabindex="isActive ? 0 : -1"
		:disabled="isDisabled"
		:class="triggerClasses"
		@click="onClick"
		@keydown="onKeydown"
	>
		<slot />
	</button>
</template>

<script setup lang="ts">
import {
	TABS_MANIFEST,
	generateDataTestId,
	mergeTwClasses,
	type BoTabsTriggerProps,
} from '@workspace/bamboo-core';
import type { BoTabsValue } from '@workspace/bamboo-core';
import { computed, inject, onMounted, onUnmounted, watch } from 'vue';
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
	tabsValueKey,
} from '#/components/bo-tabs/keys.js';
import { getArrowKeys } from '#/composables/internal/direction.js';

const props = withDefaults(defineProps<BoTabsTriggerProps>(), {
	dataTestId: () => generateDataTestId('tabs-trigger'),
});

const activeValue = inject(tabsActiveValueKey);
const select = inject(tabsSelectKey);
const items = inject(tabsItemsKey);
const register = inject(tabsRegisterKey);
const unregister = inject(tabsUnregisterKey);
const orientation = inject(tabsOrientationKey);
const activationMode = inject(tabsActivationModeKey);
const groupDisabled = inject(tabsDisabledKey);
const groupId = inject(tabsIdKey, undefined);

const triggerId = computed(() => {
	return props.id ?? `${groupId?.value ?? 'tabs'}-trigger-${tabsValueKey(props.value)}`;
});
const contentId = computed(() => {
	return `${groupId?.value ?? 'tabs'}-content-${tabsValueKey(props.value)}`;
});
const isActive = computed(() => {
	return activeValue?.value === props.value;
});
const isDisabled = computed(() => {
	return !!props.disabled || !!groupDisabled?.value;
});
const triggerClasses = computed(() => {
	return mergeTwClasses(
		TABS_MANIFEST.styles.trigger,
		isActive.value ? TABS_MANIFEST.styles.triggerActive : '',
	);
});

function onClick(): void {
	if (!isDisabled.value) {
		select?.(props.value);
	}
}

function focusItem(item: { value: BoTabsValue; id: string }): void {
	const element = document.getElementById(item.id);
	element?.focus();
	if (activationMode?.value === 'automatic') {
		select?.(item.value);
	}
}

function onKeydown(event: KeyboardEvent): void {
	const key = event.key;
	const { previous: previousKey, next: nextKey } = getArrowKeys(
		event.currentTarget as Element,
		orientation?.value === 'vertical' ? 'vertical' : 'horizontal',
	);

	if (key === 'Enter' || key === ' ') {
		event.preventDefault();
		if (!isDisabled.value) {
			select?.(props.value);
		}
		return;
	}

	if (!items || ![previousKey, nextKey, 'Home', 'End'].includes(key)) {
		return;
	}
	event.preventDefault();
	const enabledItems = items.value.filter((item) => !item.disabled);
	const currentIndex = enabledItems.findIndex((item) => item.value === props.value);
	if (currentIndex < 0 || enabledItems.length === 0) {
		return;
	}

	let nextIndex = currentIndex;
	if (key === 'Home') {
		nextIndex = 0;
	} else if (key === 'End') {
		nextIndex = enabledItems.length - 1;
	} else if (key === nextKey) {
		nextIndex = (currentIndex + 1) % enabledItems.length;
	} else {
		nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
	}

	const nextItem = enabledItems[nextIndex];
	if (nextItem) {
		focusItem(nextItem);
	}
}

function registerTrigger(): void {
	register?.({ value: props.value, id: triggerId.value, disabled: isDisabled.value });
}

onMounted(registerTrigger);

watch([() => props.value, triggerId, isDisabled], (_current, [previousValue]) => {
	if (previousValue !== props.value) {
		unregister?.(previousValue);
	}
	registerTrigger();
});

onUnmounted(() => unregister?.(props.value));
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/tabs.manifest.css';
</style>
