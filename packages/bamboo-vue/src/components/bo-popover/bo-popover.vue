<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:data-state="open ? 'open' : 'closed'"
		:class="POPOVER_MANIFEST.styles.base"
	>
		<slot name="trigger" />
		<slot />
	</div>
</template>

<script setup lang="ts">
import type { BoPopoverProps } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId, POPOVER_MANIFEST } from '@workspace/bamboo-core';
import { computed, provide, ref, useId } from 'vue';
import { popoverContextKey } from '#/components/bo-popover/keys.js';
import { useDismiss } from '#/composables/internal/use-dismiss.js';

const props = withDefaults(defineProps<BoPopoverProps>(), {
	placement: () => POPOVER_MANIFEST.defaults.placement,
	offset: () => POPOVER_MANIFEST.defaults.offset,
	closeOnOutside: () => POPOVER_MANIFEST.defaults.closeOnOutside,
	closeOnEscape: () => POPOVER_MANIFEST.defaults.closeOnEscape,
	role: () => POPOVER_MANIFEST.defaults.role,
	id: () => generateComponentId('popover'),
	dataTestId: () => generateDataTestId('popover'),
});

const open = defineModel<boolean>('open', { default: false });
const triggerRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const contentId = ref(generateComponentId('popover-content'));
const triggerId = ref(`${useId()}-trigger`);
const placement = computed(() => {
	return props.placement || POPOVER_MANIFEST.defaults.placement;
});
const offset = computed(() => {
	return props.offset ?? POPOVER_MANIFEST.defaults.offset;
});

function close(): void {
	open.value = false;
}

provide(popoverContextKey, {
	open,
	placement,
	offset,
	closeOnEscape: computed(() => props.closeOnEscape),
	triggerId,
	contentId,
	triggerRef,
	contentRef,
	close,
});
useDismiss({
	open,
	inside: () => [triggerRef.value, contentRef.value],
	closeOnOutside: () => props.closeOnOutside,
	closeOnEscape: () => props.closeOnEscape,
	onDismiss: close,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/popover.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
