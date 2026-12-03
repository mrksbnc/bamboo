import { mount } from '@vue/test-utils';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { type Component, nextTick } from 'vue';

const fixtures = import.meta.glob<{ default: Component }>('./fixtures/*.vue', { eager: true });

// The last digits of trigonometric results differ between operating systems.
function roundDecimals(html: string): string {
	return html.replace(/-?\d+\.\d{4,}/g, (value) => String(Number(Number(value).toFixed(3))));
}

describe('fixture markup', () => {
	beforeAll(() => {
		vi.useFakeTimers({ now: new Date('2026-03-18T10:00:00Z'), toFake: ['Date'] });
	});

	afterAll(() => {
		vi.useRealTimers();
	});

	for (const [path, module] of Object.entries(fixtures)) {
		const name = path.replace(/^\.\/fixtures\/|\.vue$/g, '');

		// One file per fixture keeps snapshot changes reviewable next to the component change.
		it(`renders ${name}`, async () => {
			const wrapper = mount(module.default, { attachTo: document.body });
			await nextTick();
			await expect(roundDecimals(wrapper.html())).toMatchFileSnapshot(
				`./__snapshots__/${name}.html`,
			);
			wrapper.unmount();
		});
	}
});
