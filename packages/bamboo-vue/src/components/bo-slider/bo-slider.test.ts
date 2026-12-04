import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { BoSlider } from '#/components/bo-slider/index.js';

describe('BoSlider', () => {
	it('updates its model from the native range input', async () => {
		const wrapper = mount(BoSlider, { props: { modelValue: 10 } });
		await wrapper.find('input').setValue(40);
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([40]);
	});

	it('renders a filled range that follows the value', async () => {
		const wrapper = mount(BoSlider, { props: { modelValue: 25, min: 0, max: 200 } });

		expect(wrapper.find('.bo-slider__track > .bo-slider__range').exists()).toBe(true);
		expect((wrapper.element as HTMLElement).style.getPropertyValue('--bo-slider-fraction')).toBe(
			'0.125',
		);

		await wrapper.setProps({ modelValue: 400 });

		expect((wrapper.element as HTMLElement).style.getPropertyValue('--bo-slider-fraction')).toBe(
			'1',
		);
	});

	it('puts the id on the native input and marks vertical and disabled sliders', () => {
		const wrapper = mount(BoSlider, {
			props: { id: 'volume', orientation: 'vertical', disabled: true },
		});
		const input = wrapper.find('input');

		expect(input.attributes('id')).toBe('volume');
		expect(input.attributes('aria-orientation')).toBe('vertical');
		expect(wrapper.attributes('data-orientation')).toBe('vertical');
		expect(wrapper.attributes('data-disabled')).toBe('');
	});
});
