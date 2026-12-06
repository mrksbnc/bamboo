import type { BoModalProps } from '@workspace/bamboo-core';
import {
	hasInjectionContext,
	inject,
	markRaw,
	readonly,
	shallowRef,
	type Component,
	type InjectionKey,
	type Ref,
} from 'vue';

/** The options of a modal that `useModal().show` opens. */
export interface ModalOptions extends Omit<BoModalProps, 'id' | 'dataTestId' | 'open'> {
	/** The component that `bo-modal-viewport` renders in the body of the modal. */
	content?: Component;
	/** The props that `bo-modal-viewport` passes to `content`. */
	contentProps?: Record<string, unknown>;
}

/** A modal that is open in the shared modal state. */
export interface ModalMessage {
	/** The id of the modal, which `show` returns. */
	id: string;
	/** The props that `bo-modal-viewport` passes to `bo-modal`. */
	props: Omit<BoModalProps, 'id' | 'dataTestId' | 'open'>;
	/** The component in the body of the modal. */
	content?: Component;
	/** The props of `content`. */
	contentProps?: Record<string, unknown>;
}

/** The shared state of the modals that `bo-modal-viewport` renders. */
export interface ModalState {
	/** The open modals, from the bottom of the stack to the top. */
	modals: Readonly<Ref<readonly ModalMessage[]>>;
	/** Opens a modal on top of the stack, and returns its id. */
	show: (options: ModalOptions) => string;
	/** Closes the modal with the given id. */
	dismiss: (id: string) => void;
	/** Closes every modal. */
	clear: () => void;
}

/** The injection key under which the `BambooVue` plugin provides the modal state. */
export const MODAL_STATE_KEY: InjectionKey<ModalState> = Symbol('bamboo.modal');

/**
 * Creates an isolated modal state. The `BambooVue` plugin calls it once for each app. Call it
 * yourself to provide a separate state, for example in a test.
 */
export function createModalState(): ModalState {
	const activeModals = shallowRef<ModalMessage[]>([]);
	let nextId = 0;

	function dismiss(id: string): void {
		activeModals.value = activeModals.value.filter((modal) => modal.id !== id);
	}

	function show(options: ModalOptions): string {
		const { content, contentProps, ...props } = options;
		const id = `modal-${++nextId}`;
		// The state is read through `readonly`, which would wrap the component in a proxy.
		const raw = content ? markRaw(content) : undefined;
		activeModals.value = [...activeModals.value, { id, props, content: raw, contentProps }];
		return id;
	}

	function clear(): void {
		activeModals.value = [];
	}

	return {
		modals: readonly(activeModals) as unknown as Readonly<Ref<readonly ModalMessage[]>>,
		show,
		dismiss,
		clear,
	};
}

const fallbackModalState = /* @__PURE__ */ createModalState();

/**
 * Returns the modal state of the current app. Outside of a component, or in an app without the
 * `BambooVue` plugin, it returns one shared fallback state.
 */
export function useModal(): ModalState {
	return hasInjectionContext() ? inject(MODAL_STATE_KEY, fallbackModalState) : fallbackModalState;
}
