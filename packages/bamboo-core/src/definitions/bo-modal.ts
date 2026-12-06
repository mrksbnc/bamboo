import { HTMLAttributes } from 'vue';
import { ComponentManifest } from '#/manifests/types.js';

export type BoModalSize = 'sm' | 'default' | 'lg' | 'xl' | 'full';

export interface BoModalProps {
	/** The id of the modal panel. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the modal panel. The default is a generated id. */
	dataTestId?: string;
	/**
	 * If `true`, the modal is open. The modal emits `close` and `update:open` when it asks to close,
	 * so you can use it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/** The title in the generated header. The modal uses it as its accessible name. */
	title?: string;
	/**
	 * The maximum width of the panel from the `sm` breakpoint up.
	 * @default 'default'
	 */
	size?: BoModalSize;
	/**
	 * If `true`, a click on the backdrop closes the modal.
	 * @default true
	 */
	closeOnBackdrop?: boolean;
	/**
	 * If `true`, pressing Escape closes the modal.
	 * @default true
	 */
	closeOnEscape?: boolean;
	/**
	 * If `true`, the modal shows a close button in its top-right corner.
	 * @default true
	 */
	showClose?: boolean;
	/**
	 * The accessible name of the close button.
	 * @default 'Close'
	 */
	closeAriaLabel?: string;
	/**
	 * The ARIA role of the panel.
	 * @default 'dialog'
	 */
	role?: HTMLAttributes['role'];
	/** The accessible name of the panel, if no visible title labels it. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The id of the element that labels the panel. It overrides the generated title id. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/**
	 * The id of the element that describes the panel. The panel has no description by default,
	 * because a screen reader would read the whole body when the modal opens.
	 */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
}

type BoModalManifestDefaults = Pick<
	BoModalProps,
	'size' | 'closeOnBackdrop' | 'closeOnEscape' | 'showClose' | 'closeAriaLabel' | 'role'
>;

type BoModalSizeStyleMap = Record<BoModalSize, string>;

export interface BoModalStyleManifest {
	backdrop: string;
	wrapper: string;
	panel: {
		base: string;
		size: BoModalSizeStyleMap;
	};
	header: {
		base: string;
		content: string;
		title: string;
	};
	close: string;
	body: string;
	footer: string;
}

export type ModalManifest = ComponentManifest<BoModalStyleManifest, BoModalManifestDefaults>;
