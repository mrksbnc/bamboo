import type { Icon } from '@workspace/bamboo-core';
import { shallowReactive } from 'vue';
import { ICON_SOURCE } from '#/components/bo-icon/icon-source.js';

const registeredIcons = /* @__PURE__ */ shallowReactive(new Map<Icon, string>());

/**
 * Makes icons available to every component that renders an icon by its name.
 * A registered icon replaces the icon with the same name.
 *
 * Components render the source as HTML, so register only SVG that you trust.
 *
 * @param icons - The SVG source of each icon, by icon name.
 */
export function registerIcons(icons: Partial<Record<Icon, string>>): void {
	for (const [name, source] of Object.entries(icons)) {
		registeredIcons.set(name as Icon, source);
	}
}

/**
 * Returns the SVG source of an icon, or an empty string if the icon isn't
 * available.
 */
export function resolveIcon(name: Icon): string {
	return registeredIcons.get(name) ?? ICON_SOURCE[name] ?? '';
}
