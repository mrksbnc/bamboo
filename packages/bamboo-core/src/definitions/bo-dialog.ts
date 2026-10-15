import { HTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoDialogSize = 'sm' | 'default' | 'lg' | 'xl' | 'full';
export type BoDialogVariant = 'default' | 'info' | 'warning' | 'destructive';

export interface BoDialogProps {
	/** The id of the dialog panel. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the dialog panel. The default is a generated id. */
	dataTestId?: string;
	/**
	 * If `true`, the dialog is open. Use it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/** The title in the generated header. The dialog uses it as its accessible name. */
	title?: string;
	/** The description below the title. The dialog uses it as its accessible description. */
	description?: string;
	/**
	 * The maximum width of the panel from the `sm` breakpoint up.
	 * @default 'default'
	 */
	size?: BoDialogSize;
	/**
	 * The visual emphasis of the dialog. Every variant except `default` adds an icon before the title.
	 * @default 'default'
	 */
	variant?: BoDialogVariant;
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
	/**
	 * If `true`, the dialog shows a close button in its top-right corner.
	 * @default true
	 */
	showClose?: boolean;
	/**
	 * The accessible name of the close button.
	 * @default 'Close'
	 */
	closeAriaLabel?: string;
	/**
	 * The ARIA role of the panel. Use `alertdialog` for a confirmation that interrupts the user.
	 * @default 'dialog'
	 */
	role?: HTMLAttributes['role'];
	/** The accessible name of the panel, if no visible title labels it. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The id of the element that labels the panel. It overrides the generated title id. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The id of the element that describes the panel. It overrides the generated description id. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
}

type BoDialogManifestDefaults = ManifestDefaults<
	BoDialogProps,
	'size' | 'variant' | 'closeOnBackdrop' | 'closeOnEscape' | 'showClose' | 'closeAriaLabel' | 'role'
>;

type BoDialogSizeStyleMap = Readonly<Record<BoDialogSize, `bo-dialog-panel--${string}`>>;
type BoDialogVariantStyleMap = Readonly<Record<BoDialogVariant, `bo-dialog-panel--${string}`>>;

export interface BoDialogStyleManifest {
	readonly backdrop: 'bo-dialog-backdrop';
	readonly wrapper: 'bo-dialog-wrapper';
	readonly panel: {
		readonly base: 'bo-dialog-panel';
		readonly size: BoDialogSizeStyleMap;
		readonly variant: BoDialogVariantStyleMap;
	};
	readonly header: 'bo-dialog-header';
	readonly headerContent: 'bo-dialog-header__content';
	readonly icon: 'bo-dialog-icon';
	readonly title: 'bo-dialog-title';
	readonly close: 'bo-dialog-close';
	readonly body: 'bo-dialog-body';
	readonly description: 'bo-dialog-description';
	readonly footer: 'bo-dialog-footer';
}

export type DialogManifest = ComponentManifest<
	BoDialogStyleManifest,
	BoDialogManifestDefaults,
	'Dialog'
>;
