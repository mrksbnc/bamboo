/** An arrow key that moves focus or a value along one axis. */
export type ArrowKey = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown';

/** The arrow keys that move to the previous and the next item of a list. */
export interface ArrowKeys {
	readonly previous: ArrowKey;
	readonly next: ArrowKey;
}

/** Whether `element` lays out text from right to left, as `dir="rtl"` on it or an ancestor does. */
export function isRtl(element: Element | null | undefined): boolean {
	return !!element && getComputedStyle(element).direction === 'rtl';
}

/**
 * Returns the arrow keys that move through a list of items inside `element`.
 *
 * A horizontal list follows the text direction, so in right-to-left text `ArrowLeft` moves to the
 * next item and `ArrowRight` to the previous one. A vertical list always uses `ArrowUp` and
 * `ArrowDown`.
 *
 * @param element - An element inside the list, which gives the text direction.
 * @param orientation - The axis that the items are laid out along.
 */
export function getArrowKeys(
	element: Element | null | undefined,
	orientation: 'horizontal' | 'vertical' = 'horizontal',
): ArrowKeys {
	if (orientation === 'vertical') {
		return { previous: 'ArrowUp', next: 'ArrowDown' };
	}
	return isRtl(element)
		? { previous: 'ArrowRight', next: 'ArrowLeft' }
		: { previous: 'ArrowLeft', next: 'ArrowRight' };
}
