import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { h } from 'vue';
import { BoButton } from '#/components/bo-button/index.js';
import { BoInputGroup, BoInputGroupAddon } from '#/components/bo-input-group/index.js';
import { BoInput } from '#/components/bo-input/index.js';
import { BoTextarea } from '#/components/bo-textarea/index.js';

afterEach(() => {
	document.body.innerHTML = '';
});

function mountGroup(control: typeof BoInput | typeof BoTextarea) {
	return mount(BoInputGroup, {
		props: { ariaLabel: 'Search' },
		slots: {
			default: () => [
				h(BoInputGroupAddon, { align: 'inline-end' }, () => [
					h('span', { class: 'text' }, '12 results'),
					h(BoButton, null, () => 'Go'),
				]),
				h(control, { id: 'control' }),
			],
		},
		attachTo: document.body,
	});
}

describe('BoInputGroup', () => {
	it('is a named group', () => {
		const wrapper = mountGroup(BoInput);
		expect(wrapper.attributes('role')).toBe('group');
		expect(wrapper.attributes('aria-label')).toBe('Search');
	});

	it.each([BoInput, BoTextarea])('focuses the control on a click on the addon', async (control) => {
		const wrapper = mountGroup(control);
		await wrapper.get('.text').trigger('click');
		expect(document.activeElement?.id).toBe('control');
	});

	it('leaves the focus alone on a click on a button of the addon', async () => {
		const wrapper = mountGroup(BoInput);
		await wrapper.get('button').trigger('click');
		expect(document.activeElement?.id).not.toBe('control');
	});

	it('applies the alignment', () => {
		const addon = mountGroup(BoInput).getComponent(BoInputGroupAddon);
		expect(addon.classes()).toContain('bo-input-group__addon--inline-end');
		expect(addon.attributes('data-align')).toBe('inline-end');
	});
});
