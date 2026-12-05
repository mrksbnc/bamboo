export { BO_BUILT_IN_ICONS, BO_ICON_REGISTRY } from '#/components/index.js';

export {
	// Accordion
	type BoAccordionValue,
	type BoAccordionProps,
	type BoAccordionItemProps,
	type BoAccordionStyleManifest,
	type AccordionManifest,

	// Avatar
	type BoAvatarSize,
	type BoAvatarKind,
	type BoAvatarVariant,
	type BoAvatarIndicatorPosition,
	type BoAvatarIndicatorKind,
	type BoAvatarColor,
	type BoAvatarIndicator,
	type BoAvatarProps,
	type AvatarManifest,

	// Badge
	type BoBadgeSize,
	type BoBadgeVariant,
	type BoBadgeKind,
	type BoBadgeShape,
	type BoBadgeProps,
	type BadgeManifest,

	// Button
	type BoButtonVariant,
	type BoButtonSize,
	type BoButtonKind,
	type BoButtonShape,
	type BoButtonProps,
	type ButtonManifest,
	// Button Group
	type BoButtonGroupOrientation,
	type BoButtonGroupProps,
	type ButtonGroupManifest,

	// Form
	type BoFormProps,
	type BoFormFieldProps,
	type BoFormStyleManifest,
	type BoFormFieldStyleManifest,
	type FormManifest,
	type FormFieldManifest,

	// Icon
	type Icon,
	type BoIconSize,
	type BoIconVariant,
	type BoIconProps,
	type BoIconRegistry,
	type IconManifest,

	// Input
	type BoInputType,
	type BoInputState,
	type BoInputProps,
	type BoFileInputProps,
	type BoFileInputStyleManifest,
	type FileInputManifest,
	type BoDropzoneProps,
	type BoDropzoneStyleManifest,
	type DropzoneManifest,
	type BoModalSize,
	type BoModalProps,
	type ModalManifest,

	// Loader
	type BoLoaderSize,
	type BoLoaderType,
	type BoLoaderTextPosition,
	type BoLoaderVariant,

	// Loading Pulse
	type BoLoadingPulseStyleManifest,
	type LoadingPulseManifest,
	type BoLoadingPulseProps,

	// Loading Spinner
	type BoLoadingSpinnerProps,
	type BoLoadingSpinnerStyleManifest,
	type LoadingSpinnerManifest,

	// Text
	type BoFontFamily,
	type BoFontSize,
	type BoFontWeight,
	type BoTextAlign,
	type BoTextTransform,
	type BoTextLineClamp,
	type BoTextVariant,
	type BoTextWhiteSpace,
	type BoTextProps,
	type TextManifest,
	type BoTextareaState,
	type BoTextareaVariant,
	type BoTextareaProps,

	// Tooltip
	type BoTooltipPlacement,
	type BoTooltipTrigger,
	type BoTooltipProps,
	type TooltipManifest,

	// Aspect Ratio
	type BoAspectRatioProps,
	type BoAspectRatioStyleManifest,
	type AspectRatioManifest,

	// Breadcrumb
	type BoBreadcrumbItem,
	type BoBreadcrumbProps,
	type BoBreadcrumbStyleManifest,
	type BreadcrumbManifest,

	// Card
	type BoCardProps,
	type BoCardStyleManifest,
	type CardManifest,

	// Checkbox
	type BoCheckboxSize,
	type BoCheckboxProps,
	type CheckboxManifest,

	// Radio Group
	type BoRadioGroupOrientation,
	type BoRadioGroupProps,
	type BoRadioGroupItemProps,
	type BoRadioGroupStyleManifest,
	type BoRadioGroupItemStyleManifest,
	type RadioGroupManifest,
	type RadioGroupItemManifest,

	// Dialog
	type BoDialogSize,
	type BoDialogVariant,
	type BoDialogProps,
	type BoDialogStyleManifest,
	type DialogManifest,

	// Tabs
	type BoTabsValue,
	type BoTabsOrientation,
	type BoTabsActivationMode,
	type BoTabsListVariant,
	type BoTabsProps,
	type BoTabsListProps,
	type BoTabsTriggerProps,
	type BoTabsContentProps,
	type BoTabsStyleManifest,
	type TabsManifest,

	// Toast
	type BoToastVariant,
	type BoToastPosition,
	type BoToastProps,
	type BoToastViewportProps,
	type BoToastStyleManifest,
	type ToastManifest,

	// Empty
	type BoEmptyProps,
	type BoEmptyStyleManifest,
	type EmptyManifest,

	// Pagination
	type BoPaginationProps,
	type BoPaginationStyleManifest,
	type PaginationManifest,

	// Progress
	type BoProgressVariant,
	type BoProgressSize,
	type BoProgressProps,
	type BoProgressStyleManifest,
	type ProgressManifest,

	// Chart
	type BoChartType,
	type BoChartSeries,
	type BoChartProps,
	type BoChartStyleManifest,
	type ChartManifest,

	// Radio
	type BoRadioSize,
	type BoRadioProps,
	type RadioManifest,

	// Separator
	type BoSeparatorOrientation,
	type BoSeparatorProps,
	type BoSeparatorStyleManifest,
	type SeparatorManifest,

	// Skeleton
	type BoSkeletonVariant,
	type BoSkeletonProps,
	type BoSkeletonStyleManifest,
	type SkeletonManifest,

	// Visually Hidden
	type BoVisuallyHiddenProps,
	type BoVisuallyHiddenStyleManifest,
	type VisuallyHiddenManifest,

	// Carousel
	type BoCarouselProps,
	type BoCarouselStyleManifest,
	type CarouselManifest,

	// Slider
	type BoSliderProps,
	type BoSliderStyleManifest,
	type SliderManifest,

	// Table
	type BoTableAlign,
	type BoTableColumn,
	type BoTableAction,
	type BoTableProps,
	type BoTableRowKey,
	type BoTableSort,
	type BoTableSortDirection,
	type BoTableStyleManifest,
	type TableManifest,

	// Component Types
	type Booleanish,
	type ConditionalCssProperties,
	type BoCursor,
} from '#/definitions/index.js';

export type * from '#/definitions/index.js';

export {
	ACCORDION_MANIFEST,
	AVATAR_MANIFEST,
	BADGE_MANIFEST,
	BUTTON_MANIFEST,
	BUTTON_GROUP_MANIFEST,
	ICON_MANIFEST,
	INPUT_MANIFEST,
	FILE_INPUT_MANIFEST,
	DROPZONE_MANIFEST,
	LOADING_PULSE_MANIFEST,
	LOADING_SPINNER_MANIFEST,
	MODAL_MANIFEST,
	TEXT_MANIFEST,
	TEXTAREA_MANIFEST,
	TOOLTIP_MANIFEST,
	ASPECT_RATIO_MANIFEST,
	BREADCRUMB_MANIFEST,
	CARD_MANIFEST,
	EMPTY_MANIFEST,
	PAGINATION_MANIFEST,
	PROGRESS_MANIFEST,
	CHART_MANIFEST,
	SEPARATOR_MANIFEST,
	SKELETON_MANIFEST,
	CAROUSEL_MANIFEST,
	SLIDER_MANIFEST,
	TABLE_MANIFEST,
	VISUALLY_HIDDEN_MANIFEST,
	CHECKBOX_MANIFEST,
	RADIO_GROUP_MANIFEST,
	RADIO_GROUP_ITEM_MANIFEST,
	DIALOG_MANIFEST,
	TABS_MANIFEST,
	TOAST_MANIFEST,
	type ComponentManifest,
} from '#/manifests/index.js';

export * from '#/manifests/index.js';

export {
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	getContrastTextColor,
	getValidOrFallbackColorFromStr,
} from '#/utils/index.js';
