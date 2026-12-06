import type { BoPopoverPlacement } from '@workspace/bamboo-core';
import { describe, expect, it } from 'vitest';
import { getArrowOffset, getFloatingPosition } from '#/composables/internal/floating.js';

/** A trigger of 100 by 40 pixels at (400, 300), and content of 200 by 100 pixels. */
function place(placement: BoPopoverPlacement, rtl?: boolean) {
	const trigger = new DOMRect(400, 300, 100, 40);
	const content = document.createElement('div');
	Object.defineProperty(content, 'offsetWidth', { value: 200 });
	Object.defineProperty(content, 'offsetHeight', { value: 100 });
	return getFloatingPosition(trigger, content, placement, 8, rtl);
}

describe('getFloatingPosition', () => {
	it('lines up the start of the content with the left edge of the trigger', () => {
		expect(place('bottom-start')).toEqual({ top: 348, left: 400 });
		expect(place('top-end')).toEqual({ top: 192, left: 300 });
	});

	it('mirrors start and end on the top and bottom sides in right-to-left text', () => {
		expect(place('bottom-start', true)).toEqual({ top: 348, left: 300 });
		expect(place('top-end', true)).toEqual({ top: 192, left: 400 });
	});

	it('keeps the left and right sides and the centre in right-to-left text', () => {
		expect(place('left-start', true)).toEqual(place('left-start'));
		expect(place('right', true)).toEqual(place('right'));
		expect(place('bottom', true)).toEqual({ top: 348, left: 350 });
	});
});

describe('getArrowOffset', () => {
	/** Content of 200 by 100 pixels, with a border of the given width. */
	function content(border = 0) {
		const element = document.createElement('div');
		Object.defineProperty(element, 'offsetWidth', { value: 200 });
		Object.defineProperty(element, 'offsetHeight', { value: 100 });
		Object.defineProperty(element, 'clientLeft', { value: border });
		Object.defineProperty(element, 'clientTop', { value: border });
		return element;
	}
	const trigger = new DOMRect(400, 300, 100, 40);

	it('points at the middle of the trigger', () => {
		expect(getArrowOffset(trigger, content(), { top: 240, left: 300 })).toEqual({ x: 150, y: 80 });
	});

	it('keeps 12 pixels from the corners of the content', () => {
		expect(getArrowOffset(trigger, content(), { top: 348, left: 400 })).toEqual({ x: 50, y: 12 });
		expect(getArrowOffset(trigger, content(), { top: 192, left: 260 })).toEqual({ x: 188, y: 88 });
	});

	it('measures from the padding edge, inside the border', () => {
		expect(getArrowOffset(trigger, content(1), { top: 240, left: 300 })).toEqual({ x: 149, y: 79 });
	});
});
