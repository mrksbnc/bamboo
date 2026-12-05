import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import BoInputOtp from '#/components/bo-input-otp/bo-input-otp.vue';

describe('BoInputOtp', () => {
	it('renders one input for each configured character', () => {
		const wrapper = mount(BoInputOtp, { props: { length: 4 } });
		expect(wrapper.findAll('input')).toHaveLength(4);
	});

	it('updates its model and emits complete after entry', async () => {
		const wrapper = mount(BoInputOtp, { props: { length: 4, modelValue: '' } });
		const inputs = wrapper.findAll('input');
		await inputs[0]!.setValue('1');
		await inputs[1]!.setValue('2');
		await inputs[2]!.setValue('3');
		await inputs[3]!.setValue('4');

		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['1234']);
		expect(wrapper.emitted('complete')).toContainEqual(['1234']);
	});

	it('fills the model from a paste event', async () => {
		const wrapper = mount(BoInputOtp, { props: { length: 4 } });
		await wrapper.find('.bo-input-otp__group').trigger('paste', {
			clipboardData: { getData: () => '9876' },
		});
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['9876']);
	});

	it('clears the previous cell when backspace is pressed in an empty cell', async () => {
		const wrapper = mount(BoInputOtp, { props: { length: 4, modelValue: '123' } });
		const inputs = wrapper.findAll('input');

		await inputs[3]!.trigger('keydown', { key: 'Backspace' });

		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['12']);
	});

	it('keeps the serialized input out of keyboard navigation', async () => {
		const wrapper = mount(BoInputOtp, {
			props: { length: 2, name: 'code' },
			attachTo: document.body,
		});
		const inputs = wrapper.findAll('input:not([type="hidden"])');

		(inputs[0]!.element as HTMLInputElement).focus();
		await inputs[0]!.trigger('keydown', { key: 'ArrowRight' });
		await nextTick();

		expect(document.activeElement).toBe(inputs[1]!.element);
		wrapper.unmount();
	});

	it('emits complete when used with v-model', async () => {
		const wrapper = mount(BoInputOtp, {
			props: {
				length: 3,
				modelValue: '',
				'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }),
			},
		});
		const inputs = wrapper.findAll('input');
		await inputs[0]!.setValue('1');
		await inputs[1]!.setValue('2');
		await inputs[2]!.setValue('3');
		expect(wrapper.props('modelValue')).toBe('123');
		expect(wrapper.emitted('complete')).toEqual([['123']]);
	});

	it('gives the first cell the component id', () => {
		const wrapper = mount(BoInputOtp, { props: { id: 'otp', length: 2, label: 'Code' } });
		const inputs = wrapper.findAll('input');
		expect(inputs[0]!.attributes('id')).toBe('otp');
		expect(inputs[1]!.attributes('id')).toBe('otp-2');
		expect(wrapper.find('label').attributes('for')).toBe('otp');
	});

	it('splits the cells into groups with separators', () => {
		const wrapper = mount(BoInputOtp, { props: { length: 6, groupSize: 3 } });
		expect(wrapper.findAll('.bo-input-otp__slots')).toHaveLength(2);
		expect(wrapper.findAll('.bo-input-otp__separator')).toHaveLength(1);
	});

	it('marks every cell invalid when it has an error', () => {
		const wrapper = mount(BoInputOtp, { props: { length: 2, error: 'Wrong code.' } });
		expect(
			wrapper.findAll('input').every((input) => input.attributes('aria-invalid') === 'true'),
		).toBe(true);
	});

	it('moves to the next cell with ArrowLeft in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(BoInputOtp, { props: { length: 2 }, attachTo: document.body });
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
