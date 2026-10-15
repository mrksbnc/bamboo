import type { BoSelectOptionItem } from '@workspace/bamboo-core';
import type { InjectionKey, Ref } from 'vue';

/** What an option tells its select about itself, so that the trigger can show its label. */
export interface SelectOptionRecord extends BoSelectOptionItem {
	id: string;
}

export interface SelectContext {
	/** Chooses a value and closes the list, unless the select or the option is disabled. */
	select: (value: string | number, disabled?: boolean) => void;
	isSelected: (value: string | number) => boolean;
	isDisabled: Ref<boolean>;
	/** The id of the option that the pointer or the arrow keys point at. */
	highlightedId: Ref<string | undefined>;
	highlight: (id: string | undefined) => void;
	/** Adds an option to the select and returns a function that removes it again. */
	register: (option: Readonly<Ref<SelectOptionRecord>>) => () => void;
	close: () => void;
}

export const selectContextKey: InjectionKey<SelectContext> = Symbol('bo-select');
