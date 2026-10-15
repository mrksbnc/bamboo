import { HTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoSheetSide = 'top' | 'bottom' | 'left' | 'right';
export type BoSheetSize = 'sm' | 'default' | 'lg' | 'full';

export interface BoSheetProps {
	/** The id of the sheet panel. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the sheet panel. The default is a generated id. */
	dataTestId?: string;
	/**
	 * If `true`, the sheet is open. Use it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/** The title in the generated header. The sheet uses it as its accessible name. */
	title?: string;
	/** The description below the title. The sheet uses it as its accessible description. */
	description?: string;
	/**
	 * The edge of the screen that the sheet slides in from. Top and bottom sheets span the full width.
	 * @default 'right'
	 */
	side?: BoSheetSide;
	/**
	 * The maximum width of a left or right sheet from the `sm` breakpoint up. Top and bottom sheets ignore it.
	 * @default 'default'
	 */
	size?: BoSheetSize;
	/**
	 * If `true`, a click on the backdrop closes the sheet.
	 * @default true
	 */
	closeOnBackdrop?: boolean;
	/**
	 * If `true`, pressing Escape closes the sheet.
	 * @default true
	 */
	closeOnEscape?: boolean;
	/**
	 * If `true`, the sheet shows a close button in its top-right corner.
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
	/** The id of the element that describes the panel. It overrides the generated description id. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
}

type BoSheetManifestDefaults = ManifestDefaults<
	BoSheetProps,
	'side' | 'size' | 'closeOnBackdrop' | 'closeOnEscape' | 'showClose' | 'closeAriaLabel' | 'role'
>;

export interface BoSheetStyleManifest {
	backdrop: string;
	wrapper: string;
	panel: {
		base: string;
		side: Record<BoSheetSide, string>;
		size: Record<BoSheetSize, string>;
	};
	header: string;
	headerContent: string;
	title: string;
	close: string;
	body: string;
	description: string;
	footer: string;
}

export type SheetManifest = ComponentManifest<
	BoSheetStyleManifest,
	BoSheetManifestDefaults,
	'Sheet'
>;
