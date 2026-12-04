import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoCheckbox from '#/components/bo-checkbox/bo-checkbox.vue';

describe('BoCheckbox', () => {
	it('renders the native control with generated identity', () => {
		const wrapper = mount(BoCheckbox, { props: { label: 'Accept terms' } });
		const input = wrapper.find('input[type="checkbox"]');

		expect(input.attributes('id')).toMatch(/^checkbox-/);
		expect(input.attributes('data-testid')).toMatch(/^data-testid-checkbox-/);
		expect(wrapper.text()).toContain('Accept terms');
	});

	it('updates its model when checked', async () => {
		const wrapper = mount(BoCheckbox, { props: { modelValue: false } });

		await wrapper.find('input').setValue(true);

		expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
	});

	it('sets the native indeterminate state', () => {
		const wrapper = mount(BoCheckbox, { props: { indeterminate: true } });

		expect((wrapper.find('input').element as HTMLInputElement).indeterminate).toBe(true);
	});

	it('connects helper text to the input', () => {
		const wrapper = mount(BoCheckbox, { props: { error: 'Required' } });
		const input = wrapper.find('input');

		expect(input.attributes('aria-invalid')).toBe('true');
		expect(input.attributes('aria-describedby')).toBe(`${input.attributes('id')}-helper`);
		expect(wrapper.text()).toContain('Required');
	});

	it('shows a required marker after the label', () => {
		const wrapper = mount(BoCheckbox, { props: { label: 'Accept terms', required: true } });
		const marker = wrapper.find('.bo-checkbox__required');

		expect(marker.exists()).toBe(true);
		expect(marker.text()).toBe('*');
		expect(marker.attributes('aria-hidden')).toBe('true');
		expect(wrapper.find('input').attributes('required')).toBeDefined();
	});

	it('keeps the native indeterminate state in sync when the model changes', async () => {
		const wrapper = mount(BoCheckbox, {
			props: { modelValue: false, indeterminate: true },
		});
		const input = wrapper.find('input').element as HTMLInputElement;

		await wrapper.setProps({ modelValue: true });
		expect(input.indeterminate).toBe(true);
		expect(input.getAttribute('data-state')).toBe('indeterminate');

		await wrapper.setProps({ indeterminate: false });
		expect(input.indeterminate).toBe(false);
		expect(input.checked).toBe(true);
		expect(input.getAttribute('data-state')).toBe('checked');

		await wrapper.setProps({ indeterminate: true });
		expect(input.indeterminate).toBe(true);
	});

	it('clears the indeterminate state on click and emits it', async () => {
		const wrapper = mount(BoCheckbox, {
			props: {
				modelValue: false,
				indeterminate: true,
				'onUpdate:modelValue': (value: boolean) => wrapper.setProps({ modelValue: value }),
				'onUpdate:indeterminate': (value: boolean) => wrapper.setProps({ indeterminate: value }),
			},
		});
		const input = wrapper.find('input');

		await input.setValue(true);

		expect(wrapper.emitted('update:indeterminate')).toEqual([[false]]);
		expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
		expect((input.element as HTMLInputElement).indeterminate).toBe(false);
		expect(input.attributes('data-state')).toBe('checked');
	});

	it('restores the native state when a controlled parent rejects the change', async () => {
		const wrapper = mount(BoCheckbox, {
			props: { modelValue: false, 'onUpdate:modelValue': () => undefined },
		});
		const input = wrapper.find('input').element as HTMLInputElement;

		input.checked = true;
		input.dispatchEvent(new Event('change'));
		await wrapper.vm.$nextTick();
		await wrapper.vm.$nextTick();

		expect(input.checked).toBe(false);
	});

	it('merges an external description with the helper text', () => {
		const wrapper = mount(BoCheckbox, {
			props: { id: 'terms', hint: 'Read them first', ariaDescribedBy: 'policy' },
		});

		expect(wrapper.find('input').attributes('aria-describedby')).toBe('policy terms-helper');
	});

	it('puts the aria-label on the input only', () => {
		const wrapper = mount(BoCheckbox, { props: { ariaLabel: 'Select row' } });

		expect(wrapper.find('input').attributes('aria-label')).toBe('Select row');
		expect(wrapper.find('label').attributes('aria-label')).toBeUndefined();
	});
});
