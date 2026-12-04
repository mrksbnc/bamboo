import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import BoSelectOption from '#/components/bo-select/bo-select-option.vue';
import BoSelect from '#/components/bo-select/bo-select.vue';

const options = [
	{ value: 'one', label: 'One' },
	{ value: 'two', label: 'Two' },
];

describe('BoSelect', () => {
	it('renders an accessible combobox with generated identity', () => {
		const wrapper = mount(BoSelect, { props: { options, label: 'Choice' } });
		const trigger = wrapper.find('button[role="combobox"]');

		expect(trigger.attributes('id')).toMatch(/^select-/);
		expect(trigger.attributes('aria-haspopup')).toBe('listbox');
		expect(trigger.attributes('aria-expanded')).toBe('false');
		expect(wrapper.find('label').attributes('for')).toBe(trigger.attributes('id'));
		expect(wrapper.text()).toContain('Choice');
	});

	it('renders the trigger as a plain button, not a Bamboo button', () => {
		const wrapper = mount(BoSelect, { props: { options } });
		const trigger = wrapper.find('button[role="combobox"]');

		expect(trigger.classes()).toContain('bo-select__trigger');
		expect(trigger.classes()).toContain('bo-select__trigger--default');
		expect(trigger.classes().some((name) => name.startsWith('bo-button'))).toBe(false);
		expect(trigger.attributes('data-placeholder')).toBe('');
		expect(wrapper.find('.bo-select__placeholder').text()).toBe('Select an option');
	});

	it('selects an option and updates its model', async () => {
		const wrapper = mount(BoSelect, { props: { options } });

		await wrapper.find('button[role="combobox"]').trigger('click');
		await wrapper.findAll('[role="option"]')[1]!.trigger('click');

		expect(wrapper.emitted('update:modelValue')).toEqual([['two']]);
		expect(wrapper.emitted('update:open')).toEqual([[true], [false]]);
	});

	it('opens and highlights options with the keyboard', async () => {
		const wrapper = mount(BoSelect, { props: { options } });
		const trigger = wrapper.find('button[role="combobox"]');

		await trigger.trigger('keydown', { key: 'ArrowDown' });
		await wrapper.vm.$nextTick();
		await trigger.trigger('keydown', { key: 'ArrowDown' });

		expect(wrapper.find('[role="listbox"]').isVisible()).toBe(true);
		expect(trigger.attributes('aria-activedescendant')).toContain('option-1');
		expect(wrapper.find('[data-highlighted]').text()).toBe('Two');
	});

	it('skips disabled options and closes with Escape', async () => {
		const wrapper = mount(BoSelect, {
			props: {
				options: [
					{ value: 'a', label: 'A' },
					{ value: 'b', label: 'B', disabled: true },
					{ value: 'c', label: 'C' },
				],
			},
		});
		const trigger = wrapper.find('button[role="combobox"]');

		await trigger.trigger('keydown', { key: 'Enter' });
		await wrapper.vm.$nextTick();
		await trigger.trigger('keydown', { key: 'ArrowDown' });
		expect(wrapper.find('[data-highlighted]').text()).toBe('C');

		await trigger.trigger('keydown', { key: 'Enter' });
		expect(wrapper.emitted('update:modelValue')).toEqual([['c']]);

		await trigger.trigger('keydown', { key: 'ArrowDown' });
		await trigger.trigger('keydown', { key: 'Escape' });
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
	});

	it('opens and closes through the open prop', async () => {
		const wrapper = mount(BoSelect, { props: { options, open: true } });

		expect(wrapper.find('[role="listbox"]').isVisible()).toBe(true);
		expect(wrapper.find('button').attributes('aria-expanded')).toBe('true');

		await wrapper.setProps({ open: false });

		expect(wrapper.find('[role="listbox"]').attributes('style')).toContain('display: none');
		expect(wrapper.find('button').attributes('aria-expanded')).toBe('false');
	});

	it('shows the label of a selected slot option while it is closed', async () => {
		const wrapper = mount(BoSelect, {
			props: { modelValue: 'pro' },
			slots: {
				default: () => [
					h(BoSelectOption, { value: 'free', label: 'Free' }),
					h(BoSelectOption, { value: 'pro', label: 'Pro' }),
				],
			},
		});
		await wrapper.vm.$nextTick();

		expect(wrapper.find('.bo-select__trigger-content').text()).toBe('Pro');
		expect(wrapper.find('button').attributes('data-placeholder')).toBeUndefined();
	});

	it('selects a slot option', async () => {
		const wrapper = mount(BoSelect, {
			slots: {
				default: () => [
					h(BoSelectOption, { value: 'free', label: 'Free' }),
					h(BoSelectOption, { value: 'pro', label: 'Pro' }),
				],
			},
		});

		await wrapper.find('button').trigger('click');
		await wrapper.findAll('[role="option"]')[1]!.trigger('click');

		expect(wrapper.emitted('update:modelValue')).toEqual([['pro']]);
	});

	it('marks the trigger as invalid and describes it with the error', () => {
		const wrapper = mount(BoSelect, {
			props: {
				id: 'fruit',
				options,
				error: 'Choose a fruit',
				description: 'Shown on your profile',
			},
		});
		const trigger = wrapper.find('button');

		expect(trigger.attributes('aria-invalid')).toBe('true');
		expect(trigger.attributes('aria-describedby')).toBe('fruit-description fruit-helper');
	});

	it('shows a required marker and submits the value with a hidden input', () => {
		const wrapper = mount(BoSelect, {
			props: { options, label: 'Fruit', required: true, name: 'fruit', modelValue: 'two' },
		});

		expect(wrapper.find('.bo-select__required').text()).toBe('*');
		expect(wrapper.find('input[type="hidden"]').attributes('name')).toBe('fruit');
		expect((wrapper.find('input[type="hidden"]').element as HTMLInputElement).value).toBe('two');
	});

	it('does not open while disabled', async () => {
		const wrapper = mount(BoSelect, { props: { options, disabled: true } });

		await wrapper.find('button').trigger('keydown', { key: 'ArrowDown' });

		expect(wrapper.emitted('update:open')).toBeUndefined();
	});
});
