import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoIcon from './bo-icon.vue';

describe('BoIcon', () => {
	it('renders with default props', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check' },
		});
		expect(wrapper.exists()).toBe(true);
		expect(wrapper.find('span').exists()).toBe(true);
	});

	it('applies correct role for decorative icons', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', decorative: true },
		});
		const element = wrapper.find('span');
		expect(element.attributes('role')).toBeUndefined();
		expect(element.attributes('aria-hidden')).toBe('true');
	});

	it('applies correct role for non-decorative icons', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', decorative: false },
		});
		const element = wrapper.find('span');
		expect(element.attributes('role')).toBe('img');
		expect(element.attributes('aria-hidden')).toBeUndefined();
	});

	it('applies size classes correctly', () => {
		const sizes = ['xs', 'sm', 'default', 'lg', 'xl'] as const;
		sizes.forEach((size) => {
			const wrapper = mount(BoIcon, {
				props: { icon: 'check', size },
			});
			const element = wrapper.find('span');
			expect(element.exists()).toBe(true);
			expect(element.classes()).toContain(`bo-icon--${size}`);
		});
	});

	it('applies numeric size correctly', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', size: 24 },
		});
		const element = wrapper.find('span');
		expect(element.attributes('style')).toContain('width: 24px');
		expect(element.attributes('style')).toContain('height: 24px');
	});

	it('applies variant classes correctly', () => {
		const variants = [
			'current',
			'inherit',
			'primary',
			'secondary',
			'success',
			'warning',
			'destructive',
			'white',
			'black',
		] as const;
		variants.forEach((variant) => {
			const wrapper = mount(BoIcon, {
				props: { icon: 'check', variant },
			});
			const element = wrapper.find('span');
			expect(element.exists()).toBe(true);
			expect(element.classes()).toContain(`bo-icon--${variant}`);
		});
	});

	it('applies custom color styles', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', customColor: '#ff0000' },
		});
		const element = wrapper.find('span');
		expect(element.attributes('style')).toContain('color');
	});

	it('applies cursor class', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', cursor: 'cursor-pointer' },
		});
		const element = wrapper.find('span');
		expect(element.classes()).toContain('cursor-pointer');
	});

	it('applies custom id and data-testid', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', id: 'custom-id', dataTestId: 'custom-test-id' },
		});
		const element = wrapper.find('[data-testid="custom-test-id"]');
		expect(element.exists()).toBe(true);
		expect(element.attributes('id')).toBe('custom-id');
	});

	it('is decorative by default', () => {
		const element = mount(BoIcon, { props: { icon: 'check' } }).find('span');
		expect(element.attributes('aria-hidden')).toBe('true');
		expect(element.attributes('role')).toBeUndefined();
	});

	it('uses ariaLabel as the accessible name and is not decorative', () => {
		const element = mount(BoIcon, { props: { icon: 'check', ariaLabel: 'Done' } }).find('span');
		expect(element.attributes('aria-hidden')).toBeUndefined();
		expect(element.attributes('role')).toBe('img');
		expect(element.attributes('aria-label')).toBe('Done');
	});

	it('uses title as the accessible name when no ariaLabel is set', () => {
		const element = mount(BoIcon, { props: { icon: 'check', title: 'Done' } }).find('span');
		expect(element.attributes('aria-hidden')).toBeUndefined();
		expect(element.attributes('aria-label')).toBe('Done');
	});

	it('stays decorative with a title when decorative is set', () => {
		const element = mount(BoIcon, {
			props: { icon: 'check', title: 'Done', decorative: true },
		}).find('span');
		expect(element.attributes('aria-hidden')).toBe('true');
		expect(element.attributes('aria-label')).toBeUndefined();
	});

	it('renders stroke icons with valid stroke attributes', () => {
		const svg = mount(BoIcon, { props: { icon: 'check' } }).find('svg');
		expect(svg.attributes('stroke-width')).toBe('2');
		expect(svg.attributes('stroke-linecap')).toBe('round');
		expect(svg.attributes('stroke-linejoin')).toBe('round');
		expect(svg.attributes('linecap')).toBeUndefined();
	});

	it('applies title attribute when provided', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check', title: 'Check icon' },
		});
		const element = wrapper.find('span');
		expect(element.attributes('title')).toBe('Check icon');
	});

	it('renders icon content from registry', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check' },
		});
		const element = wrapper.find('span');
		expect(element.html()).toBeTruthy();
	});

	it('applies base classes', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check' },
		});
		const element = wrapper.find('span');
		expect(element.classes()).toContain('bo-icon');
		expect(element.classes().some((name) => name.startsWith('cursor-'))).toBe(false);
		expect(element.classes()).toContain('bo-icon--current');
		expect(element.classes()).toContain('bo-icon--default');
	});

	it('has no margin or padding on span element', () => {
		const wrapper = mount(BoIcon, {
			props: { icon: 'check' },
		});
		const element = wrapper.find('span');
		const styles = window.getComputedStyle(element.element);
		expect(styles.margin).toBe('0');
		expect(styles.padding).toBe('0');
	});
});
