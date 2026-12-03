import type { HTMLAttributes } from 'vue';
import type { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

/**
 * Decides whether an item matches the search text.
 *
 * @param value - The `value` of the item.
 * @param search - The search text, without surrounding spaces. It's never empty.
 * @param keywords - The `keywords` of the item.
 */
export type BoCommandFilter = (value: string, search: string, keywords: string[]) => boolean;

export interface BoCommandProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The search text. Bind it with `v-model:search`. */
	search?: string;
	/**
	 * Decides which items match the search text. By default, an item matches if its value and its
	 * keywords contain every word of the search text. Case and accents don't matter.
	 */
	filter?: BoCommandFilter;
	/**
	 * If `false`, every item stays visible. Use it if your application filters the items, for
	 * example on a server.
	 * @default true
	 */
	shouldFilter?: boolean;
	/**
	 * If `true`, the arrow keys move from the last item to the first item and back.
	 * @default false
	 */
	loop?: boolean;
	/**
	 * The accessible name of the search field and of the list.
	 * @default 'Commands'
	 */
	ariaLabel?: HTMLAttributes['aria-label'];
}

export interface BoCommandInputProps {
	/** The id of the search field. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the search field. The default is a generated id. */
	dataTestId?: string;
	/** The placeholder of the search field. */
	placeholder?: string;
	/**
	 * If `true`, the search field doesn't accept text.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * If `true`, the search field takes focus when it mounts.
	 * @default false
	 */
	autofocus?: boolean;
}

export interface BoCommandListProps {
	/** The id of the list. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the list. The default is a generated id. */
	dataTestId?: string;
}

export interface BoCommandEmptyProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
}

export interface BoCommandGroupProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The heading. It's the accessible name of the group. */
	heading?: string;
}

export interface BoCommandItemProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The text that the search compares with. Use the visible text of the item. */
	value: string;
	/** Extra words that the search finds the item by. */
	keywords?: string[];
	/**
	 * If `true`, the item can't be highlighted or chosen.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Whether the item is the current choice. Set it only in a list that keeps a choice, such as a
	 * list of statuses. The list then starts at the selected item.
	 */
	selected?: boolean;
}

export interface BoCommandSeparatorProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
}

export interface BoCommandShortcutProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
}

export interface BoCommandDialogProps extends Omit<BoCommandProps, 'id' | 'dataTestId'> {
	/** The id of the dialog panel. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the dialog panel. The default is a generated id. */
	dataTestId?: string;
	/**
	 * If `true`, the dialog is open. Bind it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/**
	 * If `true`, a click on the backdrop closes the dialog.
	 * @default true
	 */
	closeOnBackdrop?: boolean;
	/**
	 * If `true`, pressing Escape closes the dialog.
	 * @default true
	 */
	closeOnEscape?: boolean;
}

export interface BoCommandStyleManifest {
	readonly base: 'bo-command';
	readonly inputWrapper: 'bo-command__input-wrapper';
	readonly inputIcon: 'bo-command__input-icon';
	readonly input: 'bo-command__input';
	readonly list: 'bo-command__list';
	readonly empty: 'bo-command__empty';
	readonly group: 'bo-command__group';
	readonly groupHeading: 'bo-command__group-heading';
	readonly item: 'bo-command__item';
	readonly separator: 'bo-command__separator';
	readonly shortcut: 'bo-command__shortcut';
	readonly dialog: 'bo-command-dialog';
}

type BoCommandManifestDefaults = ManifestDefaults<
	BoCommandDialogProps,
	'shouldFilter' | 'loop' | 'ariaLabel' | 'closeOnBackdrop' | 'closeOnEscape'
>;

export type CommandManifest = ComponentManifest<
	BoCommandStyleManifest,
	BoCommandManifestDefaults,
	'Command'
>;
