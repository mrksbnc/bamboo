import { describe, expect, it } from 'vitest';
import { scopeSelector, toComponentsCss } from './components-css.js';

const SCOPE = ":where([class^='bo-'],[class*=' bo-'],.bamboo)";

describe('scopeSelector', () => {
	it.each([
		['*', SCOPE],
		[':after', `${SCOPE}:after`],
		['*::before', `${SCOPE}::before`],
		['button', `button${SCOPE}`],
		['::placeholder', `${SCOPE}::placeholder`],
		['input:where([type=button])', `input:where([type=button])${SCOPE}`],
	])('limits %s to Bamboo elements', (selector, expected) => {
		expect(scopeSelector(selector)).toBe(expected);
	});

	it.each(['html', ':host', '::backdrop'])('drops %s', (selector) => {
		expect(scopeSelector(selector)).toBeUndefined();
	});
});

describe('toComponentsCss', () => {
	it('keeps the tokens and the component styles', () => {
		const css =
			'@layer base{:root{--bo-radius:1px}.dark{--bo-radius:2px}}@layer components{.bo-card{color:red}}';
		expect(toComponentsCss(css)).toBe(css);
	});

	it('limits the reset and the reduced motion rules', () => {
		expect(
			toComponentsCss(
				'@layer base{html{color:red}*,:after{margin:0}}@media (prefers-reduced-motion:reduce){*{transition-duration:0s}}',
			),
		).toBe(
			`@layer base{${SCOPE},${SCOPE}:after{margin:0}}@media (prefers-reduced-motion:reduce){${SCOPE}{transition-duration:0s}}`,
		);
	});

	it('keeps only the utilities that components use', () => {
		expect(
			toComponentsCss(
				'@layer utilities{.sr-only{width:1px}.p-4{padding:1rem}.cursor-help{cursor:help}}',
			),
		).toBe('@layer utilities{.sr-only{width:1px}.cursor-help{cursor:help}}');
	});
});
