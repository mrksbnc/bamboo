import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoLabel from '#/components/bo-label/bo-label.vue';

describe('BoLabel', () => {
	it('places the required marker directly after the text', () => {
		const wrapper = mount(BoLabel, { props: { required: true }, slots: { default: 'Email' } });
		expect(wrapper.text()).toBe('Email*');
		expect(wrapper.find('.bo-label__required').attributes('aria-hidden')).toBe('true');
	});

	it('associates with a control and dims when disabled', () => {
		const wrapper = mount(BoLabel, {
			props: { for: 'email', disabled: true },
			slots: { default: 'Email' },
		});
		expect(wrapper.attributes('for')).toBe('email');
		expect(wrapper.classes()).toContain('bo-label--disabled');
	});
});
