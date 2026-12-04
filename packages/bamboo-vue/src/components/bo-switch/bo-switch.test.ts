import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import BoSwitch from '#/components/bo-switch/bo-switch.vue';

describe('BoSwitch', () => {
	it('renders a switch with an accessible state', () => {
		const wrapper = mount(BoSwitch, { props: { label: 'Notifications' } });
		const control = wrapper.find('button[role="switch"]');

		expect(control.exists()).toBe(true);
		expect(control.attributes('aria-checked')).toBe('false');
		expect(wrapper.text()).toContain('Notifications');
	});

	it('toggles its model', async () => {
		const wrapper = mount(BoSwitch);

		await wrapper.find('button').trigger('click');

		expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
	});

	it('uses its default value and custom track color', () => {
		const wrapper = mount(BoSwitch, {
			props: { defaultValue: true, customColor: '#123456' },
		});
		const control = wrapper.find('button');

		expect(control.attributes('aria-checked')).toBe('true');
		expect((control.element as HTMLButtonElement).style.backgroundColor).toBe('rgb(18, 52, 86)');
	});

	it('supports separate checked and thumb colors', () => {
		const wrapper = mount(BoSwitch, {
			props: {
				modelValue: true,
				customColor: { checkedBackground: '#123456', checkedThumb: '#ffffff' },
			},
		});

		expect((wrapper.find('button').element as HTMLButtonElement).style.backgroundColor).toBe(
			'rgb(18, 52, 86)',
		);
		expect((wrapper.find('span').element as HTMLSpanElement).style.backgroundColor).toBe(
			'rgb(255, 255, 255)',
		);
	});

	it('does not toggle when disabled', async () => {
		const wrapper = mount(BoSwitch, { props: { disabled: true } });

		await wrapper.find('button').trigger('click');

		expect(wrapper.emitted('update:modelValue')).toBeUndefined();
	});

	it('renders a one-way model-value written in kebab case as checked', () => {
		const Parent = defineComponent({
			render: () => h(BoSwitch, { 'model-value': true, label: 'Wi-Fi' }),
		});
		const wrapper = mount(Parent);

		expect(wrapper.find('button').attributes('aria-checked')).toBe('true');
		expect(wrapper.find('button').attributes('data-state')).toBe('checked');
	});

	it('keeps a one-way model-value controlled', async () => {
		const wrapper = mount(BoSwitch, { props: { modelValue: true } });

		await wrapper.find('button').trigger('click');

		expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
		expect(wrapper.find('button').attributes('aria-checked')).toBe('true');
	});

	it('follows model-value changes from the parent', async () => {
		const wrapper = mount(BoSwitch, { props: { modelValue: false } });

		await wrapper.setProps({ modelValue: true });

		expect(wrapper.find('button').attributes('aria-checked')).toBe('true');
	});

	it('labels the control with a native label', () => {
		const wrapper = mount(BoSwitch, {
			props: { id: 'wifi', label: 'Wi-Fi', description: 'Connect automatically' },
		});
		const label = wrapper.find('label');

		expect(label.attributes('for')).toBe('wifi');
		expect(wrapper.find('button').attributes('aria-labelledby')).toBe('wifi-label');
		expect(wrapper.find('button').attributes('aria-describedby')).toBe('wifi-description');
	});

	it('applies a string custom color to the checked track only', () => {
		const wrapper = mount(BoSwitch, { props: { modelValue: false, customColor: '#123456' } });

		expect((wrapper.find('button').element as HTMLButtonElement).style.backgroundColor).toBe('');
	});

	it('exposes its size to the styles', () => {
		expect(mount(BoSwitch).attributes('data-size')).toBe('default');
		expect(mount(BoSwitch, { props: { size: 'sm' } }).attributes('data-size')).toBe('sm');
	});
});
