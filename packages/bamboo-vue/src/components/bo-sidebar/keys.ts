import type { BoSidebarSide } from '@workspace/bamboo-core';
import { computed, inject, ref, type ComputedRef, type InjectionKey, type Ref } from 'vue';

export interface SidebarContext {
	/** If `true`, the sidebar next to the page is collapsed. */
	collapsed: Ref<boolean>;
	/** If `true`, the sidebar is a sheet over the page because the screen is small. */
	isMobile: ComputedRef<boolean>;
	/** If `true`, the sheet is open. */
	openMobile: Ref<boolean>;
	/** If `true`, people see the sidebar: it isn't collapsed, or its sheet is open. */
	expanded: ComputedRef<boolean>;
	/** Id of the sidebar element, for `aria-controls`. */
	sidebarId: Ref<string | undefined>;
	/** Collapses or expands the sidebar. On a small screen, opens or closes the sheet. */
	toggle: () => void;
	setCollapsed: (value: boolean) => void;
	setOpenMobile: (value: boolean) => void;
}

/** The state that a sidebar shares with the menu items inside it. */
export interface SidebarPanelContext {
	side: ComputedRef<BoSidebarSide>;
	/** If `true`, the sidebar is collapsed to its icons. */
	iconOnly: ComputedRef<boolean>;
}

/** What the provider and its sidebar agree on. Not part of the public API. */
export interface SidebarInternals {
	/** If `true`, the sidebar can be shown as a sheet. */
	hasSheet: Ref<boolean>;
}

export const sidebarContextKey = Symbol('sidebar-context') as InjectionKey<
	SidebarContext & SidebarInternals
>;
export const sidebarPanelKey = Symbol('sidebar-panel') as InjectionKey<SidebarPanelContext>;

export function createSidebarContext(
	collapsed: Ref<boolean>,
	isSmallScreen: Ref<boolean> = ref(false),
): SidebarContext & SidebarInternals {
	const hasSheet = ref(false);
	const openMobile = ref(false);
	const isMobile = computed(() => hasSheet.value && isSmallScreen.value);
	const expanded = computed(() => (isMobile.value ? openMobile.value : !collapsed.value));

	function setCollapsed(value: boolean): void {
		collapsed.value = value;
	}

	function setOpenMobile(value: boolean): void {
		openMobile.value = value;
	}

	function toggle(): void {
		if (isMobile.value) {
			setOpenMobile(!openMobile.value);
		} else {
			setCollapsed(!collapsed.value);
		}
	}

	return {
		collapsed,
		isMobile,
		openMobile,
		expanded,
		sidebarId: ref(),
		hasSheet,
		toggle,
		setCollapsed,
		setOpenMobile,
	};
}

/**
 * Returns the state of the nearest `BoSidebarProvider` or `BoSidebar`. Outside of both, the state
 * belongs to the calling component alone and changes no sidebar.
 */
export function useSidebar(): SidebarContext {
	return inject(sidebarContextKey, () => createSidebarContext(ref(false)), true);
}
