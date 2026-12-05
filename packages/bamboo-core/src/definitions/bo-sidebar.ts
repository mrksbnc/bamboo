import { HTMLAttributes } from 'vue';
import { Icon } from '#/definitions/bo-icon.js';
import { ComponentManifest } from '#/manifests/types.js';

export type BoSidebarSide = 'left' | 'right' | 'top';

/** What stays of a collapsed sidebar: nothing, or a strip with the icons of the menu. */
export type BoSidebarCollapseMode = 'hidden' | 'icon';

export interface BoSidebarProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	side?: BoSidebarSide;
	width?: string;
	collapsible?: boolean;
	/**
	 * What stays of the sidebar when it's collapsed. `icon` applies to a `left` or `right` sidebar.
	 * @default 'hidden'
	 */
	collapseMode?: BoSidebarCollapseMode;
	/**
	 * Width of the sidebar when it's collapsed to its icons.
	 * @default '3rem'
	 */
	iconWidth?: string;
	/**
	 * Width of the sheet that replaces the sidebar on a small screen.
	 * @default '18rem'
	 */
	mobileWidth?: string;
	ariaLabel?: HTMLAttributes['aria-label'];
}

type BoSidebarManifestDefaults = Readonly<
	Pick<BoSidebarProps, 'side' | 'collapsible' | 'collapseMode' | 'iconWidth' | 'mobileWidth'>
>;

export interface BoSidebarProviderProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	/**
	 * Viewport width in pixels below which a collapsible sidebar opens as a sheet over the page. Set
	 * it to `0` to keep the sidebar next to the page on every screen.
	 * @default 768
	 */
	mobileBreakpoint?: number;
	/**
	 * Key that toggles the sidebar together with Control or Command, for example `b`. Without it,
	 * the provider listens to no key.
	 */
	shortcut?: string;
}

export interface BoSidebarGroupProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	label?: string;
	collapsible?: boolean;
	/** Accessible name of the collapse button. Defaults to `label`, then to "Toggle group". */
	toggleLabel?: string;
}

export interface BoSidebarTriggerProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	/** Accessible name of the button. */
	label?: string;
}

export interface BoSidebarStyleManifest {
	readonly provider: 'bo-sidebar__provider';
	readonly base: 'bo-sidebar';
	readonly side: Readonly<Record<BoSidebarSide, `bo-sidebar--${string}`>>;
	readonly collapsed: 'bo-sidebar--collapsed';
	readonly icon: 'bo-sidebar--icon';
	readonly collapseModeIcon: 'bo-sidebar--collapse-icon';
	readonly sheet: {
		readonly wrapper: 'bo-sidebar__sheet-wrapper';
		readonly backdrop: 'bo-sidebar__sheet-backdrop';
		readonly panel: 'bo-sidebar__sheet';
	};
	readonly header: 'bo-sidebar__header';
	readonly content: 'bo-sidebar__content';
	readonly footer: 'bo-sidebar__footer';
	readonly group: 'bo-sidebar__group';
	readonly groupLabel: 'bo-sidebar__group-label';
	readonly groupLabelContainer: 'bo-sidebar__group-label-container';
	readonly groupAction: 'bo-sidebar__group-action';
	readonly groupToggleIcon: 'bo-sidebar__group-toggle-icon';
	readonly groupContent: 'bo-sidebar__group-content';
	readonly groupContentInner: 'bo-sidebar__group-content-inner';
	readonly menu: 'bo-sidebar__menu';
	readonly menuButton: {
		readonly base: 'bo-sidebar__menu-button';
		readonly active: 'bo-sidebar__menu-button--active';
	};
	readonly menuItem: {
		readonly base: 'bo-sidebar__menu-item';
		readonly active: 'bo-sidebar__menu-item--active';
		readonly label: 'bo-sidebar__menu-item-label';
	};
	readonly menuRow: 'bo-sidebar__menu-row';
	readonly menuAction: {
		readonly base: 'bo-sidebar__menu-action';
		readonly hover: 'bo-sidebar__menu-action--hover';
	};
	readonly menuBadge: 'bo-sidebar__menu-badge';
	readonly menuLabel: 'bo-sidebar__menu-label';
	readonly menuSub: 'bo-sidebar__menu-sub';
	readonly menuSubButton: 'bo-sidebar__menu-sub-button';
	readonly menuSubItem: 'bo-sidebar__menu-sub-item';
	readonly rail: 'bo-sidebar__rail';
	readonly trigger: 'bo-sidebar__trigger';
	readonly inset: 'bo-sidebar__inset';
}

export type SidebarManifest = ComponentManifest<
	BoSidebarStyleManifest,
	BoSidebarManifestDefaults,
	'Sidebar'
>;

export interface BoSidebarMenuButtonProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	label?: string;
	icon?: Icon;
	/** Text of the tooltip in a sidebar that is collapsed to its icons. Defaults to `label`. */
	tooltip?: string;
	active?: boolean;
	disabled?: boolean;
}

export interface BoSidebarMenuItemProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	href?: string;
	label?: string;
	icon?: Icon;
	/** Text of the tooltip in a sidebar that is collapsed to its icons. Defaults to `label`. */
	tooltip?: string;
	active?: boolean;
	disabled?: boolean;
}

export interface BoSidebarGroupActionProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	disabled?: boolean;
	/** Accessible name of the button. */
	label?: string;
	icon?: Icon;
}
export interface BoSidebarGroupContentProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	open?: boolean;
}
export interface BoSidebarMenuActionProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	disabled?: boolean;
	label?: string;
	icon?: Icon;
	/** Hides the action until its row is hovered or focused. Touch screens always show it. */
	showOnHover?: boolean;
}
export interface BoSidebarMenuBadgeProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
}
export interface BoSidebarMenuSubProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
}
export interface BoSidebarMenuSubItemProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	href?: string;
	label?: string;
	active?: boolean;
	disabled?: boolean;
}
export interface BoSidebarMenuSubButtonProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	label?: string;
	icon?: Icon;
	active?: boolean;
	disabled?: boolean;
}
export interface BoSidebarInsetProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
}
export interface BoSidebarRailProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	/** Accessible name of the button. */
	label?: string;
}
