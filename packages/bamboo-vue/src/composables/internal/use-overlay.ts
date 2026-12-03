import { nextTick, onBeforeUnmount, toValue, watch, type MaybeRefOrGetter, type Ref } from 'vue';

/** The options of {@link useOverlay}. */
export interface UseOverlayOptions {
	/** If `true`, the overlay is open and its behaviours are active. */
	open: MaybeRefOrGetter<boolean | undefined>;
	/** The element that holds the overlay content. Focus stays inside this element while the overlay is open. */
	panel: Readonly<Ref<HTMLElement | null | undefined>>;
	/** If `true`, pressing Escape calls `onEscape`. The default is `true`. */
	closeOnEscape?: MaybeRefOrGetter<boolean | undefined>;
	/** The function that runs when the user presses Escape and `closeOnEscape` is `true`. */
	onEscape?: () => void;
}

interface OverlayLayer {
	panel: Readonly<Ref<HTMLElement | null | undefined>>;
	onKeydown: (event: KeyboardEvent) => void;
}

const TABBABLE_SELECTOR = /* @__PURE__ */ [
	'a[href]',
	'area[href]',
	'button:not([disabled])',
	'input:not([disabled]):not([type="hidden"])',
	'select:not([disabled])',
	'textarea:not([disabled])',
	'iframe',
	'audio[controls]',
	'video[controls]',
	'summary',
	'[contenteditable]:not([contenteditable="false"])',
	'[tabindex]',
].join(',');

/** The open overlays, from the bottom to the top. Only the top overlay handles keys. */
const layers: OverlayLayer[] = [];

let lockCount = 0;
let savedBodyStyle: { overflow: string; paddingRight: string; overscrollBehavior: string } | null =
	null;

function onDocumentKeydown(event: KeyboardEvent): void {
	layers.at(-1)?.onKeydown(event);
}

function isVisible(element: HTMLElement): boolean {
	if (element.closest('[hidden], [inert]')) {
		return false;
	}
	// `checkVisibility` is missing in older browsers and in jsdom; treat the element as visible there.
	return typeof element.checkVisibility === 'function'
		? element.checkVisibility({ visibilityProperty: true })
		: true;
}

/**
 * Returns the elements inside `container` that the Tab key reaches, in document order.
 *
 * @param container - The element to search.
 */
export function getTabbableElements(container: HTMLElement): HTMLElement[] {
	return Array.from(container.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR)).filter(
		(element) => element.tabIndex >= 0 && isVisible(element),
	);
}

/**
 * Locks the scrolling of `document.body` until you call the returned function.
 *
 * The lock is reference counted: if two overlays lock the page and one releases its lock, the
 * page stays locked until the second overlay releases its lock too. The lock reserves the space
 * of the hidden scroll bar so that the page doesn't shift.
 *
 * @returns A function that releases this lock. Calling it more than once has no effect.
 */
export function lockBodyScroll(): () => void {
	if (typeof document === 'undefined') {
		return () => {};
	}

	if (lockCount === 0) {
		const body = document.body;
		const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
		savedBodyStyle = {
			overflow: body.style.overflow,
			paddingRight: body.style.paddingRight,
			overscrollBehavior: body.style.overscrollBehavior,
		};
		if (scrollbarWidth > 0) {
			const paddingRight = Number.parseFloat(getComputedStyle(body).paddingRight) || 0;
			body.style.paddingRight = `${paddingRight + scrollbarWidth}px`;
		}
		body.style.overflow = 'hidden';
		body.style.overscrollBehavior = 'contain';
	}
	lockCount += 1;

	let released = false;
	return () => {
		if (released) {
			return;
		}
		released = true;
		lockCount -= 1;
		if (lockCount === 0 && savedBodyStyle) {
			document.body.style.overflow = savedBodyStyle.overflow;
			document.body.style.paddingRight = savedBodyStyle.paddingRight;
			document.body.style.overscrollBehavior = savedBodyStyle.overscrollBehavior;
			savedBodyStyle = null;
		}
	};
}

/**
 * Adds the shared modal behaviour to an overlay component: a focus trap, focus restore, a
 * reference-counted body scroll lock and Escape handling.
 *
 * When `open` becomes `true`, including when the component mounts already open, the overlay
 * remembers the focused element, locks the page scroll and moves focus into `panel`. While it's
 * open, Tab and Shift+Tab cycle through the focusable elements of `panel`, and Escape calls
 * `onEscape` if `closeOnEscape` is `true`. Only the most recently opened overlay handles keys.
 * When `open` becomes `false` or the component unmounts, the overlay releases the lock and
 * returns focus to the element that had it before.
 *
 * @param options - The open state, the panel element and the Escape behaviour.
 */
export function useOverlay(options: UseOverlayOptions): void {
	let releaseScroll: (() => void) | null = null;
	let previouslyFocused: HTMLElement | null = null;
	let active = false;

	const layer: OverlayLayer = {
		panel: options.panel,
		onKeydown(event: KeyboardEvent): void {
			if (event.key === 'Escape') {
				// A nested widget, such as an open select, handles its own Escape first.
				if (event.defaultPrevented || toValue(options.closeOnEscape) === false) {
					return;
				}
				event.preventDefault();
				event.stopPropagation();
				options.onEscape?.();
				return;
			}
			if (event.key === 'Tab') {
				trapTab(event);
			}
		},
	};

	function trapTab(event: KeyboardEvent): void {
		const panel = options.panel.value;
		if (!panel) {
			return;
		}
		const tabbable = getTabbableElements(panel);
		const current = document.activeElement;
		const first = tabbable[0];
		const last = tabbable.at(-1);
		if (!first || !last) {
			event.preventDefault();
			panel.focus();
			return;
		}
		const isInside = current instanceof Node && panel.contains(current);
		if (event.shiftKey) {
			if (!isInside || current === first || current === panel) {
				event.preventDefault();
				last.focus();
			}
			return;
		}
		if (!isInside || current === last) {
			event.preventDefault();
			first.focus();
		}
	}

	async function activate(): Promise<void> {
		if (active || typeof document === 'undefined') {
			return;
		}
		active = true;
		const focused = document.activeElement;
		previouslyFocused =
			focused instanceof HTMLElement && focused !== document.body ? focused : null;
		releaseScroll = lockBodyScroll();
		if (layers.length === 0) {
			document.addEventListener('keydown', onDocumentKeydown);
		}
		layers.push(layer);

		await nextTick();
		const panel = options.panel.value;
		if (active && panel && !panel.contains(document.activeElement)) {
			panel.focus({ preventScroll: true });
		}
	}

	function deactivate(): void {
		if (!active) {
			return;
		}
		active = false;
		releaseScroll?.();
		releaseScroll = null;
		const index = layers.indexOf(layer);
		if (index !== -1) {
			layers.splice(index, 1);
		}
		if (layers.length === 0) {
			document.removeEventListener('keydown', onDocumentKeydown);
		}

		const panel = options.panel.value;
		const current = document.activeElement;
		const focusIsInOverlay =
			!current || current === document.body || (panel ? panel.contains(current) : false);
		if (previouslyFocused?.isConnected && focusIsInOverlay) {
			previouslyFocused.focus({ preventScroll: true });
		}
		previouslyFocused = null;
	}

	watch(
		() => Boolean(toValue(options.open)),
		(isOpen) => {
			if (isOpen) {
				void activate();
			} else {
				deactivate();
			}
		},
		{ immediate: true },
	);

	onBeforeUnmount(deactivate);
}
