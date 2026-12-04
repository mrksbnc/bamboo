import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { BoKbd, BoKbdGroup } from '#/components/bo-kbd/index.js';

describe('BoKbd', () => {
	it('renders a kbd element with its content', () => {
		const wrapper = mount(BoKbd, { props: { id: 'save-key' }, slots: { default: 'Esc' } });
		expect(wrapper.element.tagName).toBe('KBD');
		expect(wrapper.attributes('id')).toBe('save-key');
		expect(wrapper.text()).toBe('Esc');
	});

	it('nests the keys of a shortcut in one kbd element', () => {
		const wrapper = mount(BoKbdGroup, {
			slots: { default: () => [h(BoKbd, () => 'Ctrl'), h(BoKbd, () => 'K')] },
		});
		expect(wrapper.element.tagName).toBe('KBD');
		expect(wrapper.findAll('kbd.bo-kbd').map((key) => key.text())).toEqual(['Ctrl', 'K']);
	});
});
