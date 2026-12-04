import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import BoSidebarContent from '#/components/bo-sidebar/bo-sidebar-content.vue';
import BoSidebarGroupAction from '#/components/bo-sidebar/bo-sidebar-group-action.vue';
import BoSidebarGroup from '#/components/bo-sidebar/bo-sidebar-group.vue';
import BoSidebarInset from '#/components/bo-sidebar/bo-sidebar-inset.vue';
import BoSidebarMenuAction from '#/components/bo-sidebar/bo-sidebar-menu-action.vue';
import BoSidebarMenuButton from '#/components/bo-sidebar/bo-sidebar-menu-button.vue';
import BoSidebarMenuItem from '#/components/bo-sidebar/bo-sidebar-menu-item.vue';
import BoSidebarMenu from '#/components/bo-sidebar/bo-sidebar-menu.vue';
import BoSidebarProvider from '#/components/bo-sidebar/bo-sidebar-provider.vue';
import BoSidebarRail from '#/components/bo-sidebar/bo-sidebar-rail.vue';
import BoSidebarTrigger from '#/components/bo-sidebar/bo-sidebar-trigger.vue';
import BoSidebar from '#/components/bo-sidebar/bo-sidebar.vue';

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

	describe('icon mode', () => {
		afterEach(() => {
			document.body.innerHTML = '';
		});

		function mountIconSidebar(side = 'left') {
			return mount(
				defineComponent({
					components: { BoSidebar, BoSidebarMenuItem, BoSidebarProvider },
					setup: () => ({ side }),
					template:
						'<bo-sidebar-provider collapsed><bo-sidebar id="nav" :side="side" collapsible collapse-mode="icon"><bo-sidebar-menu-item href="#" icon="home" label="Home" /></bo-sidebar></bo-sidebar-provider>',
				}),
				{ attachTo: document.body },
			);
		}

		it('keeps a strip with the icons and the accessible names', () => {
			const wrapper = mountIconSidebar();
			const aside = wrapper.get('aside');
			expect(aside.classes()).toContain('bo-sidebar--icon');
			expect(aside.classes()).not.toContain('bo-sidebar--collapsed');
			expect(aside.attributes('style')).toContain('3rem');
			expect(wrapper.get('a').text()).toBe('Home');
			wrapper.unmount();
		});

		it('hides a top sidebar instead', () => {
			const wrapper = mountIconSidebar('top');
			expect(wrapper.get('aside').classes()).toContain('bo-sidebar--collapsed');
			wrapper.unmount();
		});

		it('names the icon under the pointer until Escape', async () => {
			const wrapper = mountIconSidebar();
			await nextTick();
			await wrapper.get('a').trigger('mouseenter');
			const tooltip = document.querySelector('[data-slot="sidebar-tooltip"]');
			expect(tooltip?.textContent).toContain('Home');
			expect(tooltip?.getAttribute('aria-hidden')).toBe('true');
			document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
			await nextTick();
			expect(document.querySelector('[data-slot="sidebar-tooltip"]')).toBeNull();
			wrapper.unmount();
		});

		it('shows no tooltip while the labels are visible', async () => {
			const wrapper = mount(BoSidebarMenuItem, { props: { label: 'Home', href: '#' } });
			await wrapper.get('a').trigger('mouseenter');
			expect(document.querySelector('[data-slot="sidebar-tooltip"]')).toBeNull();
		});
	});

	describe('shortcut', () => {
		function press(target: EventTarget, init: KeyboardEventInit): KeyboardEvent {
			const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
			target.dispatchEvent(event);
			return event;
		}

		it('toggles the sidebar with Control or Command', () => {
			const wrapper = mount(BoSidebarProvider, { props: { shortcut: 'b' } });
			expect(press(window, { key: 'b' }).defaultPrevented).toBe(false);
			expect(press(window, { key: 'b', ctrlKey: true, shiftKey: true }).defaultPrevented).toBe(
				false,
			);
			expect(press(window, { key: 'B', ctrlKey: true }).defaultPrevented).toBe(true);
			press(window, { key: 'b', metaKey: true });
			expect(wrapper.emitted('update:collapsed')).toEqual([[true], [false]]);
			wrapper.unmount();
			expect(press(window, { key: 'b', ctrlKey: true }).defaultPrevented).toBe(false);
		});

		it('listens to no key by default', () => {
			const wrapper = mount(BoSidebarProvider);
			expect(press(window, { key: 'b', ctrlKey: true }).defaultPrevented).toBe(false);
			wrapper.unmount();
		});

		it('leaves the key to a text editor', () => {
			const wrapper = mount(BoSidebarProvider, { props: { shortcut: 'b' } });
			const editor = document.createElement('div');
			Object.defineProperty(editor, 'isContentEditable', { value: true });
			document.body.append(editor);
			expect(press(editor, { key: 'b', ctrlKey: true }).defaultPrevented).toBe(false);
			editor.remove();
			wrapper.unmount();
		});
	});

	describe('small screens', () => {
		let matches = true;
		let notify: () => void = () => {};

		function mountMobile(template: string) {
			matches = true;
			vi.stubGlobal('matchMedia', () => ({
				get matches() {
					return matches;
				},
				addEventListener: (_: string, listener: () => void) => {
					notify = listener;
				},
				removeEventListener: () => {},
			}));
			return mount(
				defineComponent({
					components: {
						BoSidebar,
						BoSidebarMenuItem,
						BoSidebarProvider,
						BoSidebarTrigger,
					},
					template,
				}),
				{ attachTo: document.body },
			);
		}

		const template =
			'<bo-sidebar-provider><bo-sidebar id="nav" collapsible aria-label="Pages" class="mine"><bo-sidebar-menu-item href="#" label="Home" /></bo-sidebar><bo-sidebar-trigger id="trigger" /></bo-sidebar-provider>';
		const sheet = () => document.querySelector<HTMLElement>('[role="dialog"]');

		afterEach(() => {
			vi.unstubAllGlobals();
			document.body.innerHTML = '';
		});

		it('opens the sidebar as a sheet and returns focus on Escape', async () => {
			const wrapper = mountMobile(template);
			await nextTick();
			await nextTick();
			const trigger = wrapper.get<HTMLElement>('#trigger');
			expect(wrapper.find('aside').exists()).toBe(false);
			expect(trigger.attributes('aria-expanded')).toBe('false');
			expect(trigger.attributes('aria-controls')).toBeUndefined();

			trigger.element.focus();
			await trigger.trigger('click');
			await nextTick();
			expect(sheet()?.id).toBe('nav');
			expect(sheet()?.getAttribute('aria-label')).toBe('Pages');
			expect(sheet()?.classList.contains('mine')).toBe(true);
			expect(document.activeElement).toBe(sheet());
			expect(trigger.attributes('aria-expanded')).toBe('true');
			expect(trigger.attributes('aria-controls')).toBe('nav');

			document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
			await nextTick();
			expect(trigger.attributes('aria-expanded')).toBe('false');
			expect(document.activeElement).toBe(trigger.element);
			wrapper.unmount();
		});

		it('closes the sheet after a link and when the screen grows', async () => {
			const wrapper = mountMobile(template);
			await nextTick();
			await nextTick();
			const trigger = wrapper.get('#trigger');
			await trigger.trigger('click');
			sheet()?.querySelector('a')?.click();
			await nextTick();
			expect(trigger.attributes('aria-expanded')).toBe('false');

			await trigger.trigger('click');
			matches = false;
			notify();
			await nextTick();
			await nextTick();
			expect(wrapper.find('aside').exists()).toBe(true);
			matches = true;
			notify();
			await nextTick();
			await nextTick();
			expect(trigger.attributes('aria-expanded')).toBe('false');
			wrapper.unmount();
		});

		it('keeps the sidebar next to the page with a breakpoint of 0 or without collapsible', async () => {
			const wrapper = mountMobile(
				'<div><bo-sidebar-provider :mobile-breakpoint="0"><bo-sidebar collapsible /></bo-sidebar-provider><bo-sidebar-provider><bo-sidebar /></bo-sidebar-provider></div>',
			);
			await nextTick();
			await nextTick();
			expect(wrapper.findAll('aside')).toHaveLength(2);
			wrapper.unmount();
		});
	});
});
