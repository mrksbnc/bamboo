import type { ComponentManifest } from '../manifests/types.js';
export interface BoDropdownProps {
	id?: string;
	dataTestId?: string;
	ariaLabel?: string;
	disabled?: boolean;
	open?: boolean;
}
export interface BoDropdownItemProps {
	/** If `true`, the item can't be activated or focused. */
	disabled?: boolean;
	/** If `true`, the item looks like an action that removes data. */
	destructive?: boolean;
	/** If `true`, the text lines up with the text of checkbox and radio items. */
	inset?: boolean;
	/** The keyboard shortcut that the item shows. The component doesn't listen for it. */
	shortcut?: string;
}
export interface BoDropdownLabelProps {
	/** If `true`, the text lines up with the text of checkbox and radio items. */
	inset?: boolean;
}
export interface BoDropdownCheckboxItemProps extends BoDropdownItemProps {
	/** If `true`, the item is checked. Use it with `v-model:checked`. */
	checked?: boolean;
}
export interface BoDropdownRadioGroupProps {
	/** The value of the selected item. Use it with `v-model:value`. */
	value?: string | number;
	/** The name of the group for assistive technology. */
	ariaLabel?: string;
}
export interface BoDropdownRadioItemProps extends BoDropdownItemProps {
	/** The value that the group gets when the item is selected. */
	value: string | number;
}
export interface BoDropdownSubProps {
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
export interface BoDropdownStyleManifest {
	base: string;
	trigger: string;
	content: string;
	item: string;
	itemDestructive: string;
	itemInset: string;
	itemIndicator: string;
	itemRadio: string;
	itemShortcut: string;
	label: string;
	labelInset: string;
	sub: string;
	subTrigger: string;
	subTriggerIcon: string;
	subContent: string;
	separator: string;
}
export type DropdownManifest = ComponentManifest<
	BoDropdownStyleManifest,
	Pick<BoDropdownProps, never>
>;
