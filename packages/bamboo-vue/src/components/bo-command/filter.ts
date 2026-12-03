/** Lowercases the text and removes its accents, so that `Ångström` is found by `angstrom`. */
function normalize(text: string): string {
	return text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase();
}

/** Matches an item if its value and its keywords contain every word of the search text. */
export function matchesSearch(value: string, search: string, keywords: string[]): boolean {
	const text = normalize([value, ...keywords].join(' '));
	return normalize(search)
		.split(/\s+/)
		.every((word) => text.includes(word));
}
