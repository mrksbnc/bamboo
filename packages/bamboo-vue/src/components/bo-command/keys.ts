import type { InjectionKey, Ref } from 'vue';

/** What an item tells its command menu about itself. */
export interface CommandItemRecord {
	id: string;
	value: string;
	keywords: string[];
	/** The id of the group that contains the item. */
	groupId: string | undefined;
}

export interface CommandContext {
	search: Ref<string>;
	listId: Ref<string>;
	ariaLabel: Ref<string | undefined>;
	/** The id of the item that the pointer or the arrow keys point at. */
	highlightedId: Ref<string | undefined>;
	highlight: (id: string | undefined) => void;
	/** Adds an item to the menu and returns a function that removes it again. */
	register: (item: Readonly<Ref<CommandItemRecord>>) => () => void;
	/** If `true`, the item matches the search text. */
	isVisible: (id: string) => boolean;
	/** If `true`, the group has an item that matches the search text. */
	isGroupVisible: (groupId: string) => boolean;
	visibleCount: Ref<number>;
	isFiltering: Ref<boolean>;
	listElement: Ref<HTMLElement | null>;
}

export const commandContextKey: InjectionKey<CommandContext> = Symbol('bo-command');
export const commandGroupKey: InjectionKey<Ref<string>> = Symbol('bo-command-group');
