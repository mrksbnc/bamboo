<template>
	<Teleport v-if="isMobile" to="body">
		<Transition name="bo-sidebar-sheet">
			<div v-if="openMobile" :class="SIDEBAR_MANIFEST.styles.sheet.wrapper">
				<div
					:class="SIDEBAR_MANIFEST.styles.sheet.backdrop"
					aria-hidden="true"
					@click="setOpenMobile(false)"
				/>
				<div
					v-bind="$attrs"
					:id="id"
					ref="sheetRef"
					:data-testid="dataTestId"
					role="dialog"
					aria-modal="true"
					:aria-label="ariaLabel"
					:data-side="side"
					data-mobile="true"
					data-state="expanded"
					data-slot="sidebar"
					tabindex="-1"
					:class="SIDEBAR_MANIFEST.styles.sheet.panel"
					:style="{ width: mobileWidth }"
					@click="onSheetClick"
				>
					<slot />
				</div>
			</div>
		</Transition>
	</Teleport>
	<aside
		v-else
		v-bind="$attrs"
		:id="id"
		:data-testid="dataTestId"
		:data-side="side"
		:data-collapsible="collapsible ? 'true' : 'false'"
		data-slot="sidebar"
		:data-state="isCollapsed ? 'collapsed' : 'expanded'"
		:aria-label="ariaLabel"
		:class="classValues"
		:style="styleValues"
	>
		<slot />
	</aside>
</template>

<script setup lang="ts">
import type { BoSidebarProps } from '@workspace/bamboo-core';
import { SIDEBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import {
	computed,
	inject,
	onUnmounted,
	provide,
	useTemplateRef,
	watchEffect,
	type StyleValue,
} from 'vue';
import {
	createSidebarContext,
	sidebarContextKey,
	sidebarPanelKey,
} from '#/components/bo-sidebar/keys.js';
import { useOverlay } from '#/composables/internal/use-overlay.js';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<BoSidebarProps>(), {
	id: () => generateComponentId('sidebar'),
	dataTestId: () => generateDataTestId('sidebar'),
	side: () => SIDEBAR_MANIFEST.defaults.side,
	width: '16rem',
	collapsible: () => SIDEBAR_MANIFEST.defaults.collapsible,
	collapseMode: () => SIDEBAR_MANIFEST.defaults.collapseMode,
	iconWidth: () => SIDEBAR_MANIFEST.defaults.iconWidth,
	mobileWidth: () => SIDEBAR_MANIFEST.defaults.mobileWidth,
	ariaLabel: 'Sidebar',
});
const model = defineModel<boolean>('collapsed', { default: false });
const provided = inject(sidebarContextKey, undefined);
const context = provided ?? createSidebarContext(model);
provide(sidebarContextKey, context);
const { collapsed, hasSheet, isMobile, openMobile, setOpenMobile, sidebarId } = context;
const sheetRef = useTemplateRef<HTMLElement>('sheetRef');
const isCollapsed = computed(() => props.collapsible && collapsed.value);

const isIconMode = computed(() => props.collapseMode === 'icon' && props.side !== 'top');
const iconOnly = computed(() => isCollapsed.value && isIconMode.value && !isMobile.value);
provide(sidebarPanelKey, { side: computed(() => props.side), iconOnly });

watchEffect(() => {
	sidebarId.value = props.id;
	hasSheet.value = props.collapsible && props.side !== 'top';
});

useOverlay({
	open: () => isMobile.value && openMobile.value,
	panel: sheetRef,
	onEscape: () => setOpenMobile(false),
});

/** Closes the sheet after someone follows a link, so that the page is visible. */
function onSheetClick(event: MouseEvent): void {
	if (event.target instanceof Element && event.target.closest('a[href]')) {
		setOpenMobile(false);
	}
}

onUnmounted(() => {
	if (sidebarId.value === props.id) {
		sidebarId.value = undefined;
		hasSheet.value = false;
	}
});

const classValues = computed(() => [
	SIDEBAR_MANIFEST.styles.base,
	SIDEBAR_MANIFEST.styles.side[props.side],
	props.collapsible && isIconMode.value ? SIDEBAR_MANIFEST.styles.collapseModeIcon : '',
	iconOnly.value ? SIDEBAR_MANIFEST.styles.icon : '',
	isCollapsed.value && !isIconMode.value ? SIDEBAR_MANIFEST.styles.collapsed : '',
]);
const styleValues = computed<StyleValue>(() => {
	if (iconOnly.value) {
		return { width: props.iconWidth };
	}
	return props.side === 'top' || isCollapsed.value ? {} : { width: props.width };
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/sidebar.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
