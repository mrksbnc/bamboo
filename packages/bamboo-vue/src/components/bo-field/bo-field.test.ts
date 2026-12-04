import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { BoField, BoFieldSeparator, BoFieldSet } from '#/components/bo-field/index.js';

interface ControlProps {
	id: string;
	ariaDescribedBy?: string;
	ariaInvalid?: 'true';
	disabled: boolean;
}

function mountField(props: Record<string, unknown>) {
	return mount(BoField, {
		props: { id: 'name', ...props },
		slots: {
			default: (control: ControlProps) =>
				h('input', {
					id: control.id,
					disabled: control.disabled,
					'aria-describedby': control.ariaDescribedBy,
					'aria-invalid': control.ariaInvalid,
				}),
		},
	});
}

describe('BoField', () => {
	it('connects the label, the description and the error to the control', () => {
		const wrapper = mountField({
			label: 'Name',
			description: 'Shown to others.',
			error: 'Required.',
		});
		const input = wrapper.get('input');
		expect(wrapper.get('label').attributes('for')).toBe(input.attributes('id'));
		expect(input.attributes('aria-describedby')).toBe('name-description name-error');
		expect(input.attributes('aria-invalid')).toBe('true');
		expect(wrapper.get('[role="alert"]').text()).toBe('Required.');
		expect(wrapper.attributes('data-invalid')).toBe('true');
	});

	it('describes the control with nothing when there is no text', () => {
		const wrapper = mountField({ label: 'Name' });
		expect(wrapper.get('input').attributes('aria-describedby')).toBeUndefined();
		expect(wrapper.get('input').attributes('aria-invalid')).toBeUndefined();
		expect(wrapper.find('[role="alert"]').exists()).toBe(false);
	});

	it('lists several errors once each and ignores empty ones', () => {
		const wrapper = mountField({ error: ['Too short.', '', 'Needs a number.', 'Too short.'] });
		expect(wrapper.findAll('li').map((item) => item.text())).toEqual([
			'Too short.',
			'Needs a number.',
		]);
		expect(
			mountField({ error: ['', ''] })
				.find('[role="alert"]')
				.exists(),
		).toBe(false);
	});

	it('passes the disabled state to the control', () => {
		const wrapper = mountField({ label: 'Name', disabled: true });
		expect(wrapper.get('input').attributes('disabled')).toBeDefined();
		expect(wrapper.attributes('data-disabled')).toBe('true');
	});

	it('applies the orientation and the control position', () => {
		const wrapper = mountField({ orientation: 'horizontal', controlPosition: 'start' });
		expect(wrapper.classes()).toContain('bo-field--horizontal');
		expect(wrapper.classes()).toContain('bo-field--control-start');
	});
});

describe('BoFieldSet', () => {
	it('names the group with the legend and describes it', () => {
		const wrapper = mount(BoFieldSet, {
			props: { id: 'address', legend: 'Address', description: 'For deliveries.', disabled: true },
		});
		expect(wrapper.get('legend').text()).toBe('Address');
		expect(wrapper.attributes('aria-describedby')).toBe('address-description');
		expect(wrapper.attributes('disabled')).toBeDefined();
	});
});

describe('BoFieldSeparator', () => {
	it('is a separator only without text', () => {
		expect(mount(BoFieldSeparator).attributes('role')).toBe('separator');
		const wrapper = mount(BoFieldSeparator, { props: { label: 'Or' } });
		expect(wrapper.attributes('role')).toBeUndefined();
		expect(wrapper.text()).toBe('Or');
	});
});
