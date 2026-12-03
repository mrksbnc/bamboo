import { HTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoAlertDialogVariant = 'default' | 'destructive';

export type BoAlertDialogSize = 'default' | 'sm';

export interface BoAlertDialogProps {
	/** The id of the alert dialog panel. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the alert dialog panel. The default is a generated id. */
	dataTestId?: string;
	/**
	 * If `true`, the alert dialog is open. Use it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/** The question or statement that the user must respond to. The panel uses it as its accessible name. */
	title?: string;
	/** The consequences of the action. The panel uses it as its accessible description. */
	description?: string;
	/**
	 * The label of the confirm button.
	 * @default 'Continue'
	 */
	confirmText?: string;
	/**
	 * The label of the cancel button.
	 * @default 'Cancel'
	 */
	cancelText?: string;
	/**
	 * If `true`, the footer shows a cancel button.
	 * @default true
	 */
	showCancel?: boolean;
	/**
	 * The visual emphasis. `destructive` colours the title and the confirm button with the destructive colour.
	 * @default 'default'
	 */
	variant?: BoAlertDialogVariant;
	/**
	 * The size of the panel. `sm` is narrower, centres the text and gives both buttons the same width.
	 * @default 'default'
	 */
	size?: BoAlertDialogSize;
	/**
	 * If `true`, pressing Escape cancels the alert dialog.
	 * @default false
	 */
	closeOnEscape?: boolean;
	/**
	 * If `true`, the alert dialog shows a close button in its top-right corner. The close button cancels the dialog.
	 * @default false
	 */
	showClose?: boolean;
	/**
	 * The accessible name of the close button.
	 * @default 'Close'
	 */
	closeAriaLabel?: string;
	/**
	 * The ARIA role of the panel.
	 * @default 'alertdialog'
	 */
	role?: HTMLAttributes['role'];
	/** The accessible name of the panel, if no visible title labels it. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The id of the element that labels the panel. It overrides the generated title id. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The id of the element that describes the panel. It overrides the generated description id. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
}

type BoAlertDialogManifestDefaults = ManifestDefaults<
	BoAlertDialogProps,
	| 'confirmText'
	| 'cancelText'
	| 'showCancel'
	| 'variant'
	| 'size'
	| 'closeOnEscape'
	| 'showClose'
	| 'closeAriaLabel'
	| 'role'
>;

export interface BoAlertDialogStyleManifest {
	readonly backdrop: 'bo-alert-dialog-backdrop';
	readonly wrapper: 'bo-alert-dialog-wrapper';
	readonly panel: 'bo-alert-dialog-panel';
	readonly header: 'bo-alert-dialog-header';
	readonly media: 'bo-alert-dialog-media';
	readonly title: 'bo-alert-dialog-title';
	readonly description: 'bo-alert-dialog-description';
	readonly body: 'bo-alert-dialog-body';
	readonly close: 'bo-alert-dialog-close';
	readonly footer: 'bo-alert-dialog-footer';
	readonly variant: Readonly<Record<BoAlertDialogVariant, `bo-alert-dialog--${string}`>>;
	readonly size: Readonly<Record<BoAlertDialogSize, `bo-alert-dialog--${string}`>>;
}

export type AlertDialogManifest = ComponentManifest<
	BoAlertDialogStyleManifest,
	BoAlertDialogManifestDefaults,
	'AlertDialog'
>;
