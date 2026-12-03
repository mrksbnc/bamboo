import { inject, ref, type InjectionKey, type Ref } from 'vue';

export interface SidebarContext {
	collapsed: Ref<boolean>;
	/** Id of the sidebar element, for `aria-controls`. */
	sidebarId: Ref<string | undefined>;
	toggle: () => void;
	setCollapsed: (value: boolean) => void;
}

export const sidebarContextKey = Symbol('sidebar-context') as InjectionKey<SidebarContext>;

export function createSidebarContext(collapsed: Ref<boolean>): SidebarContext {
	function setCollapsed(value: boolean): void {
		collapsed.value = value;
	}

	function toggle(): void {
		setCollapsed(!collapsed.value);
	}

	return { collapsed, sidebarId: ref(), toggle, setCollapsed };
}

/**
 * Returns the state of the nearest `BoSidebarProvider` or `BoSidebar`. Outside of both, the state
 * belongs to the calling component alone and changes no sidebar.
 */
export function useSidebar(): SidebarContext {
	return inject(sidebarContextKey, () => createSidebarContext(ref(false)), true);
}
