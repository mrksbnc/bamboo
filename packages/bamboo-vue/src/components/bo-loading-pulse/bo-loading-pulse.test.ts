import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoLoadingPulse from '#/components/bo-loading-pulse/bo-loading-pulse.vue';
import { BoText } from '#/components/bo-text/index.js';

describe('BoLoadingPulse', () => {
	it('renders with default props', () => {
		const wrapper = mount(BoLoadingPulse, {
			global: {
				components: { BoText },
			},
		});
		expect(wrapper.exists()).toBe(true);
		expect(wrapper.find('div[data-testid]').exists()).toBe(true);
	});

	it('renders with loader text', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { loaderText: 'Loading...' },
			global: {
				components: { BoText },
			},
		});
		expect(wrapper.text()).toContain('Loading...');
	});

	it('applies correct size classes', () => {
		const sizes = ['xs', 'sm', 'default', 'lg'] as const;
		sizes.forEach((size) => {
			const wrapper = mount(BoLoadingPulse, {
				props: { size },
				global: {
					components: { BoText },
				},
			});
			expect(wrapper.find(`.bo-loading-pulse__dot--${size}`).exists()).toBe(true);
		});
	});

	it('applies correct variant classes', () => {
		const variants = [
			'primary',
			'secondary',
			'success',
			'warning',
			'destructive',
			'white',
		] as const;
		variants.forEach((variant) => {
			const wrapper = mount(BoLoadingPulse, {
				props: { variant },
				global: {
					components: { BoText },
				},
			});
			expect(wrapper.find('.bo-loading-pulse__dots').classes()).toContain(
				`bo-loading-pulse--${variant}`,
			);
			expect(wrapper.find('div[data-testid]').classes()).not.toContain(
				`bo-loading-pulse--${variant}`,
			);
		});
	});

	it('applies correct text position classes', () => {
		const positions = ['before', 'after'] as const;
		positions.forEach((position) => {
			const wrapper = mount(BoLoadingPulse, {
				props: { loaderText: 'Loading', textPosition: position },
				global: {
					components: { BoText },
				},
			});
			const container = wrapper.find('div[data-testid]');
			expect(container.exists()).toBe(true);
		});
	});

	it('applies custom color styles', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { customColor: '#ff0000' },
			global: {
				components: { BoText },
			},
		});
		expect(wrapper.find('.bo-loading-pulse__dots').attributes('style')).toContain('color');
		expect(wrapper.find('div[data-testid]').attributes('style')).toBeUndefined();
	});

	it('gives the text the foreground color and keeps the custom color on the dots', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { loaderText: 'Loading', variant: 'success', customColor: '#ff0000' },
		});
		const text = wrapper.find('.bo-loading-pulse__text');
		expect(text.classes()).toContain('bo-text--variant-default');
		expect(text.attributes('style')).toBeUndefined();
	});

	it('gives the text the color of the dots for the white and current variants', () => {
		const white = mount(BoLoadingPulse, { props: { loaderText: 'Loading', variant: 'white' } });
		const current = mount(BoLoadingPulse, { props: { loaderText: 'Loading', variant: 'current' } });
		expect(white.find('.bo-loading-pulse__text').classes()).toContain('bo-text--variant-white');
		expect(current.find('.bo-loading-pulse__text').classes()).toContain('bo-text--variant-inherit');
	});

	it('uses a text one step smaller than the dots and a font size for the dot offset', () => {
		const sizes = { xs: 'xs', sm: 'xs', default: 'sm', lg: 'sm', xl: 'default' } as const;
		for (const [size, fontSize] of Object.entries(sizes)) {
			const wrapper = mount(BoLoadingPulse, {
				props: { loaderText: 'Loading', size: size as keyof typeof sizes },
			});
			expect(wrapper.find('.bo-loading-pulse__text').classes()).toContain(`bo-text--${fontSize}`);
			expect(wrapper.find('.bo-loading-pulse__dots').classes()).toContain(
				`bo-loading-pulse__dots--${size}`,
			);
		}
	});

	it('takes the color of its surroundings for a custom color of currentColor', () => {
		const wrapper = mount(BoLoadingPulse, { props: { customColor: 'currentColor' } });
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('class')).not.toMatch(/--(primary|secondary|success)/);
		expect(wrapper.find('.bo-loading-pulse__dots').attributes('style')).toContain('currentcolor');
	});

	it('hides the dots from assistive technology', () => {
		const wrapper = mount(BoLoadingPulse);
		expect(wrapper.find('.bo-loading-pulse__dots').attributes('aria-hidden')).toBe('true');
	});

	it('applies custom id and data-testid', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { id: 'custom-id', dataTestId: 'custom-test-id' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('[data-testid="custom-test-id"]');
		expect(container.exists()).toBe(true);
		expect(container.attributes('id')).toBe('custom-id');
	});

	it('applies role attribute', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { role: 'alert' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('role')).toBe('alert');
	});

	it('applies aria-live attribute', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { ariaLive: 'polite' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('aria-live')).toBe('polite');
	});

	it('applies aria-label attribute', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { ariaLabel: 'Loading content' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('aria-label')).toBe('Loading content');
	});

	it('applies aria-busy attribute', () => {
		const wrapper = mount(BoLoadingPulse, {
			props: { ariaBusy: true },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('aria-busy')).toBe('true');
	});

	it('renders multiple pulse dots with animation', () => {
		const wrapper = mount(BoLoadingPulse, {
			global: {
				components: { BoText },
			},
		});
		// Check that pulse container exists
		const pulseContainer = wrapper.find('div[data-testid]');
		expect(pulseContainer.exists()).toBe(true);
		// The component renders animated pulse dots
		const innerDivs = wrapper.findAll('div');
		expect(innerDivs.length).toBeGreaterThan(1);
	});
});
