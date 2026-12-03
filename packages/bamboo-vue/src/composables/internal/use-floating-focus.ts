import { nextTick, toValue, watch, type MaybeRefOrGetter } from 'vue';

/** The options of {@link useFloatingFocus}. */
export interface UseFloatingFocusOptions {
	/** If `true`, the content is visible. */
	open: MaybeRefOrGetter<boolean | undefined>;
	/** The floating content. */
	content: MaybeRefOrGetter<HTMLElement | null | undefined>;
	/** Returns the element that takes focus when the content opens. The default is the content. */
	initialFocus?: (content: HTMLElement) => HTMLElement | null | undefined;
	/**
	 * Returns the element that takes focus when the content closes. The default is the element that
	 * had focus before the content opened.
	 */
	returnFocus?: () => HTMLElement | null | undefined;
}

/**
 * Moves focus into floating content when it opens, and back when it closes. Focus moves back only if
 * it's still inside the content, so that a press on another control keeps the focus there.
 *
 * Use `useOverlay` for modal content, which also traps focus.
 */
export function useFloatingFocus(options: UseFloatingFocusOptions): void {
	let previousFocus: HTMLElement | null = null;

	watch(
		() => !!toValue(options.open),
		(isOpen) => {
			if (isOpen) {
				previousFocus = document.activeElement as HTMLElement | null;
				void nextTick(() => {
					const content = toValue(options.content);
					const target = content && (options.initialFocus?.(content) ?? content);
					target?.focus({ preventScroll: true });
				});
			} else if (toValue(options.content)?.contains(document.activeElement)) {
				const target = options.returnFocus ? options.returnFocus() : previousFocus;
				target?.focus({ preventScroll: true });
			}
		},
	);
}
