<template>
	<Teleport v-if="isVisible" to="body">
		<div
			ref="contentRef"
			aria-hidden="true"
			data-slot="sidebar-tooltip"
			:class="[
				TOOLTIP_MANIFEST.styles.base,
				TOOLTIP_MANIFEST.styles.placement[placement],
				'pointer-events-none',
			]"
			:style="floatingStyle"
		>
			{{ text }}
			<div
				:class="[TOOLTIP_MANIFEST.styles.arrow, TOOLTIP_MANIFEST.styles.arrowPlacement[placement]]"
			/>
		</div>
	</Teleport>
</template>

<script setup lang="ts">
import { TOOLTIP_MANIFEST } from '@workspace/bamboo-core';
import { computed, inject, onUnmounted, ref, useTemplateRef, watch } from 'vue';
import { sidebarPanelKey } from '#/components/bo-sidebar/keys.js';
import { isRtl } from '#/composables/internal/direction.js';
import { useDismiss } from '#/composables/internal/use-dismiss.js';
import { useFloating } from '#/composables/internal/use-floating.js';

/**
 * Shows the name of a menu item next to a sidebar that is collapsed to its icons. The tooltip is
 * hidden from assistive technology, because the item has the same accessible name.
 */
const props = defineProps<{ target: HTMLElement | null; text?: string }>();

const panel = inject(sidebarPanelKey, undefined);
const contentRef = useTemplateRef<HTMLElement>('contentRef');
const isActive = ref(false);
const rightToLeft = ref(false);
const isVisible = computed(() => isActive.value && !!panel?.iconOnly.value && !!props.text);
const placement = computed(() =>
	(panel?.side.value === 'right') === rightToLeft.value ? 'right' : 'left',
);

const { floatingStyle } = useFloating({
	open: isVisible,
	trigger: () => props.target,
	content: contentRef,
	placement,
	offset: TOOLTIP_MANIFEST.defaults.offset,
});

function show(event: Event): void {
	// A press focuses the item too, and the pointer already shows the tooltip then.
	if (event.type === 'focus' && !props.target?.matches(':focus-visible')) {
		return;
	}
	rightToLeft.value = isRtl(props.target);
	isActive.value = true;
}

function hide(): void {
	isActive.value = false;
}

const showEvents = ['mouseenter', 'focus'];
const hideEvents = ['mouseleave', 'blur', 'click'];

function removeListeners(element: HTMLElement | null): void {
	showEvents.forEach((name) => element?.removeEventListener(name, show));
	hideEvents.forEach((name) => element?.removeEventListener(name, hide));
}

watch(
	() => props.target,
	(element, previous) => {
		removeListeners(previous ?? null);
		showEvents.forEach((name) => element?.addEventListener(name, show));
		hideEvents.forEach((name) => element?.addEventListener(name, hide));
	},
	{ immediate: true },
);
onUnmounted(() => removeListeners(props.target));
useDismiss({ open: isVisible, consumeEscape: false, onDismiss: hide });
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/tooltip.manifest.css';
</style>
