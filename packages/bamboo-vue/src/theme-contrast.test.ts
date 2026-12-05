// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

type Rgb = readonly [number, number, number];
type Mode = 'light' | 'dark';

/** A colour pair that components render, with the WCAG ratio it must reach. */
interface ContrastCase {
	readonly name: string;
	readonly foreground: string;
	readonly background: string;
	/** The opacity of the background token over the backdrop, such as 0.6 for `bg-bo-destructive/60`. */
	readonly backgroundAlpha?: number;
	/** The surface under a translucent background. Defaults to `background`, the page. */
	readonly backdrop?: string;
	readonly minimum: number;
}

const TEXT = 4.5;
const NON_TEXT = 3;

const css = readFileSync(new URL('./lib.css', import.meta.url), 'utf8');

/** Reads the opaque `--bo-*` OKLCH tokens of the rule that opens with `selector` on its own line. */
function readTokens(selector: string): Map<string, Rgb> {
	const opening = new RegExp(`^\\s*${selector.replace('.', '\\.')} \\{$`, 'm').exec(css);
	if (!opening) throw new Error(`lib.css has no ${selector} rule`);
	const block = css.slice(opening.index, css.indexOf('}', opening.index));
	const tokens = new Map<string, Rgb>();
	const declaration = /--bo-([a-z0-9-]+):\s*oklch\(([\d.]+) ([\d.]+) ([\d.]+)\);/g;

	for (const [, name = '', lightness, chroma, hue] of block.matchAll(declaration)) {
		tokens.set(name, oklchToSrgb(Number(lightness), Number(chroma), Number(hue)));
	}

	return tokens;
}

/** Applies the sRGB transfer function to one linear channel, clamped to the gamut. */
function encode(channel: number): number {
	const clamped = Math.min(1, Math.max(0, channel));
	return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055;
}

/** Removes the sRGB transfer function from one gamma-encoded channel. */
function decode(channel: number): number {
	return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

/** Converts an OKLCH colour to gamma-encoded sRGB channels between 0 and 1. */
function oklchToSrgb(lightness: number, chroma: number, hue: number): Rgb {
	const radians = (hue * Math.PI) / 180;
	const a = chroma * Math.cos(radians);
	const b = chroma * Math.sin(radians);
	const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		encode(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
		encode(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
		encode(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
	];
}

/** Composites `color` at `alpha` over `backdrop`, as the browser does in sRGB. */
function composite([red, green, blue]: Rgb, alpha: number, [r, g, b]: Rgb): Rgb {
	const mix = (top: number, bottom: number): number => top * alpha + bottom * (1 - alpha);
	return [mix(red, r), mix(green, g), mix(blue, b)];
}

function relativeLuminance([red, green, blue]: Rgb): number {
	return 0.2126 * decode(red) + 0.7152 * decode(green) + 0.0722 * decode(blue);
}

function contrastRatio(first: Rgb, second: Rgb): number {
	const lighter = Math.max(relativeLuminance(first), relativeLuminance(second));
	const darker = Math.min(relativeLuminance(first), relativeLuminance(second));
	return (lighter + 0.05) / (darker + 0.05);
}

const lightTokens = readTokens(':root');
const tokensByMode: Record<Mode, Map<string, Rgb>> = {
	light: lightTokens,
	dark: new Map([...lightTokens, ...readTokens('.dark')]),
};

const sharedCases: ContrastCase[] = [
	{ name: 'text on the page', foreground: 'foreground', background: 'background', minimum: TEXT },
	{ name: 'text on a card', foreground: 'card-foreground', background: 'card', minimum: TEXT },
	{
		name: 'text on a popover',
		foreground: 'popover-foreground',
		background: 'popover',
		minimum: TEXT,
	},
	{
		name: 'muted text on the page',
		foreground: 'muted-foreground',
		background: 'background',
		minimum: TEXT,
	},
	{
		name: 'secondary fill text',
		foreground: 'secondary-foreground',
		background: 'secondary',
		minimum: TEXT,
	},
	{
		name: 'accent fill text',
		foreground: 'accent-foreground',
		background: 'accent',
		minimum: TEXT,
	},
	{
		name: 'warning fill text',
		foreground: 'warning-foreground',
		background: 'warning',
		minimum: TEXT,
	},
	{
		name: 'primary text on the page',
		foreground: 'primary',
		background: 'background',
		minimum: TEXT,
	},
	{ name: 'primary text on a card', foreground: 'primary', background: 'card', minimum: TEXT },
	{
		name: 'destructive text on a card',
		foreground: 'destructive',
		background: 'card',
		minimum: TEXT,
	},
	{
		name: 'destructive text on a popover',
		foreground: 'destructive',
		background: 'popover',
		minimum: TEXT,
	},
	{
		name: 'focus outline on the page',
		foreground: 'ring',
		background: 'background',
		minimum: NON_TEXT,
	},
];

/** The filled colors with a white label, and the opacity their fills use in dark mode. */
const fills = [
	{ name: 'primary', darkAlpha: 0.8 },
	{ name: 'success', darkAlpha: 0.6 },
	{ name: 'destructive', darkAlpha: 0.6 },
] as const;

const casesByMode: Record<Mode, ContrastCase[]> = {
	light: [
		...sharedCases,
		...fills.map(({ name }) => ({
			name: `${name} fill text`,
			foreground: `${name}-foreground`,
			background: name,
			minimum: TEXT,
		})),
	],
	dark: [
		...sharedCases,
		// Dark mode draws the fills translucent, such as `dark:bg-bo-primary/80`, over the page or a card.
		...fills.flatMap(({ name, darkAlpha }) =>
			['background', 'card'].map((backdrop) => ({
				name: `${name} fill text over the ${backdrop === 'card' ? 'card' : 'page'}`,
				foreground: `${name}-foreground`,
				background: name,
				backgroundAlpha: darkAlpha,
				backdrop,
				minimum: TEXT,
			})),
		),
	],
};

describe('theme contrast', () => {
	for (const mode of ['light', 'dark'] as const) {
		const tokens = tokensByMode[mode];
		const token = (name: string): Rgb => {
			const color = tokens.get(name);
			if (!color) throw new Error(`lib.css has no opaque --bo-${name} token in ${mode} mode`);
			return color;
		};

		describe(`${mode} mode`, () => {
			it.each(casesByMode[mode])(
				'$name reaches $minimum:1',
				({ foreground, background, backgroundAlpha = 1, backdrop = 'background', minimum }) => {
					const surface = composite(token(background), backgroundAlpha, token(backdrop));
					expect(contrastRatio(token(foreground), surface)).toBeGreaterThanOrEqual(minimum);
				},
			);
		});
	}
});
