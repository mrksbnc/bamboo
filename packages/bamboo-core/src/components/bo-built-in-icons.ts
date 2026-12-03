import type { Icon } from '../definitions/index.js';
import * as icons from '../icons.js';

/** The icons that the components themselves render. */
export const BO_BUILT_IN_ICONS = {
	alert_circle: icons.iconAlertCircle,
	alert_octagon: icons.iconAlertOctagon,
	alert_triangle: icons.iconAlertTriangle,
	arrow_left: icons.iconArrowLeft,
	arrow_right: icons.iconArrowRight,
	calendar: icons.iconCalendar,
	check: icons.iconCheck,
	check_circle: icons.iconCheckCircle,
	chevron_down: icons.iconChevronDown,
	chevron_left: icons.iconChevronLeft,
	chevron_right: icons.iconChevronRight,
	eye: icons.iconEye,
	eye_off: icons.iconEyeOff,
	fa_regular_circle_check: icons.iconFaRegularCircleCheck,
	fa_regular_circle_dot: icons.iconFaRegularCircleDot,
	fa_regular_circle_question: icons.iconFaRegularCircleQuestion,
	fa_regular_circle_xmark: icons.iconFaRegularCircleXmark,
	menu: icons.iconMenu,
	minus: icons.iconMinus,
	more_horizontal: icons.iconMoreHorizontal,
	none: icons.iconNone,
	plus: icons.iconPlus,
	search: icons.iconSearch,
	trash_2: icons.iconTrash2,
	upload: icons.iconUpload,
	upload_cloud: icons.iconUploadCloud,
	user: icons.iconUser,
	x: icons.iconX,
} as const satisfies Partial<Record<Icon, string>>;
