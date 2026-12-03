import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { defineComponent } from 'vue';
import { BoIcon } from '../bo-icon';
import BoSidebarContent from './bo-sidebar-content.vue';
import BoSidebarGroupAction from './bo-sidebar-group-action.vue';
import BoSidebarGroup from './bo-sidebar-group.vue';
import BoSidebarInset from './bo-sidebar-inset.vue';
import BoSidebarMenuAction from './bo-sidebar-menu-action.vue';
import BoSidebarMenuButton from './bo-sidebar-menu-button.vue';
import BoSidebarMenuItem from './bo-sidebar-menu-item.vue';
import BoSidebarMenu from './bo-sidebar-menu.vue';
import BoSidebarProvider from './bo-sidebar-provider.vue';
import BoSidebarRail from './bo-sidebar-rail.vue';
import BoSidebarTrigger from './bo-sidebar-trigger.vue';
import BoSidebar from './bo-sidebar.vue';

describe('BoSidebar', () => {
	it('renders navigation content and toggles its collapsed model', async () => {
		const wrapper = mount(BoSidebar, {
			global: {
				components: {
					BoSidebarContent,
					BoSidebarMenu,
					BoSidebarMenuItem,
					BoSidebarTrigger,
					BoIcon,
				},
			},
			props: { collapsible: true },
			slots: {
				default:
					'<bo-sidebar-content><bo-sidebar-menu><bo-sidebar-menu-item href="/" label="Home" /></bo-sidebar-menu></bo-sidebar-content><bo-sidebar-trigger />',
			},
		});
		expect(wrapper.find('a').attributes('href')).toBe('/');
		await wrapper.find('button').trigger('click');
		expect(wrapper.emitted('update:collapsed')).toEqual([[true]]);
	});

	function mountShell(template: string) {
		return mount(
			defineComponent({
				components: {
					BoSidebar,
					BoSidebarInset,
					BoSidebarProvider,
					BoSidebarRail,
					BoSidebarTrigger,
				},
				template,
			}),
		);
	}

	it('shares its state through the provider with a trigger in the inset', async () => {
		const wrapper = mountShell(
			'<bo-sidebar-provider><bo-sidebar id="nav" collapsible>Links</bo-sidebar><bo-sidebar-inset><bo-sidebar-trigger label="Navigation" /></bo-sidebar-inset></bo-sidebar-provider>',
		);
		const trigger = wrapper.get('main button');
		expect(trigger.attributes('aria-label')).toBe('Navigation');
		expect(trigger.attributes('aria-controls')).toBe('nav');
		await trigger.trigger('click');
		expect(wrapper.get('#nav').classes()).toContain('bo-sidebar--collapsed');
		expect(trigger.attributes('aria-expanded')).toBe('false');
		await trigger.trigger('click');
		expect(wrapper.get('#nav').classes()).not.toContain('bo-sidebar--collapsed');
	});

	it('drops the width of a collapsed sidebar and opens it again from the rail', async () => {
		const wrapper = mountShell(
			'<bo-sidebar collapsible width="20rem"><bo-sidebar-rail /></bo-sidebar>',
		);
		const aside = wrapper.get('aside');
		expect(aside.attributes('style')).toContain('20rem');
		await wrapper.get('button').trigger('click');
		expect(aside.attributes('style')).toBeFalsy();
		await wrapper.get('button').trigger('click');
		expect(aside.attributes('style')).toContain('20rem');
	});

	it('keeps two triggers outside of any sidebar independent', async () => {
		const wrapper = mountShell('<div><bo-sidebar-trigger /><bo-sidebar-trigger /></div>');
		const [first, second] = wrapper.findAll('button');
		await first!.trigger('click');
		expect(first!.attributes('aria-expanded')).toBe('false');
		expect(second!.attributes('aria-expanded')).toBe('true');
	});

	it('takes a closed group out of the tab order and names its button', async () => {
		const wrapper = mount(BoSidebarGroup, {
			props: { id: 'help', label: 'Help', collapsible: true },
			slots: { default: '<a href="#">Support</a>' },
		});
		const button = wrapper.get('button');
		const content = wrapper.get('#help-content');
		expect(button.attributes('aria-label')).toBe('Help');
		expect(button.attributes('aria-controls')).toBe('help-content');
		expect(button.attributes('aria-expanded')).toBe('true');
		expect(content.attributes('inert')).toBeUndefined();
		await button.trigger('click');
		expect(button.attributes('aria-expanded')).toBe('false');
		expect(content.attributes('inert')).toBeDefined();
		await wrapper.setProps({ toggleLabel: 'Toggle help' });
		expect(button.attributes('aria-label')).toBe('Toggle help');
	});

	it('renders the action next to the menu button and passes attributes to the button', () => {
		const wrapper = mount(BoSidebarMenuButton, {
			attrs: { 'aria-pressed': 'true' },
			props: { id: 'plan', label: 'Planning' },
			slots: { action: '<bo-sidebar-menu-action id="more" label="More" show-on-hover />' },
			global: { components: { BoSidebarMenuAction } },
		});
		expect(wrapper.get('#plan').attributes('aria-pressed')).toBe('true');
		expect(wrapper.find('#plan #more').exists()).toBe(false);
		expect(wrapper.get('#more').classes()).toContain('bo-sidebar__menu-action--hover');
	});

	it('uses the label and icon of a group action', () => {
		const wrapper = mount(BoSidebarGroupAction, { props: { label: 'Add project', icon: 'plus' } });
		expect(wrapper.attributes('aria-label')).toBe('Add project');
		expect(wrapper.find('.bamboo-plus').exists()).toBe(true);
	});
});
