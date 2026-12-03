import type { InjectionKey, Ref } from 'vue';

export interface MenubarTriggerRegistration {
	id: string;
	open: Ref<boolean>;
	disabled: () => boolean;
	element: Ref<HTMLElement | null>;
}

export interface MenubarContext {
	activeId: Readonly<Ref<string | null>>;
	register: (trigger: MenubarTriggerRegistration) => void;
	unregister: (id: string) => void;
	openTrigger: (id: string, open: boolean) => void;
	closeAll: () => void;
	/** Closes the open menu and moves focus to its trigger. */
	closeAndFocusTrigger: () => void;
	/** The trigger that the Tab key reaches. */
	tabStopId: Readonly<Ref<string | null>>;
	/** Makes a trigger the one that the Tab key reaches. */
	setTabStop: (id: string) => void;
	/** Opens the menu before or after the open one, and moves focus to its first item. */
	openNext: (step: 1 | -1) => void;
}

export const menubarContextKey: InjectionKey<MenubarContext> = Symbol('bo-menubar');
