import type { InjectionKey, Ref } from 'vue';

export interface DropdownContext {
	open: Ref<boolean>;
	disabled: Ref<boolean>;
	triggerId: string;
	contentId: string;
	triggerRef: Ref<HTMLElement | null>;
	contentRef: Ref<HTMLElement | null>;
	/** Opens the menu and moves focus to the first or the last item. */
	openAndFocus: (position: 'first' | 'last') => void;
	toggle: (event?: MouseEvent) => void;
	/** Closes the menu and moves focus to the trigger. */
	close: () => void;
}

export const dropdownContextKey: InjectionKey<DropdownContext> = Symbol('bo-dropdown');
export const dropdownRadioValueKey: InjectionKey<Ref<string | number | undefined>> =
	Symbol('bo-dropdown-radio-value');
