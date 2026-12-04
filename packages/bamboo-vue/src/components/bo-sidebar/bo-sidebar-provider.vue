<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="sidebar-provider"
		:data-state="collapsed ? 'collapsed' : 'expanded'"
		:data-mobile="context.isMobile.value ? 'true' : undefined"
		:class="SIDEBAR_MANIFEST.styles.provider"
	>
		<slot
			:collapsed="collapsed"
			:toggle="context.toggle"
			:is-mobile="context.isMobile.value"
			:open-mobile="context.openMobile.value"
		/>
	</div>
</template>

<script setup lang="ts">
import type { BoSidebarProviderProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { onMounted, onUnmounted, provide, ref, watch } from 'vue';
import { createSidebarContext, sidebarContextKey } from '#/components/bo-sidebar/keys.js';

const props = withDefaults(defineProps<BoSidebarProviderProps>(), {
	id: () => generateComponentId('sidebar-provider'),
	dataTestId: () => generateDataTestId('sidebar-provider'),
	mobileBreakpoint: 768,
});
const collapsed = defineModel<boolean>('collapsed', { default: false });
const isSmallScreen = ref(false);
const context = createSidebarContext(collapsed, isSmallScreen);
provide(sidebarContextKey, context);

let mediaQuery: MediaQueryList | undefined;

function readScreen(): void {
	isSmallScreen.value = mediaQuery?.matches ?? false;
}

function watchScreen(): void {
	mediaQuery?.removeEventListener('change', readScreen);
	mediaQuery =
		props.mobileBreakpoint > 0 && typeof window.matchMedia === 'function'
			? window.matchMedia(`(max-width: ${props.mobileBreakpoint - 0.02}px)`)
			: undefined;
	mediaQuery?.addEventListener('change', readScreen);
	readScreen();
}

function onKeydown(event: KeyboardEvent): void {
	const isShortcut =
		(event.metaKey || event.ctrlKey) &&
		!event.altKey &&
		!event.shiftKey &&
		!!props.shortcut &&
		event.key.toLowerCase() === props.shortcut.toLowerCase();
	// Text editors use combinations such as Control+B themselves.
	const isEditing = event.target instanceof HTMLElement && event.target.isContentEditable;
	if (!isShortcut || isEditing || event.repeat || event.defaultPrevented) {
		return;
	}
	event.preventDefault();
	context.toggle();
}

// A sheet that stays open behind the desktop layout would appear again on the next small screen.
watch(context.isMobile, () => context.setOpenMobile(false));
watch(() => props.mobileBreakpoint, watchScreen);

onMounted(() => {
	watchScreen();
	window.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
	mediaQuery?.removeEventListener('change', readScreen);
	window.removeEventListener('keydown', onKeydown);
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/sidebar.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
