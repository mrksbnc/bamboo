import { HTMLAttributes } from 'vue';
import { BoIconSize, Icon } from '#/definitions/bo-icon.js';
import { BoLoaderSize, BoLoaderType } from '#/definitions/bo-loader.js';
import { ComponentManifest } from '#/manifests/types.js';

export type BoButtonVariant =
	| 'primary'
	| 'secondary'
	| 'success'
	| 'warning'
	| 'destructive'
	| 'light'
	| 'dark';

export type BoButtonSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl';

export type BoButtonKind = 'default' | 'outline' | 'ghost' | 'link';

export type BoButtonShape = 'default' | 'pill' | 'flat';

export interface BoButtonProps {
	/** The id of the element. If you don't set it, an id is generated. */
	id?: HTMLButtonElement['id'];
	/** The `data-testid` of the element. If you don't set it, an id is generated. */
	dataTestId?: string;
	/**
	 * The size of the button. Inside a `BoButtonGroup`, the button uses the group's size
	 * unless you set this prop.
	 * @default 'default'
	 */
	size?: BoButtonSize;
	/**
	 * The color variant of the button. Inside a `BoButtonGroup` that sets a variant, the
	 * button uses the group's variant unless you set this prop.
	 * @default 'primary'
	 */
	variant?: BoButtonVariant;
	/** If `true`, the button is disabled and can't be focused or activated. */
	disabled?: boolean;
	/**
	 * If `true`, the button shows a loader before its content, sets `aria-busy`, and is
	 * disabled until loading ends.
	 */
	isLoading?: boolean;
	/** The loader that the button shows while `isLoading` is `true`. */
	loaderType?: BoLoaderType;
	/**
	 * The kind of the button.
	 *
	 * - `default`: A filled button.
	 * - `outline`: A button with a border and the page background.
	 * - `ghost`: A button with no border or background until you hover it.
	 * - `link`: A button that looks like a link.
	 *
	 * @default 'default'
	 */
	kind?: BoButtonKind;
	/**
	 * The corner shape of the button.
	 *
	 * - `default`: Slightly rounded corners.
	 * - `pill`: Fully rounded corners.
	 * - `flat`: Square corners.
	 *
	 * @default 'default'
	 */
	shape?: BoButtonShape;
	/**
	 * The pressed state of a toggle button. If you set it, the button renders
	 * `aria-pressed` with this value. If you don't set it, `aria-pressed` isn't rendered.
	 */
	pressed?: boolean;
	/**
	 * The type of the button.
	 * @default 'button'
	 */
	type?: HTMLButtonElement['type'];
	/** If `true`, the button takes the full width of its container. */
	fullWidth?: boolean;
	/** If `true`, a button with the `link` kind has a shadow. */
	linkVariantWithShadow?: boolean;
	/** The icon that the button shows before its content. */
	prefixIcon?: Icon;
	/** The icon that the button shows after its content. */
	suffixIcon?: Icon;
	/** Custom colors for the text, border, and background (CSS variable, hex, rgb, or rgba). */
	customColor?: {
		text?: string;
		border?: string;
		background?: string;
	};
	/** The name of the button, submitted with its form. */
	name?: HTMLButtonElement['name'];
	/** The ARIA role of the element. A native button doesn't need one. */
	role?: HTMLAttributes['role'];
	/** The accessible name of the button. Set it when the button only shows an icon. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The id of the element that labels the button. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The ids of the elements that describe the button. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/** The expanded state of the content that the button controls. */
	ariaExpanded?: HTMLAttributes['aria-expanded'];
	/** The type of popup that the button opens, such as `menu` or `dialog`. */
	ariaHasPopup?: HTMLAttributes['aria-haspopup'];
	/**
	 * If `true`, the button looks disabled and ignores clicks, but stays focusable so that
	 * keyboard and screen reader users can still find it, for example to read a tooltip
	 * that explains why it's unavailable. Use `disabled` when the button doesn't need focus.
	 */
	ariaDisabled?: HTMLAttributes['aria-disabled'];
	/**
	 * How assistive technologies announce changes to the button's content.
	 *
	 * - `off`: Changes aren't announced.
	 * - `polite`: Changes are announced when the user is idle.
	 * - `assertive`: Changes are announced immediately.
	 */
	ariaLive?: HTMLAttributes['aria-live'];
	/** The tab order of the button. */
	tabIndex?: HTMLAttributes['tabindex'];
	/** The keyboard shortcut that activates or focuses the button. */
	accessKey?: HTMLAttributes['accesskey'];
}

type BoButtonManifestDefaults = Required<
	Pick<BoButtonProps, 'kind' | 'size' | 'variant' | 'shape' | 'type'>
>;

type BoButtonSizeStyleMap = Record<BoButtonSize, string>;

type BoButtonVariantStyleMap = Record<BoButtonVariant, string>;

type BoButtonVariantByKindStyleMap = Record<BoButtonKind, BoButtonVariantStyleMap>;

type BoButtonShapeStyleMap = Record<BoButtonShape, string>;

type BoButtonIconSizeStyleMap = Record<BoIconSize, string>;

type BoButtonFontSizeStyleMap = Record<BoButtonSize, string>;

type BoButtonLoaderSizeStyleMap = Record<BoLoaderSize, string>;

type BoButtonShadowStyleMap = Record<BoButtonKind, BoButtonVariantStyleMap>;

type BoButtonTextColorStyleMap = Record<BoButtonKind, BoButtonVariantStyleMap>;

type BoButtonCursorStyleMap = {
	default: string;
	disabled: string;
	loading: string;
};

type BoButtonWidthStyleMap = {
	default: string;
	full: string;
};

export interface BoButtonStyleManifest {
	base: string;
	/** The class of the prefix and suffix icons. */
	icon: string;
	pressed: string;
	linkVariantWithShadow: string;
	size: BoButtonSizeStyleMap;
	shape: BoButtonShapeStyleMap;
	shadow: BoButtonShadowStyleMap;
	iconOnlySize: BoButtonSizeStyleMap;
	iconSize: BoButtonIconSizeStyleMap;
	fontSize: BoButtonFontSizeStyleMap;
	textColor: BoButtonTextColorStyleMap;
	loaderSize: BoButtonLoaderSizeStyleMap;
	variants: BoButtonVariantByKindStyleMap;
	cursor: BoButtonCursorStyleMap;
	width: BoButtonWidthStyleMap;
}

export type ButtonManifest = ComponentManifest<BoButtonStyleManifest, BoButtonManifestDefaults>;
