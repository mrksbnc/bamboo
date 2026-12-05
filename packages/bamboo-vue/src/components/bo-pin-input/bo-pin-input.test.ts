import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoPinInput from '#/components/bo-pin-input/bo-pin-input.vue';

describe('BoPinInput', () => {
	it('uses the PIN defaults and exposes accessible cell labels', () => {
		const wrapper = mount(BoPinInput);
		const inputs = wrapper.findAll('input');
		expect(inputs).toHaveLength(6);
		expect(inputs[0]!.attributes('type')).toBe('text');
		expect(inputs[0]!.attributes('aria-label')).toBe('PIN digit 1 of 6');
	});

	it('supports model updates and disabled state', async () => {
		const wrapper = mount(BoPinInput, { props: { length: 3, disabled: true } });
		expect(wrapper.findAll('input').every((input) => input.element.disabled)).toBe(true);
		await wrapper.setProps({ disabled: false });
		await wrapper.findAll('input')[0]!.setValue('7');
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['7']);
	});

	it('emits complete when used with v-model', async () => {
		const wrapper = mount(BoPinInput, {
			props: {
				length: 2,
				modelValue: '',
				'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }),
			},
		});
		await wrapper.findAll('input')[0]!.setValue('1');
		await wrapper.findAll('input')[1]!.setValue('2');
		expect(wrapper.emitted('complete')).toEqual([['12']]);
	});

	it('gives the first cell the component id and marks invalid cells', () => {
		const wrapper = mount(BoPinInput, { props: { id: 'pin', length: 2, error: 'Wrong.' } });
		const inputs = wrapper.findAll('input');
		expect(inputs[0]!.attributes('id')).toBe('pin');
		expect(inputs[1]!.attributes('id')).toBe('pin-2');
		expect(inputs[0]!.attributes('aria-invalid')).toBe('true');
	});

	it('moves to the next cell with ArrowLeft in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(BoPinInput, { props: { length: 2 }, attachTo: document.body });
		try {
			const inputs = wrapper.findAll('input:not([type="hidden"])');
			(inputs[0]!.element as HTMLInputElement).focus();
			await inputs[0]!.trigger('keydown', { key: 'ArrowLeft' });
			expect(document.activeElement).toBe(inputs[1]!.element);
			await inputs[1]!.trigger('keydown', { key: 'ArrowRight' });
			expect(document.activeElement).toBe(inputs[0]!.element);
		} finally {
			wrapper.unmount();
			document.body.style.direction = '';
		}
	});
});
