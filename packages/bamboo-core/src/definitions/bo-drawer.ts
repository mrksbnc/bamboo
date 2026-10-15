import { HTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoDrawerSide = 'top' | 'bottom' | 'left' | 'right';
export type BoDrawerSize = 'sm' | 'default' | 'lg' | 'full';

export interface BoDrawerProps {
	/** The id of the drawer panel. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the drawer panel. The default is a generated id. */
	dataTestId?: string;
	/**
	 * If `true`, the drawer is open. Use it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/** The title in the generated header. The drawer uses it as its accessible name. */
	title?: string;
	/** The description below the title. The drawer uses it as its accessible description. */
	description?: string;
	/**
	 * The edge of the screen that the drawer slides in from. A bottom drawer shows a handle bar and has rounded top corners; a top drawer has rounded bottom corners.
	 * @default 'bottom'
	 */
	side?: BoDrawerSide;
	/**
	 * The maximum width of a left or right drawer from the `sm` breakpoint up. Top and bottom drawers ignore it.
	 * @default 'default'
	 */
	size?: BoDrawerSize;
	/**
	 * If `true`, a click on the backdrop closes the drawer.
	 * @default true
	 */
	closeOnBackdrop?: boolean;
	/**
	 * If `true`, pressing Escape closes the drawer.
	 * @default true
	 */
	closeOnEscape?: boolean;
	/**
	 * If `true`, the drawer shows a close button in its top-right corner.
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

type BoDrawerManifestDefaults = ManifestDefaults<
	BoDrawerProps,
	'side' | 'size' | 'closeOnBackdrop' | 'closeOnEscape' | 'showClose' | 'closeAriaLabel' | 'role'
>;

export interface BoDrawerStyleManifest {
	backdrop: string;
	wrapper: string;
	panel: {
		base: string;
		side: Record<BoDrawerSide, string>;
		size: Record<BoDrawerSize, string>;
	};
	handle: string;
	header: string;
	headerContent: string;
	title: string;
	close: string;
	body: string;
	description: string;
	footer: string;
}

export type DrawerManifest = ComponentManifest<
	BoDrawerStyleManifest,
	BoDrawerManifestDefaults,
	'Drawer'
>;
