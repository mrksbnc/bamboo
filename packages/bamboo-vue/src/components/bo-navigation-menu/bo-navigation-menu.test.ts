import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { BoIcon } from '#/components/bo-icon/index.js';
import BoNavigationMenuItem from '#/components/bo-navigation-menu/bo-navigation-menu-item.vue';
import BoNavigationMenuTrigger from '#/components/bo-navigation-menu/bo-navigation-menu-trigger.vue';
import BoNavigationMenu from '#/components/bo-navigation-menu/bo-navigation-menu.vue';

describe('BoNavigationMenu', () => {
	it('renders links and trigger content', async () => {
		const wrapper = mount(BoNavigationMenu, {
			global: { components: { BoNavigationMenuItem, BoNavigationMenuTrigger, BoIcon } },
			slots: {
				default:
					'<bo-navigation-menu-item href="/" label="Home" /><bo-navigation-menu-trigger label="Products"><p>Flyout</p></bo-navigation-menu-trigger>',
			},
		});
		expect(wrapper.find('nav').exists()).toBe(true);
		expect(wrapper.find('a').text()).toContain('Home');
		await wrapper.find('[data-slot="navigation-menu-trigger"]').trigger('click');
		expect(wrapper.text()).toContain('Flyout');
	});

	it('keeps the arrow keys of a panel, and closes on Escape and outside pointers', async () => {
		const wrapper = mount(BoNavigationMenu, {
			attachTo: document.body,
			global: { components: { BoNavigationMenuItem, BoNavigationMenuTrigger, BoIcon } },
			slots: {
				default:
					'<bo-navigation-menu-trigger label="Products"><input /></bo-navigation-menu-trigger><bo-navigation-menu-trigger label="Docs">Docs</bo-navigation-menu-trigger>',
			},
		});
		const trigger = wrapper.get<HTMLElement>('[data-slot="navigation-menu-trigger"]');
		await trigger.trigger('click');
		const input = wrapper.get('input');
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		expect(wrapper.find(`#${trigger.attributes('aria-controls')}`).exists()).toBe(true);
		input.element.focus();
		await input.trigger('keydown', { key: 'ArrowRight' });
		expect(document.activeElement).toBe(input.element);
		await input.trigger('keydown', { key: 'Escape' });
		expect(wrapper.find('input').exists()).toBe(false);
		expect(document.activeElement).toBe(trigger.element);
		await trigger.trigger('click');
		document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
		await wrapper.vm.$nextTick();
		expect(wrapper.find('input').exists()).toBe(false);
		wrapper.unmount();
	});

	it('moves to the next trigger with ArrowLeft in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(BoNavigationMenu, {
			attachTo: document.body,
			global: { components: { BoNavigationMenuTrigger, BoIcon } },
			slots: {
				default:
					'<bo-navigation-menu-trigger label="Products">Products</bo-navigation-menu-trigger><bo-navigation-menu-trigger label="Docs">Docs</bo-navigation-menu-trigger>',
			},
		});
		try {
			const triggers = wrapper.findAll<HTMLElement>('[data-slot="navigation-menu-trigger"]');
			triggers[0]!.element.focus();
			await triggers[0]!.trigger('keydown', { key: 'ArrowLeft' });
			expect(document.activeElement).toBe(triggers[1]!.element);
			await triggers[1]!.trigger('keydown', { key: 'ArrowRight' });
			expect(document.activeElement).toBe(triggers[0]!.element);
		} finally {
			wrapper.unmount();
			document.body.style.direction = '';
		}
	});
});
