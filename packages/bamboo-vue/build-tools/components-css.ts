import postcss, { type AtRule, type Container, type Rule } from 'postcss';

/** Matches the elements that Bamboo renders, with no specificity of its own. */
const SCOPE = ":where([class^='bo-'],[class*=' bo-'],.bamboo)";

/** The utilities that component templates and props use. */
const USED_UTILITY = /^\.(sr-only|truncate|cursor-[a-z-]+)$/;

/** Splits a selector list at the commas outside brackets. */
function splitSelectors(selector: string): string[] {
	return postcss.list.comma(selector);
}

/** Limits one selector of the CSS reset to Bamboo elements. Returns `undefined` to drop it. */
export function scopeSelector(selector: string): string | undefined {
	const trimmed = selector.trim();
	if (trimmed === 'html' || trimmed === ':host' || trimmed.includes('::backdrop')) {
		return undefined;
	}
	if (trimmed.startsWith('*')) return SCOPE + trimmed.slice(1);
	const pseudoElement = /^(.*?)(::?(?:before|after)|::[\w-]+)$/.exec(trimmed);
	if (pseudoElement) return `${pseudoElement[1]}${SCOPE}${pseudoElement[2]}`;
	// The last compound is the styled element, such as `option` in `select option`.
	return `${trimmed}${SCOPE}`;
}

function isTokenRule(rule: Rule): boolean {
	return /^(:root|\.dark)/.test(rule.selector);
}

function scopeRules(container: Container): void {
	container.walkRules((rule) => {
		if (isTokenRule(rule)) return;
		const selectors = splitSelectors(rule.selector).map(scopeSelector).filter(Boolean);
		if (selectors.length === 0) rule.remove();
		else rule.selector = selectors.join(',');
	});
}

function isGlobalMotionRule(atRule: AtRule): boolean {
	return (
		atRule.name === 'media' &&
		atRule.params.includes('prefers-reduced-motion') &&
		atRule.some((node) => node.type === 'rule' && node.selector.startsWith('*'))
	);
}

/**
 * Returns the library stylesheet without its global effects, for apps that have
 * their own base styles. The CSS reset and the reduced motion rules apply to the
 * elements that Bamboo renders only, and the unused utilities are removed.
 *
 * @param source - The content of `lib.css`.
 */
export function toComponentsCss(source: string): string {
	const root = postcss.parse(source);
	root.walkAtRules((atRule) => {
		if (atRule.parent !== root) return;
		if (isGlobalMotionRule(atRule) || (atRule.name === 'layer' && atRule.params === 'base')) {
			scopeRules(atRule);
		}
		if (atRule.name === 'layer' && atRule.params === 'utilities') {
			for (const node of [...(atRule.nodes ?? [])]) {
				if (node.type !== 'rule' || !USED_UTILITY.test(node.selector)) node.remove();
			}
		}
	});
	return root.toString();
}
