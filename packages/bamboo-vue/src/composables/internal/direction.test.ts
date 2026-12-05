import { afterEach, describe, expect, it } from 'vitest';
import { getArrowKeys, isRtl } from '#/composables/internal/direction.js';

/** Returns a button inside a container that sets `direction`, attached to the document. */
function buttonIn(direction?: 'ltr' | 'rtl'): HTMLButtonElement {
	const container = document.createElement('div');
	if (direction) {
		container.style.direction = direction;
	}
	const button = document.createElement('button');
	container.append(button);
	document.body.append(container);
	return button;
}

afterEach(() => {
	document.body.replaceChildren();
});

describe('isRtl', () => {
	it('reads the direction that the element inherits', () => {
		expect(isRtl(buttonIn('rtl'))).toBe(true);
		expect(isRtl(buttonIn('ltr'))).toBe(false);
		expect(isRtl(buttonIn())).toBe(false);
	});

	it('treats a missing element as left to right', () => {
		expect(isRtl(null)).toBe(false);
		expect(isRtl(undefined)).toBe(false);
	});
});

describe('getArrowKeys', () => {
	it('moves forward with ArrowRight in left-to-right text', () => {
		expect(getArrowKeys(buttonIn())).toEqual({ previous: 'ArrowLeft', next: 'ArrowRight' });
	});

	it('moves forward with ArrowLeft in right-to-left text', () => {
		expect(getArrowKeys(buttonIn('rtl'))).toEqual({ previous: 'ArrowRight', next: 'ArrowLeft' });
	});

	it('uses ArrowUp and ArrowDown for a vertical list in either direction', () => {
		const vertical = { previous: 'ArrowUp', next: 'ArrowDown' };
		expect(getArrowKeys(buttonIn(), 'vertical')).toEqual(vertical);
		expect(getArrowKeys(buttonIn('rtl'), 'vertical')).toEqual(vertical);
	});
});
