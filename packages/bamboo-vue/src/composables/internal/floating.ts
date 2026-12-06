import type { BoPopoverPlacement } from '@workspace/bamboo-core';

/** The distance in pixels that floating content keeps from the edges of the viewport. */
const VIEWPORT_PADDING = 8;

/** A point in viewport coordinates. */
export interface FloatingPoint {
	top: number;
	left: number;
}

/**
 * Returns the layout size of an element. A running scale animation doesn't change it.
 *
 * @param element - The element to measure.
 */
export function getLayoutSize(element: HTMLElement): { width: number; height: number } {
	const rect = element.getBoundingClientRect();
	return {
		width: element.offsetWidth || rect.width,
		height: element.offsetHeight || rect.height,
	};
}

/**
 * Moves a point so that content of the given size stays inside the viewport.
 *
 * @param point - The preferred top-left corner of the content.
 * @param size - The size of the content.
 */
export function clampToViewport(
	point: FloatingPoint,
	size: { width: number; height: number },
): FloatingPoint {
	const maxTop = Math.max(VIEWPORT_PADDING, window.innerHeight - size.height - VIEWPORT_PADDING);
	const maxLeft = Math.max(VIEWPORT_PADDING, window.innerWidth - size.width - VIEWPORT_PADDING);
	return {
		top: Math.min(Math.max(VIEWPORT_PADDING, point.top), maxTop),
		left: Math.min(Math.max(VIEWPORT_PADDING, point.left), maxLeft),
	};
}

/**
 * Returns where floating content goes next to its trigger, in viewport coordinates.
 *
 * @param trigger - The box of the trigger.
 * @param element - The floating content.
 * @param placement - The side and the alignment relative to the trigger.
 * @param offset - The gap in pixels between the trigger and the content.
 * @param rtl - If `true`, the trigger is in right-to-left text, so `start` and `end` on the top
 * and bottom sides mean the right and the left edge. The left and right sides don't change.
 */
export function getFloatingPosition(
	trigger: DOMRect,
	element: HTMLElement,
	placement: BoPopoverPlacement,
	offset: number,
	rtl = false,
): FloatingPoint {
	const content = getLayoutSize(element);
	const [side, alignment] = placement.split('-') as [
		'top' | 'bottom' | 'left' | 'right',
		'start' | 'end' | undefined,
	];
	let top = trigger.top + (trigger.height - content.height) / 2;
	let left = trigger.left + (trigger.width - content.width) / 2;

	if (side === 'top' || side === 'bottom') {
		top = side === 'top' ? trigger.top - content.height - offset : trigger.bottom + offset;
		if (alignment) {
			const alignsLeft = (alignment === 'start') !== rtl;
			left = alignsLeft ? trigger.left : trigger.right - content.width;
		}
	} else {
		left = side === 'left' ? trigger.left - content.width - offset : trigger.right + offset;
		if (alignment) {
			top = alignment === 'start' ? trigger.top : trigger.bottom - content.height;
		}
	}

	return clampToViewport({ top, left }, content);
}

/** The distance in pixels that an arrow keeps from the corners of floating content. */
const ARROW_PADDING = 12;

/**
 * Returns where the middle of the trigger falls on floating content, measured from the padding edge
 * of the content. An arrow placed there points at the trigger, even when the content is aligned to
 * one end of the trigger or moved to stay inside the viewport.
 *
 * @param trigger - The box of the trigger.
 * @param element - The floating content.
 * @param point - The top-left corner of the content, in viewport coordinates.
 */
export function getArrowOffset(
	trigger: DOMRect,
	element: HTMLElement,
	point: FloatingPoint,
): { x: number; y: number } {
	const { width, height } = getLayoutSize(element);
	const clamp = (value: number, size: number): number =>
		Math.min(Math.max(value, ARROW_PADDING), Math.max(ARROW_PADDING, size - ARROW_PADDING));
	return {
		x: clamp(trigger.left + trigger.width / 2 - point.left, width) - element.clientLeft,
		y: clamp(trigger.top + trigger.height / 2 - point.top, height) - element.clientTop,
	};
}
