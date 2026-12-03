import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import BoDropdownContent from './bo-dropdown-content.vue';
import BoDropdownItem from './bo-dropdown-item.vue';
import BoDropdownLabel from './bo-dropdown-label.vue';
import BoDropdownSeparator from './bo-dropdown-separator.vue';
import BoDropdownTrigger from './bo-dropdown-trigger.vue';
import BoDropdown from './bo-dropdown.vue';

describe('BoDropdown', () => {
	it('opens its menu from the trigger', async () => {
		const wrapper = mount(BoDropdown, { slots: { default: 'Item', trigger: 'Open' } });
		await wrapper.find('button').trigger('click');
		expect(wrapper.find('[role="menu"]').exists()).toBe(true);
	});

	it('renders compound parts and closes after selecting an item', async () => {
		const wrapper = mount(BoDropdown, {
			attachTo: document.body,
			global: {
				components: {
					BoDropdownContent,
					BoDropdownItem,
					BoDropdownLabel,
					BoDropdownSeparator,
					BoDropdownTrigger,
				},
			},
			slots: {
				default:
					'<bo-dropdown-trigger>More</bo-dropdown-trigger><bo-dropdown-content><bo-dropdown-label>Actions</bo-dropdown-label><bo-dropdown-separator /><bo-dropdown-item>Delete</bo-dropdown-item></bo-dropdown-content>',
			},
		});
		const rootTrigger = wrapper.find('button');
		await rootTrigger.trigger('click');
		await wrapper.findAll('button')[1]!.trigger('click');
		await rootTrigger.trigger('click');
		expect(wrapper.text()).toContain('Actions');
		await wrapper.find('[role="menuitem"]').trigger('click');
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		wrapper.unmount();
	});

	it('supports keyboard navigation, disabled items, and outside dismissal', async () => {
		const wrapper = mount(BoDropdown, {
			attachTo: document.body,
			global: { components: { BoDropdownItem } },
			slots: {
				default:
					'<bo-dropdown-item disabled>Disabled</bo-dropdown-item><bo-dropdown-item>First</bo-dropdown-item><bo-dropdown-item>Second</bo-dropdown-item>',
			},
		});
		const trigger = wrapper.find('button');
		await trigger.trigger('keydown', { key: 'ArrowDown' });
		await wrapper.vm.$nextTick();
		expect(document.activeElement?.textContent).toBe('First');
		await wrapper.find('[role="menu"]').trigger('keydown', { key: 'End' });
		await wrapper.vm.$nextTick();
		expect(document.activeElement?.textContent).toBe('Second');
		await wrapper.find('[role="menu"]').trigger('keydown', { key: 'Escape' });
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);

		await trigger.trigger('click');
		document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
		await wrapper.vm.$nextTick();
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		wrapper.unmount();
	});

	it('does not open when disabled', async () => {
		const wrapper = mount(BoDropdown, { props: { disabled: true } });
		await wrapper.find('button').trigger('click');
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
	});

	const parts = { BoDropdownContent, BoDropdownItem, BoDropdownTrigger };
	const compound =
		'<bo-dropdown-trigger>More</bo-dropdown-trigger><bo-dropdown-content><bo-dropdown-item>One</bo-dropdown-item><bo-dropdown-item disabled>Two</bo-dropdown-item><bo-dropdown-item>Three</bo-dropdown-item></bo-dropdown-content>';

	it('renders one trigger and one menu for compound parts', async () => {
		const wrapper = mount(BoDropdown, {
			global: { components: parts },
			slots: { default: compound },
		});
		expect(wrapper.findAll('button')).toHaveLength(1);
		const trigger = wrapper.get('button');
		expect(trigger.text()).toBe('More');
		expect(trigger.attributes('aria-haspopup')).toBe('menu');
		await trigger.trigger('click');
		const menu = wrapper.get('[role="menu"]');
		expect(wrapper.findAll('[role="menu"]')).toHaveLength(1);
		expect(trigger.attributes('aria-controls')).toBe(menu.attributes('id'));
		expect(menu.attributes('aria-labelledby')).toBe(trigger.attributes('id'));
	});

	it('opens on the first or the last item and returns focus to the trigger', async () => {
		const wrapper = mount(BoDropdown, {
			attachTo: document.body,
			global: { components: parts },
			slots: { default: compound },
		});
		const trigger = wrapper.get('button');
		await trigger.trigger('keydown', { key: 'ArrowUp' });
		await nextTick();
		expect(document.activeElement?.textContent).toBe('Three');
		await wrapper.get('[role="menu"]').trigger('keydown', { key: 'ArrowDown' });
		expect(document.activeElement?.textContent).toBe('One');
		await wrapper.get('[role="menu"]').trigger('keydown', { key: 'ArrowDown' });
		expect(document.activeElement?.textContent).toBe('Three');
		await wrapper.get('[role="menu"]').trigger('keydown', { key: 'Tab' });
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		expect(document.activeElement).toBe(trigger.element);
		wrapper.unmount();
	});
});
