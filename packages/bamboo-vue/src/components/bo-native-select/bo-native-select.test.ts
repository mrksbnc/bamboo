import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoNativeSelect from '#/components/bo-native-select/bo-native-select.vue';

const options = [
	{ value: 1, label: 'One' },
	{ value: 2, label: 'Two' },
	{ value: 3, label: 'Three', disabled: true },
];

describe('BoNativeSelect', () => {
	it('renders the options and a hidden placeholder', () => {
		const wrapper = mount(BoNativeSelect, { props: { options, placeholder: 'Pick one' } });
		const items = wrapper.findAll('option');
		expect(items).toHaveLength(4);
		expect(items[0]!.attributes('hidden')).toBeDefined();
		expect(items[3]!.attributes('disabled')).toBeDefined();
		expect(wrapper.find('select').classes()).toContain('bo-native-select__field--placeholder');
	});

	it('writes the original option value to the model', async () => {
		const wrapper = mount(BoNativeSelect, { props: { options } });
		await wrapper.find('select').setValue('2');
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2]);
	});

	it('selects the option that matches the model', () => {
		const wrapper = mount(BoNativeSelect, { props: { options, modelValue: 2 } });
		expect((wrapper.find('select').element as HTMLSelectElement).selectedIndex).toBe(1);
	});

	it('renders slot options, label, size and invalid state', () => {
		const wrapper = mount(BoNativeSelect, {
			props: { id: 'fruit', label: 'Fruit', size: 'sm', error: 'Required.' },
			slots: { default: '<option value="apple">Apple</option>' },
		});
		const select = wrapper.find('select');
		expect(wrapper.find('label').attributes('for')).toBe('fruit');
		expect(select.classes()).toContain('bo-native-select__field--sm');
		expect(select.attributes('aria-invalid')).toBe('true');
		expect(select.attributes('aria-describedby')).toBe('fruit-helper');
		expect(wrapper.find('.bo-native-select__error').text()).toBe('Required.');
		expect(wrapper.find('option').text()).toBe('Apple');
	});
});
