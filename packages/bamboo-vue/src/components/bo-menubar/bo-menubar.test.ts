import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import BoMenubarItem from '#/components/bo-menubar/bo-menubar-item.vue';
import BoMenubarLabel from '#/components/bo-menubar/bo-menubar-label.vue';
import BoMenubarSeparator from '#/components/bo-menubar/bo-menubar-separator.vue';
import BoMenubarSubTrigger from '#/components/bo-menubar/bo-menubar-sub-trigger.vue';
import BoMenubarTrigger from '#/components/bo-menubar/bo-menubar-trigger.vue';
import BoMenubar from '#/components/bo-menubar/bo-menubar.vue';

describe('BoMenubar', () => {
	it('renders a labelled menubar and opens a menu', async () => {
		const wrapper = mount(BoMenubar, {
			global: {
				components: { BoMenubarTrigger, BoMenubarItem, BoMenubarLabel, BoMenubarSeparator, BoIcon },
			},
			slots: {
				default:
					'<bo-menubar-trigger label="File"><bo-menubar-label>File actions</bo-menubar-label><bo-menubar-separator /><bo-menubar-item value="Open" /></bo-menubar-trigger>',
			},
		});
		expect(wrapper.find('[role="menubar"]').exists()).toBe(true);
		expect(wrapper.attributes('data-placement')).toBe('top');
		await wrapper.find('[role="menuitem"]').trigger('click');
		expect(wrapper.find('[role="menu"]').exists()).toBe(true);
		expect(wrapper.attributes('data-state')).toBe('open');
	});

	it('renders start, main, and end slots in a floating shell', () => {
		const wrapper = mount(BoMenubar, {
			slots: {
				start: '<span data-slot="start">Brand</span>',
				main: '<span data-slot="main">Menus</span>',
				end: '<span data-slot="end">Actions</span>',
			},
		});

		expect(wrapper.element.tagName).toBe('NAV');
		expect(wrapper.find('[data-slot="start"]').exists()).toBe(true);
		expect(wrapper.find('[data-slot="main"]').exists()).toBe(true);
		expect(wrapper.find('[data-slot="end"]').exists()).toBe(true);
		expect(wrapper.classes()).toContain('bo-menubar--top');
	});

	it('supports menubar and dropdown keyboard navigation', async () => {
		const wrapper = mount(BoMenubar, {
			attachTo: document.body,
			global: { components: { BoMenubarTrigger, BoMenubarItem, BoIcon } },
			slots: {
				default:
					'<bo-menubar-trigger label="File"><bo-menubar-item value="Open" /></bo-menubar-trigger><bo-menubar-trigger label="Edit"><bo-menubar-item value="Undo" /></bo-menubar-trigger>',
			},
		});
		const triggers = wrapper.findAll('[data-menubar-trigger]');

		await triggers[0]!.trigger('keydown', { key: 'ArrowRight' });
		expect(document.activeElement).toBe(triggers[1]!.element);
		await triggers[1]!.trigger('keydown', { key: 'Home' });
		expect(document.activeElement).toBe(triggers[0]!.element);
		await triggers[0]!.trigger('keydown', { key: 'End' });
		expect(document.activeElement).toBe(triggers[1]!.element);
		await triggers[1]!.trigger('keydown', { key: 'ArrowLeft' });
		expect(document.activeElement).toBe(triggers[0]!.element);

		await triggers[1]!.trigger('keydown', { key: 'ArrowDown' });
		const secondMenu = wrapper.find('[role="menu"]');
		const secondItem = secondMenu.find('[role="menuitem"]');
		expect(triggers[1]!.attributes('aria-expanded')).toBe('true');
		expect(triggers[1]!.attributes('aria-controls')).toBe(secondMenu.attributes('id'));
		expect(document.activeElement).toBe(secondItem.element);

		await secondItem.trigger('keydown', { key: 'Escape' });
		expect(triggers[1]!.attributes('aria-expanded')).toBe('false');
		expect(document.activeElement).toBe(triggers[1]!.element);
	});

	it('skips disabled triggers and closes open menus from outside clicks', async () => {
		const wrapper = mount(BoMenubar, {
			attachTo: document.body,
			global: { components: { BoMenubarTrigger, BoMenubarItem, BoIcon } },
			slots: {
				default:
					'<BoMenubarTrigger label="Disabled" disabled /><BoMenubarTrigger label="Enabled"><BoMenubarItem value="Open" /></BoMenubarTrigger>',
			},
		});
		const triggers = wrapper.findAll('[data-menubar-trigger]');
		await triggers[1]!.trigger('keydown', { key: 'ArrowRight' });
		expect(document.activeElement).toBe(triggers[1]!.element);
		await triggers[1]!.trigger('click');
		expect(triggers[1]!.attributes('aria-expanded')).toBe('true');
		document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
		await wrapper.vm.$nextTick();
		expect(triggers[1]!.attributes('aria-expanded')).toBe('false');
		wrapper.unmount();
	});

	it('supports nested submenu keyboard controls', async () => {
		const wrapper = mount(BoMenubar, {
			attachTo: document.body,
			global: { components: { BoMenubarSubTrigger, BoMenubarItem } },
			slots: {
				default:
					'<BoMenubarSubTrigger value="More"><BoMenubarItem value="Nested one" /><BoMenubarItem value="Nested two" /></BoMenubarSubTrigger>',
			},
		});
		const trigger = wrapper.find('[role="menuitem"]');
		await trigger.trigger('keydown', { key: 'ArrowRight' });
		await wrapper.vm.$nextTick();
		expect(trigger.attributes('aria-expanded')).toBe('true');
		const submenu = wrapper.find('[role="menu"]');
		expect(document.activeElement?.textContent).toBe('Nested one');
		await submenu.trigger('keydown', { key: 'ArrowLeft' });
		expect(trigger.attributes('aria-expanded')).toBe('false');
		expect(document.activeElement).toBe(trigger.element);
		wrapper.unmount();
	});

	function mountMenus() {
		return mount(BoMenubar, {
			attachTo: document.body,
			global: { components: { BoMenubarTrigger, BoMenubarItem, BoMenubarSubTrigger } },
			slots: {
				default:
					'<bo-menubar-trigger id="file" label="File"><bo-menubar-item value="New" /><bo-menubar-sub-trigger id="share" value="Share"><bo-menubar-item value="Mail" /></bo-menubar-sub-trigger><bo-menubar-item value="Quit" /></bo-menubar-trigger><bo-menubar-trigger id="off" label="Off" disabled /><bo-menubar-trigger id="edit" label="Edit"><bo-menubar-item value="Undo" /></bo-menubar-trigger>',
			},
		});
	}

	it('has one tab stop, which follows focus', async () => {
		const wrapper = mountMenus();
		await nextTick();
		const tabindex = (id: string) => wrapper.get(`#${id}`).attributes('tabindex');
		expect([tabindex('file'), tabindex('edit')]).toEqual(['0', '-1']);
		await wrapper.get('#file').trigger('keydown', { key: 'ArrowRight' });
		expect(document.activeElement?.id).toBe('edit');
		expect([tabindex('file'), tabindex('edit')]).toEqual(['-1', '0']);
		wrapper.unmount();
	});

	it('moves between menus and through a submenu with the arrow keys', async () => {
		const wrapper = mountMenus();
		await nextTick();
		await wrapper.get('#file').trigger('keydown', { key: 'ArrowDown' });
		await nextTick();
		expect(document.activeElement?.textContent).toContain('New');
		const press = async (key: string) => {
			document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
			// Vue ignores an event that fires in the millisecond in which its handler was attached.
			await new Promise((resolve) => setTimeout(resolve, 5));
		};
		await press('ArrowDown');
		expect(document.activeElement?.id).toBe('share');
		await press('ArrowDown');
		expect(document.activeElement?.textContent).toContain('Quit');
		await press('ArrowUp');
		await press('ArrowRight');
		expect(document.activeElement?.textContent).toContain('Mail');
		await press('ArrowLeft');
		expect(document.activeElement?.id).toBe('share');
		await press('ArrowDown');
		await press('ArrowRight');
		expect(wrapper.get('#edit').attributes('aria-expanded')).toBe('true');
		expect(document.activeElement?.textContent).toContain('Undo');
		wrapper.unmount();
	});

	it('switches the open menu on hover and closes it on Tab', async () => {
		const wrapper = mountMenus();
		await nextTick();
		await wrapper.get('#edit').trigger('mouseenter');
		expect(wrapper.get('#edit').attributes('aria-expanded')).toBe('false');
		await wrapper.get('#file').trigger('click');
		await wrapper.get('#edit').trigger('mouseenter');
		expect(wrapper.get('#file').attributes('aria-expanded')).toBe('false');
		expect(wrapper.get('#edit').attributes('aria-expanded')).toBe('true');
		await wrapper.get('#edit').trigger('keydown', { key: 'Tab' });
		expect(wrapper.get('#edit').attributes('aria-expanded')).toBe('false');
		wrapper.unmount();
	});

	it('moves between menus with the mirrored arrow keys in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(BoMenubar, {
			attachTo: document.body,
			global: { components: { BoMenubarTrigger, BoMenubarItem, BoIcon } },
			slots: {
				default:
					'<bo-menubar-trigger label="File"><bo-menubar-item value="Open" /></bo-menubar-trigger><bo-menubar-trigger label="Edit"><bo-menubar-item value="Undo" /></bo-menubar-trigger>',
			},
		});
		try {
			const triggers = wrapper.findAll('[data-menubar-trigger]');
			await triggers[0]!.trigger('keydown', { key: 'ArrowLeft' });
			expect(document.activeElement).toBe(triggers[1]!.element);
			await triggers[1]!.trigger('keydown', { key: 'ArrowRight' });
			expect(document.activeElement).toBe(triggers[0]!.element);

			await triggers[0]!.trigger('keydown', { key: 'ArrowDown' });
			await wrapper.find('[role="menu"]').trigger('keydown', { key: 'ArrowLeft' });
			await nextTick();
			expect(triggers[1]!.attributes('aria-expanded')).toBe('true');
		} finally {
			wrapper.unmount();
			document.body.style.direction = '';
		}
	});
});
