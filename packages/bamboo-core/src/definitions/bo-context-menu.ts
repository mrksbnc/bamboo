import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoContextMenuItemVariant = 'default' | 'destructive';

export interface BoContextMenuProps {
	id?: string;
	dataTestId?: string;
	open?: boolean;
	closeOnOutside?: boolean;
	closeOnEscape?: boolean;
	role?: string;
}

export interface BoContextMenuItemProps {
	id?: string;
	dataTestId?: string;
	disabled?: boolean;
	inset?: boolean;
	variant?: BoContextMenuItemVariant;
	role?: string;
	/** The keyboard shortcut that the item shows. The component doesn't listen for it. */
	shortcut?: string;
}

export interface BoContextMenuLabelProps {
	id?: string;
	dataTestId?: string;
	inset?: boolean;
}

export interface BoContextMenuCheckboxItemProps extends BoContextMenuItemProps {
	checked?: boolean;
}

export interface BoContextMenuRadioGroupProps {
	value?: string | number;
	/** The name of the group for assistive technology. */
	ariaLabel?: string;
}

export interface BoContextMenuRadioItemProps extends BoContextMenuItemProps {
	value: string | number;
}

export interface BoContextMenuSubProps {
	id?: string;
	dataTestId?: string;
	/** The text of the item that opens the submenu. The `trigger` slot replaces it. */
	label?: string;
	/** If `true`, the submenu can't be opened. */
	disabled?: boolean;
	/** If `true`, the text lines up with the text of checkbox and radio items. */
	inset?: boolean;
	/** If `true`, the submenu is open. Use it with `v-model:open`. */
	open?: boolean;
}

type BoContextMenuManifestDefaults = ManifestDefaults<
	BoContextMenuProps,
	'closeOnOutside' | 'closeOnEscape' | 'role'
>;

export interface BoContextMenuStyleManifest {
	trigger: string;
	content: string;
	item: string;
	itemInset: string;
	itemDestructive: string;
	itemIndicator: string;
	itemRadio: string;
	itemShortcut: string;
	sub: string;
	subTrigger: string;
	subTriggerIcon: string;
	subContent: string;
	label: string;
	labelInset: string;
	separator: string;
}

export type ContextMenuManifest = ComponentManifest<
	BoContextMenuStyleManifest,
	BoContextMenuManifestDefaults,
	'ContextMenu'
>;
