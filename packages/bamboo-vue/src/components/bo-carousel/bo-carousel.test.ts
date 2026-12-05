import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { BoCarousel } from '#/components/bo-carousel/index.js';

describe('BoCarousel', () => {
	it('moves between named slides', async () => {
		const wrapper = mount(BoCarousel, {
			slots: {
				'item-0': '<div>One</div>',
				'item-1': '<div>Two</div>',
			},
		});
		expect(wrapper.findAll('.bo-carousel__indicator')).toHaveLength(2);
		await wrapper.find('button[aria-label="Next slide"]').trigger('click');
		expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([1]);
	});

	it('follows slides that are added later and makes hidden slides inert', async () => {
		const count = ref(1);
		const wrapper = mount(
			defineComponent({
				setup: () => () =>
					h(
						BoCarousel,
						null,
						Object.fromEntries(
							Array.from({ length: count.value }, (_, i) => [`item-${i}`, () => `Slide ${i}`]),
						),
					),
			}),
		);
		count.value = 4;
		await nextTick();
		expect(wrapper.findAll('.bo-carousel__indicator')).toHaveLength(4);
		const slides = wrapper.findAll('.bo-carousel__item');
		expect(slides[0]!.attributes('inert')).toBeUndefined();
		expect(slides[1]!.attributes('inert')).toBeDefined();
	});

	it('moves vertical slides by their own height', () => {
		const wrapper = mount(BoCarousel, {
			props: { orientation: 'vertical', modelValue: 1 },
			slots: { 'item-0': 'One', 'item-1': 'Two' },
		});
		const slides = wrapper.findAll('.bo-carousel__item');
		expect(slides[0]!.attributes('style')).toContain('translateY(calc(-100% - 1rem))');
		expect(slides[1]!.attributes('style')).toContain('translateY(calc(0% + 0rem))');
	});

	it('pauses autoplay while the focus is inside', async () => {
		vi.useFakeTimers();
		const wrapper = mount(BoCarousel, {
			props: { autoplay: true, interval: 100 },
			slots: { 'item-0': 'One', 'item-1': 'Two' },
		});
		await wrapper.trigger('focusin');
		vi.advanceTimersByTime(500);
		expect(wrapper.emitted('update:modelValue')).toBeUndefined();
		await wrapper.trigger('focusout');
		vi.advanceTimersByTime(100);
		expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
		wrapper.unmount();
		vi.useRealTimers();
	});

	it('moves to the next slide with ArrowLeft in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(BoCarousel, {
			attachTo: document.body,
			slots: { 'item-0': 'One', 'item-1': 'Two' },
		});
		try {
			await wrapper.trigger('keydown', { key: 'ArrowLeft' });
			expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([1]);
		} finally {
			wrapper.unmount();
			document.body.style.direction = '';
		}
	});
});
