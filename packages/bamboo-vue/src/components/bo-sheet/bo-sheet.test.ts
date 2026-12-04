import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { BoButton } from '#/components/bo-button/index.js';
import BoSheet from '#/components/bo-sheet/bo-sheet.vue';
import { BoText } from '#/components/bo-text/index.js';

describe('BoSheet', () => {
	it('closes from its backdrop', async () => {
		const wrapper = mount(BoSheet, {
			props: { open: true, side: 'bottom' },
			global: { components: { BoButton, BoText } },
		});

		document.body
			.querySelector('.bo-sheet-backdrop')
			?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
		await nextTick();
		expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
		wrapper.unmount();
	});

	it.each(['top', 'bottom', 'left', 'right'] as const)('applies the %s side class', (side) => {
		const wrapper = mount(BoSheet, {
			props: { open: true, side, title: 'Sheet' },
			global: { components: { BoButton, BoText } },
		});

		expect(
			document.body
				.querySelector('[data-slot="sheet-content"]')
				?.classList.contains(`bo-sheet-panel--${side}`),
		).toBe(true);
		wrapper.unmount();
	});
});
