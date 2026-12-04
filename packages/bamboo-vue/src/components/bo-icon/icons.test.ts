import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { mount } from '@vue/test-utils';
import { BO_BUILT_IN_ICONS, BO_ICON_REGISTRY, type Icon } from '@workspace/bamboo-core';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import BoIcon from '#/components/bo-icon/bo-icon.vue';
import { registerIcons, resolveIcon } from '#/components/bo-icon/icons.js';

const COMPONENTS = join(import.meta.dirname, '..');

/** The icon names in the templates and in the maps from a variant to an icon. */
function iconNamesIn(source: string): string[] {
	const attributes = [...source.matchAll(/\sicon="([a-z0-9_]+)"/g)].map((match) => match[1]!);
	const expressions = [...source.matchAll(/:icon="([^"]*)"|^\s*\w+: ('[a-z_0-9]+'),$/gm)].flatMap(
		(match) => [...(match[1] ?? match[2]!).matchAll(/'([a-z0-9_]+)'/g)].map((name) => name[1]!),
	);
	return [...attributes, ...expressions].filter((name) => name in BO_ICON_REGISTRY);
}

describe('registerIcons', () => {
	it('replaces an icon everywhere it is rendered', async () => {
		const wrapper = mount(BoIcon, { props: { icon: 'zap' } });
		registerIcons({ zap: '<svg data-custom></svg>' });
		await nextTick();
		expect(wrapper.find('svg[data-custom]').exists()).toBe(true);
	});

	it('resolves an unknown icon to an empty string', () => {
		expect(resolveIcon('missing' as Icon)).toBe('');
	});
});

describe('BO_BUILT_IN_ICONS', () => {
	it('contains every icon that a component renders', () => {
		const used = readdirSync(COMPONENTS, { recursive: true, encoding: 'utf8' })
			.filter((file) => file.endsWith('.vue'))
			.flatMap((file) => iconNamesIn(readFileSync(join(COMPONENTS, file), 'utf8')));
		expect(used).toContain('chevron_down');
		expect(Object.keys(BO_BUILT_IN_ICONS)).toEqual(expect.arrayContaining([...new Set(used)]));
	});
});
