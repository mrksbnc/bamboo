import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoLoadingSpinner from '#/components/bo-loading-spinner/bo-loading-spinner.vue';
import { BoText } from '#/components/bo-text/index.js';

describe('BoLoadingSpinner', () => {
	it('renders with default props', () => {
		const wrapper = mount(BoLoadingSpinner, {
			global: {
				components: { BoText },
			},
		});
		expect(wrapper.exists()).toBe(true);
		expect(wrapper.find('div[data-testid]').exists()).toBe(true);
	});

	it('renders with loader text', () => {
		const wrapper = mount(BoLoadingSpinner, {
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
			const wrapper = mount(BoLoadingSpinner, {
				props: { size },
				global: {
					components: { BoText },
				},
			});
			expect(wrapper.find(`.bo-loading-spinner__track--${size}`).exists()).toBe(true);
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
			const wrapper = mount(BoLoadingSpinner, {
				props: { variant },
				global: {
					components: { BoText },
				},
			});
			expect(wrapper.find('div[aria-hidden="true"]').classes()).toContain(
				`bo-loading-spinner--${variant}`,
			);
			expect(wrapper.find('div[data-testid]').classes()).not.toContain(
				`bo-loading-spinner--${variant}`,
			);
		});
	});

	it('applies correct text position classes', () => {
		const positions = ['before', 'after'] as const;
		positions.forEach((position) => {
			const wrapper = mount(BoLoadingSpinner, {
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
		const wrapper = mount(BoLoadingSpinner, {
			props: { customColor: '#ff0000' },
			global: {
				components: { BoText },
			},
		});
		const spinner = wrapper.find('div[aria-hidden="true"]');
		expect(spinner.attributes('style')).toContain('color');
		expect(wrapper.find('div[data-testid]').attributes('style')).toBeUndefined();
	});

	it('gives the text the foreground color and keeps the custom color on the spinner', () => {
		const wrapper = mount(BoLoadingSpinner, {
			props: { loaderText: 'Loading', variant: 'success', customColor: '#ff0000' },
		});
		const text = wrapper.find('.bo-loading-spinner__text');
		expect(text.classes()).toContain('bo-text--variant-default');
		expect(text.attributes('style')).toBeUndefined();
	});

	it('gives the text the color of the spinner for the white and current variants', () => {
		const white = mount(BoLoadingSpinner, { props: { loaderText: 'Loading', variant: 'white' } });
		const current = mount(BoLoadingSpinner, {
			props: { loaderText: 'Loading', variant: 'current' },
		});
		expect(white.find('.bo-loading-spinner__text').classes()).toContain('bo-text--variant-white');
		expect(current.find('.bo-loading-spinner__text').classes()).toContain(
			'bo-text--variant-inherit',
		);
	});

	it('takes the color of its surroundings for a custom color of currentColor', () => {
		const wrapper = mount(BoLoadingSpinner, { props: { customColor: 'currentColor' } });
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('class')).not.toMatch(/--(primary|secondary|success)/);
		expect(wrapper.find('div[aria-hidden="true"]').attributes('style')).toContain('currentcolor');
	});

	it('uses a text one step smaller than the spinner', () => {
		const sizes = { xs: 'xs', sm: 'xs', default: 'sm', lg: 'sm', xl: 'default' } as const;
		for (const [size, fontSize] of Object.entries(sizes)) {
			const wrapper = mount(BoLoadingSpinner, {
				props: { loaderText: 'Loading', size: size as keyof typeof sizes },
			});
			expect(wrapper.find('.bo-loading-spinner__text').classes()).toContain(`bo-text--${fontSize}`);
		}
	});

	it('applies custom id and data-testid', () => {
		const wrapper = mount(BoLoadingSpinner, {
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
		const wrapper = mount(BoLoadingSpinner, {
			props: { role: 'alert' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('role')).toBe('alert');
	});

	it('applies aria-live attribute', () => {
		const wrapper = mount(BoLoadingSpinner, {
			props: { ariaLive: 'polite' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('aria-live')).toBe('polite');
	});

	it('applies aria-label attribute', () => {
		const wrapper = mount(BoLoadingSpinner, {
			props: { ariaLabel: 'Loading content' },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('aria-label')).toBe('Loading content');
	});

	it('applies aria-busy attribute', () => {
		const wrapper = mount(BoLoadingSpinner, {
			props: { ariaBusy: true },
			global: {
				components: { BoText },
			},
		});
		const container = wrapper.find('div[data-testid]');
		expect(container.attributes('aria-busy')).toBe('true');
	});

	it('renders spinner with animation', () => {
		const wrapper = mount(BoLoadingSpinner, {
			global: {
				components: { BoText },
			},
		});
		const spinner = wrapper.find('div[aria-hidden="true"]');
		expect(spinner.exists()).toBe(true);
		expect(spinner.classes()).toContain('bo-loading-spinner__track');
	});
});
