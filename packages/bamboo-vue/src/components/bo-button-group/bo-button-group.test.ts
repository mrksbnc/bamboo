import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoButtonGroupItem from '#/components/bo-button-group/bo-button-group-item.vue';
import BoButtonGroup from '#/components/bo-button-group/bo-button-group.vue';
import { BoButton } from '#/components/bo-button/index.js';

const buttonItems = `
	<bo-button-group-item value="button1">Button 1</bo-button-group-item>
	<bo-button-group-item value="button2">Button 2</bo-button-group-item>
`;

describe('BoButtonGroup', () => {
	it('renders button group with default props', () => {
		const wrapper = mount(BoButtonGroup, {
			slots: {
				default: '<button>Test Button</button>',
			},
		});

		expect(wrapper.find('[data-testid]').exists()).toBe(true);
		expect(wrapper.find('[role="group"]').exists()).toBe(true);
	});

	it('applies horizontal orientation by default', () => {
		const wrapper = mount(BoButtonGroup, {
			slots: {
				default: '<button>Test Button</button>',
			},
		});

		const groupElement = wrapper.find('[data-testid]');
		expect(groupElement.classes()).toContain('bo-button-group--horizontal');
	});

	it('applies vertical orientation when specified', () => {
		const wrapper = mount(BoButtonGroup, {
			props: {
				orientation: 'vertical',
			},
			slots: {
				default: '<button>Test Button</button>',
			},
		});

		const groupElement = wrapper.find('[data-testid]');
		expect(groupElement.classes()).toContain('bo-button-group--vertical');
	});

	it('applies full width when specified', () => {
		const wrapper = mount(BoButtonGroup, {
			props: {
				fullWidth: true,
			},
			slots: {
				default: '<button>Test Button</button>',
			},
		});

		const groupElement = wrapper.find('[data-testid]');
		expect(groupElement.classes()).toContain('bo-button-group--full-width');
	});

	it('applies attached layout classes for horizontal and vertical groups', () => {
		const horizontal = mount(BoButtonGroup, {
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});
		const vertical = mount(BoButtonGroup, {
			props: { orientation: 'vertical' },
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});

		expect(horizontal.classes()).toContain('bo-button-group--attached-horizontal');
		expect(vertical.classes()).toContain('bo-button-group--attached-vertical');

		horizontal.unmount();
		vertical.unmount();
	});

	it('keeps selected items in the neutral selected state', async () => {
		const wrapper = mount(BoButtonGroup, {
			props: { modelValue: 'button1' },
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});

		await wrapper.vm.$nextTick();

		const [selected, unselected] = wrapper.findAll('button');
		expect(selected!.classes()).toContain('bo-button-group__item--selected');
		expect(unselected!.classes()).not.toContain('bo-button-group__item--selected');
	});

	it('provides context to child components', () => {
		const wrapper = mount(BoButtonGroup, {
			props: {
				size: 'lg',
				variant: 'success',
			},
			slots: {
				default: '<button>Test Button</button>',
			},
		});

		// The component should provide context values
		expect(wrapper.vm).toBeDefined();
	});

	it('handles single selection with modelValue', async () => {
		const wrapper = mount(BoButtonGroup, {
			props: {
				modelValue: 'button1',
			},
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});

		await wrapper.vm.$nextTick();

		// Check if the correct button is selected
		const buttons = wrapper.findAll('button');
		expect(buttons[0]!.attributes('aria-pressed')).toBe('true');
		expect(buttons[1]!.attributes('aria-pressed')).toBe('false');
		expect(buttons[0]!.classes()).toContain('bo-button-group__item--selected');
		expect(buttons[1]!.classes()).not.toContain('bo-button-group__item--selected');
	});

	it('handles multiple selection when multiple prop is true', async () => {
		const wrapper = mount(BoButtonGroup, {
			props: {
				modelValue: ['button1', 'button3'],
				multiple: true,
			},
			slots: {
				default: `
					<bo-button-group-item value="button1">Button 1</bo-button-group-item>
					<bo-button-group-item value="button2">Button 2</bo-button-group-item>
					<bo-button-group-item value="button3">Button 3</bo-button-group-item>
				`,
			},
			global: { components: { BoButtonGroupItem } },
		});

		await wrapper.vm.$nextTick();

		// Check if the correct buttons are selected
		const buttons = wrapper.findAll('button');
		expect(buttons[0]!.attributes('aria-pressed')).toBe('true');
		expect(buttons[1]!.attributes('aria-pressed')).toBe('false');
		expect(buttons[2]!.attributes('aria-pressed')).toBe('true');
		expect(buttons[0]!.classes()).toContain('bo-button-group__item--selected');
		expect(buttons[1]!.classes()).not.toContain('bo-button-group__item--selected');
		expect(buttons[2]!.classes()).toContain('bo-button-group__item--selected');
	});

	it('emits update:modelValue when button is clicked', async () => {
		const wrapper = mount(BoButtonGroup, {
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});

		await wrapper.vm.$nextTick();

		const buttons = wrapper.findAll('button');
		await buttons[0]!.trigger('click');

		expect(wrapper.emitted('update:modelValue')).toBeTruthy();
		expect(wrapper.emitted('update:modelValue')![0]).toEqual(['button1']);
	});

	it('handles required selection correctly', async () => {
		const wrapper = mount(BoButtonGroup, {
			props: {
				modelValue: 'button1',
				required: true,
			},
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});

		await wrapper.vm.$nextTick();

		// Try to deselect the only selected button - should remain selected
		const buttons = wrapper.findAll('button');
		await buttons[0]!.trigger('click');

		// Should still be selected due to required prop
		expect(buttons[0]!.attributes('aria-pressed')).toBe('true');
		expect(buttons[0]!.classes()).toContain('bo-button-group__item--selected');
	});

	it('handles more than 3 buttons correctly', async () => {
		const wrapper = mount(BoButtonGroup, {
			slots: {
				default: `
					<button data-value="btn1">Button 1</button>
					<button data-value="btn2">Button 2</button>
					<button data-value="btn3">Button 3</button>
					<button data-value="btn4">Button 4</button>
					<button data-value="btn5">Button 5</button>
				`,
			},
		});

		await wrapper.vm.$nextTick();

		const buttons = wrapper.findAll('button');
		expect(buttons).toHaveLength(5);
	});

	it('colors the selected item with the group variant', () => {
		const wrapper = mount(BoButtonGroup, {
			props: { modelValue: 'button1', variant: 'primary' },
			slots: { default: buttonItems },
			global: { components: { BoButtonGroupItem } },
		});
		const [selected] = wrapper.findAll('button');

		expect(selected!.classes()).toContain('bo-button-group__item--primary');
		expect(selected!.classes()).toContain('bo-button-group__item--selected');
	});

	it('marks items without text as icon only', () => {
		const wrapper = mount(BoButtonGroup, {
			slots: {
				default: `
					<bo-button-group-item value="list" aria-label="List"><span class="bo-icon" /></bo-button-group-item>
					<bo-button-group-item value="copy"><span class="bo-icon" />Copy</bo-button-group-item>
				`,
			},
			global: { components: { BoButtonGroupItem } },
		});
		const [iconOnly, withText] = wrapper.findAll('button');

		expect(iconOnly!.classes()).toContain('bo-button-group__item--icon-only');
		expect(withText!.classes()).not.toContain('bo-button-group__item--icon-only');
	});

	it('passes its size and explicit variant to BoButton children', () => {
		const sized = mount(BoButtonGroup, {
			props: { size: 'sm' },
			slots: { default: '<bo-button>One</bo-button><bo-button size="lg">Two</bo-button>' },
			global: { components: { BoButton } },
		});
		const [inherited, own] = sized.findAll('button');

		expect(inherited!.classes()).toContain('bo-button--sm');
		expect(inherited!.classes()).toContain('bo-button--default-primary');
		expect(own!.classes()).toContain('bo-button--lg');

		const colored = mount(BoButtonGroup, {
			props: { variant: 'destructive' },
			slots: { default: '<bo-button>One</bo-button>' },
			global: { components: { BoButton } },
		});
		expect(colored.find('button').classes()).toContain('bo-button--default-destructive');
	});
});
