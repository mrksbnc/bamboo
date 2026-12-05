import type { BoPopoverPlacement } from '@workspace/bamboo-core';
import { describe, expect, it } from 'vitest';
import { getFloatingPosition } from '#/composables/internal/floating.js';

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
