import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import BoContextMenuCheckboxItem from '#/components/bo-context-menu/bo-context-menu-checkbox-item.vue';
import BoContextMenuContent from '#/components/bo-context-menu/bo-context-menu-content.vue';
import BoContextMenuItem from '#/components/bo-context-menu/bo-context-menu-item.vue';
import BoContextMenuLabel from '#/components/bo-context-menu/bo-context-menu-label.vue';
import BoContextMenuRadioGroup from '#/components/bo-context-menu/bo-context-menu-radio-group.vue';
import BoContextMenuRadioItem from '#/components/bo-context-menu/bo-context-menu-radio-item.vue';
import BoContextMenuSeparator from '#/components/bo-context-menu/bo-context-menu-separator.vue';
import BoContextMenuSub from '#/components/bo-context-menu/bo-context-menu-sub.vue';
import BoContextMenuTrigger from '#/components/bo-context-menu/bo-context-menu-trigger.vue';
import BoContextMenu from '#/components/bo-context-menu/bo-context-menu.vue';

describe('BoContextMenu', () => {
	it('opens at the pointer and closes after selecting an item', async () => {
		const wrapper = mount(BoContextMenu, {
			slots: {
				default: defineComponent({
					components: {
						BoContextMenuTrigger,
						BoContextMenuContent,
						BoContextMenuItem,
						BoContextMenuLabel,
						BoContextMenuSeparator,
					},
					template:
						'<BoContextMenuTrigger>Target</BoContextMenuTrigger><BoContextMenuContent><BoContextMenuLabel>Actions</BoContextMenuLabel><BoContextMenuSeparator /><BoContextMenuItem>Rename</BoContextMenuItem></BoContextMenuContent>',
				}),
			},
		});

		await wrapper
			.find('.bo-context-menu-trigger')
			.trigger('contextmenu', { clientX: 20, clientY: 30 });
		await nextTick();
		expect(document.body.textContent).toContain('Rename');
		await document.body
			.querySelector('[role="menuitem"]')
			?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
		await nextTick();
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
		wrapper.unmount();
	});

	it('clamps the position, focuses content, and navigates menu items', async () => {
		const wrapper = mount(BoContextMenu, {
			attachTo: document.body,
			global: {
				components: { BoContextMenuTrigger, BoContextMenuContent, BoContextMenuItem },
			},
			slots: {
				default:
					'<BoContextMenuTrigger>Target</BoContextMenuTrigger><BoContextMenuContent><BoContextMenuItem>One</BoContextMenuItem><BoContextMenuItem>Two</BoContextMenuItem></BoContextMenuContent>',
			},
		});

		await wrapper.find('.bo-context-menu-trigger').trigger('contextmenu', {
			clientX: 0,
			clientY: 2,
		});
		await nextTick();
		const content = document.body.querySelector<HTMLElement>('[role="menu"]');
		expect(content?.style.left).toBe('8px');
		expect(content?.style.top).toBe('8px');
		expect(document.activeElement).toBe(content);

		await content?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
		expect(document.activeElement?.textContent).toBe('Two');
		await content?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		await nextTick();
		expect(document.body.querySelector('[role="menu"]')).toBeNull();
		wrapper.unmount();
	});

	it('supports checkbox and radio item state', async () => {
		const checked = ref(true);
		const selected = ref<string | number | undefined>('compact');
		const wrapper = mount(BoContextMenu, {
			attachTo: document.body,
			slots: {
				default: () => [
					h(BoContextMenuTrigger, null, () => 'Target'),
					h(BoContextMenuContent, null, () => [
						h(
							BoContextMenuCheckboxItem,
							{
								checked: checked.value,
								'onUpdate:checked': (value: boolean) => (checked.value = value),
							},
							() => 'Grid',
						),
						h(
							BoContextMenuRadioGroup,
							{
								value: selected.value,
								'onUpdate:value': (value: string | number | undefined) => (selected.value = value),
							},
							() => [
								h(BoContextMenuRadioItem, { value: 'comfortable' }, () => 'Comfortable'),
								h(BoContextMenuRadioItem, { value: 'compact' }, () => 'Compact'),
							],
						),
					]),
				],
			},
		});
		await wrapper
			.find('.bo-context-menu-trigger')
			.trigger('contextmenu', { clientX: 40, clientY: 50 });
		await nextTick();

		const checkbox = document.body.querySelector<HTMLElement>('[role="menuitemcheckbox"]')!;
		expect(checkbox.getAttribute('aria-checked')).toBe('true');
		checkbox.click();
		await nextTick();
		expect(checked.value).toBe(false);

		await wrapper
			.find('.bo-context-menu-trigger')
			.trigger('contextmenu', { clientX: 40, clientY: 50 });
		await nextTick();
		const radios = document.body.querySelectorAll<HTMLElement>('[role="menuitemradio"]');
		expect(radios[1]?.getAttribute('aria-checked')).toBe('true');
		wrapper.unmount();
	});

	it('respects the outside and escape close flags', async () => {
		const wrapper = mount(BoContextMenu, {
			props: { closeOnOutside: false, closeOnEscape: false },
			attachTo: document.body,
			global: { components: { BoContextMenuTrigger, BoContextMenuContent } },
			slots: {
				default:
					'<BoContextMenuTrigger>Target</BoContextMenuTrigger><BoContextMenuContent>Menu</BoContextMenuContent>',
			},
		});
		await wrapper
			.find('.bo-context-menu-trigger')
			.trigger('contextmenu', { clientX: 40, clientY: 50 });
		await nextTick();
		document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
		document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		expect(document.body.textContent).toContain('Menu');
		wrapper.unmount();
	});

	it('keeps the whole menu in the viewport and restores focus', async () => {
		const width = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(200);
		const height = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(100);
		const before = document.createElement('button');
		document.body.append(before);
		before.focus();
		const wrapper = mount(BoContextMenu, {
			attachTo: document.body,
			slots: {
				default: defineComponent({
					components: {
						BoContextMenuTrigger,
						BoContextMenuContent,
						BoContextMenuItem,
						BoContextMenuCheckboxItem,
					},
					template:
						'<BoContextMenuTrigger>Target</BoContextMenuTrigger><BoContextMenuContent data-extra="yes"><BoContextMenuItem>One</BoContextMenuItem><BoContextMenuCheckboxItem>Two</BoContextMenuCheckboxItem></BoContextMenuContent>',
				}),
			},
		});
		await wrapper.find('.bo-context-menu-trigger').trigger('contextmenu', {
			clientX: window.innerWidth - 1,
			clientY: window.innerHeight - 1,
		});
		await nextTick();
		await nextTick();
		const menu = document.body.querySelector<HTMLElement>('[role="menu"]')!;
		expect(menu.style.left).toBe(`${window.innerWidth - 208}px`);
		expect(menu.style.top).toBe(`${window.innerHeight - 108}px`);
		expect(menu.dataset['extra']).toBe('yes');
		const press = (key: string) =>
			document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
		press('ArrowDown');
		press('ArrowDown');
		expect(document.activeElement?.getAttribute('role')).toBe('menuitemcheckbox');
		press('Escape');
		await nextTick();
		expect(document.activeElement).toBe(before);
		wrapper.unmount();
		before.remove();
		width.mockRestore();
		height.mockRestore();
	});

	it('shows shortcuts and closes the menu from a submenu', async () => {
		const wrapper = mount(BoContextMenu, {
			attachTo: document.body,
			props: { open: true },
			global: { components: { BoContextMenuContent, BoContextMenuItem, BoContextMenuSub } },
			slots: {
				default:
					'<bo-context-menu-content><bo-context-menu-item shortcut="⌘C">Copy</bo-context-menu-item><bo-context-menu-sub label="Share"><bo-context-menu-item>Mail</bo-context-menu-item></bo-context-menu-sub></bo-context-menu-content>',
			},
		});
		await nextTick();
		const menu = document.body.querySelector('[role="menu"]')!;
		expect(menu.querySelector('.bo-context-menu-item__shortcut')?.textContent).toBe('⌘C');
		const trigger = menu.querySelector<HTMLElement>('[aria-haspopup="menu"]')!;
		trigger.focus();
		trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
		await nextTick();
		await nextTick();
		expect(document.activeElement?.textContent).toBe('Mail');
		document.activeElement!.dispatchEvent(
			new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
		);
		await nextTick();
		expect(document.activeElement).toBe(trigger);
		expect(wrapper.emitted('update:open')).toBeUndefined();
		trigger.click();
		await nextTick();
		await nextTick();
		(document.activeElement as HTMLElement).click();
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
		wrapper.unmount();
	});
});
