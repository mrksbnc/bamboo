import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick, ref } from 'vue';
import BoDropdownCheckboxItem from '#/components/bo-dropdown/bo-dropdown-checkbox-item.vue';
import BoDropdownContent from '#/components/bo-dropdown/bo-dropdown-content.vue';
import BoDropdownItem from '#/components/bo-dropdown/bo-dropdown-item.vue';
import BoDropdownLabel from '#/components/bo-dropdown/bo-dropdown-label.vue';
import BoDropdownRadioGroup from '#/components/bo-dropdown/bo-dropdown-radio-group.vue';
import BoDropdownRadioItem from '#/components/bo-dropdown/bo-dropdown-radio-item.vue';
import BoDropdownSeparator from '#/components/bo-dropdown/bo-dropdown-separator.vue';
import BoDropdownSub from '#/components/bo-dropdown/bo-dropdown-sub.vue';
import BoDropdownTrigger from '#/components/bo-dropdown/bo-dropdown-trigger.vue';
import BoDropdown from '#/components/bo-dropdown/bo-dropdown.vue';
import { BoIcon } from '#/components/bo-icon/index.js';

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

	it('toggles checkbox items and selects radio items', async () => {
		const grid = ref(false);
		const color = ref('blue');
		const wrapper = mount(
			{
				components: {
					BoDropdown,
					BoDropdownCheckboxItem,
					BoDropdownRadioGroup,
					BoDropdownRadioItem,
				},
				setup: () => ({ grid, color }),
				template: `<bo-dropdown>
					<bo-dropdown-checkbox-item v-model:checked="grid" shortcut="⌘G">Grid</bo-dropdown-checkbox-item>
					<bo-dropdown-radio-group v-model:value="color" aria-label="Color">
						<bo-dropdown-radio-item value="blue">Blue</bo-dropdown-radio-item>
						<bo-dropdown-radio-item value="green">Green</bo-dropdown-radio-item>
					</bo-dropdown-radio-group>
				</bo-dropdown>`,
			},
			{ attachTo: document.body },
		);
		await wrapper.get('button').trigger('click');
		const checkbox = wrapper.get('[role="menuitemcheckbox"]');
		expect(checkbox.attributes('aria-checked')).toBe('false');
		expect(checkbox.get('.bo-dropdown__item-shortcut').text()).toBe('⌘G');
		await checkbox.trigger('click');
		expect(grid.value).toBe(true);

		await wrapper.get('button').trigger('click');
		expect(wrapper.get('[role="menuitemcheckbox"]').attributes('aria-checked')).toBe('true');

		const group = wrapper.get('[role="group"]');
		expect(group.attributes('aria-label')).toBe('Color');
		const radios = group.findAll('[role="menuitemradio"]');
		expect(radios.map((radio) => radio.attributes('aria-checked'))).toEqual(['true', 'false']);
		await radios[1]!.trigger('click');
		expect(color.value).toBe('green');
		await wrapper.get('button').trigger('click');
		expect(
			wrapper.findAll('[role="menuitemradio"]').map((radio) => radio.attributes('aria-checked')),
		).toEqual(['false', 'true']);
		wrapper.unmount();
	});

	it('shows the selected radio item in the trigger, and keeps the width of the longest one', async () => {
		const sort = ref('newest');
		const wrapper = mount(
			{
				components: {
					BoDropdown,
					BoDropdownItem,
					BoDropdownRadioGroup,
					BoDropdownRadioItem,
					BoIcon,
				},
				setup: () => ({
					sort,
					items: [
						{ value: 'newest', label: 'Newest' },
						{ value: 'oldest', label: 'Oldest' },
						{ value: 'popular', label: 'Most popular' },
					],
				}),
				template: `<bo-dropdown>
					<template #trigger>Sort</template>
					<bo-dropdown-item>Refresh</bo-dropdown-item>
					<bo-dropdown-radio-group v-model:value="sort" aria-label="Sort">
						<bo-dropdown-radio-item v-for="item in items" :key="item.value" :value="item.value">
							<bo-icon icon="check" aria-hidden="true" />
							{{ item.label }}
						</bo-dropdown-radio-item>
					</bo-dropdown-radio-group>
				</bo-dropdown>`,
			},
			{ attachTo: document.body },
		);
		const trigger = wrapper.get('button');
		const value = trigger.get('.bo-dropdown__value');
		const sizers = value.findAll('.bo-dropdown__value-sizer');
		expect(value.get('span:not(.bo-dropdown__value-sizer)').text()).toBe('Newest');
		expect(sizers.map((sizer) => sizer.text())).toEqual(['Newest', 'Oldest', 'Most popular']);
		expect(sizers.every((sizer) => sizer.attributes('aria-hidden') === 'true')).toBe(true);

		await trigger.trigger('click');
		await wrapper.findAll('[role="menuitemradio"]')[2]!.trigger('click');
		expect(sort.value).toBe('popular');
		expect(wrapper.get('.bo-dropdown__value span:not(.bo-dropdown__value-sizer)').text()).toBe(
			'Most popular',
		);

		// A value that no item has shows no label, and the trigger keeps its width.
		sort.value = 'unknown';
		await nextTick();
		expect(wrapper.find('.bo-dropdown__value span:not(.bo-dropdown__value-sizer)').exists()).toBe(
			false,
		);
		expect(wrapper.findAll('.bo-dropdown__value-sizer')).toHaveLength(3);
		wrapper.unmount();
	});

	it('shows the first radio group outside submenus, with number values', () => {
		const wrapper = mount({
			components: { BoDropdown, BoDropdownRadioGroup, BoDropdownRadioItem, BoDropdownSub },
			setup: () => ({ zoom: 2, theme: 'dark' }),
			template: `<bo-dropdown>
				<template #trigger>Zoom</template>
				<bo-dropdown-sub label="Theme">
					<bo-dropdown-radio-group :value="theme">
						<bo-dropdown-radio-item value="dark">Dark</bo-dropdown-radio-item>
					</bo-dropdown-radio-group>
				</bo-dropdown-sub>
				<template v-if="true">
					<bo-dropdown-radio-group :value="zoom">
						<bo-dropdown-radio-item :value="1">100%</bo-dropdown-radio-item>
						<bo-dropdown-radio-item :value="2">200%</bo-dropdown-radio-item>
					</bo-dropdown-radio-group>
				</template>
				<bo-dropdown-radio-group value="b">
					<bo-dropdown-radio-item value="b">Other</bo-dropdown-radio-item>
				</bo-dropdown-radio-group>
			</bo-dropdown>`,
		});
		expect(wrapper.get('.bo-dropdown__value span:not(.bo-dropdown__value-sizer)').text()).toBe(
			'200%',
		);
		expect(wrapper.findAll('.bo-dropdown__value-sizer').map((sizer) => sizer.text())).toEqual([
			'100%',
			'200%',
		]);
	});

	it('shows no selection with hideSelection, without a radio group, or with its own trigger', () => {
		const group = `<bo-dropdown-radio-group value="a">
			<bo-dropdown-radio-item value="a">Alpha</bo-dropdown-radio-item>
		</bo-dropdown-radio-group>`;
		const global = {
			components: {
				BoDropdownContent,
				BoDropdownItem,
				BoDropdownRadioGroup,
				BoDropdownRadioItem,
				BoDropdownTrigger,
			},
		};
		const hidden = mount(BoDropdown, {
			props: { hideSelection: true, ariaLabel: 'Sort' },
			global,
			slots: { default: group, trigger: 'Sort' },
		});
		expect(hidden.get('button').text()).toBe('Sort');
		expect(hidden.find('.bo-dropdown__value').exists()).toBe(false);

		const actions = mount(BoDropdown, {
			global,
			slots: { default: '<bo-dropdown-item>Rename</bo-dropdown-item>', trigger: 'Actions' },
		});
		expect(actions.find('.bo-dropdown__value').exists()).toBe(false);

		const parts = mount(BoDropdown, {
			global,
			slots: {
				default: `<bo-dropdown-trigger>Sort</bo-dropdown-trigger>
					<bo-dropdown-content>${group}</bo-dropdown-content>`,
			},
		});
		expect(parts.get('button').text()).toBe('Sort');
		expect(parts.find('.bo-dropdown__value').exists()).toBe(false);
	});

	it('closes after a choice, and requires a radio group', async () => {
		const wrapper = mount(BoDropdown, {
			attachTo: document.body,
			props: { open: true },
			global: { components: { BoDropdownCheckboxItem } },
			slots: { default: '<bo-dropdown-checkbox-item>Grid</bo-dropdown-checkbox-item>' },
		});
		await wrapper.get('[role="menuitemcheckbox"]').trigger('click');
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
		wrapper.unmount();
		expect(() => mount(BoDropdownRadioItem, { props: { value: 'a' } })).toThrow(
			'BoDropdownRadioGroup',
		);
	});

	it('moves through a submenu with the keyboard and closes the menu from it', async () => {
		const wrapper = mount(BoDropdown, {
			attachTo: document.body,
			global: { components: { BoDropdownItem, BoDropdownSub } },
			slots: {
				default:
					'<bo-dropdown-item>Back</bo-dropdown-item><bo-dropdown-sub label="Share"><bo-dropdown-item>Mail</bo-dropdown-item><bo-dropdown-item>Chat</bo-dropdown-item></bo-dropdown-sub>',
			},
		});
		const root = wrapper.get('button');
		await root.trigger('keydown', { key: 'ArrowUp' });
		await nextTick();
		const active = () => document.activeElement as HTMLElement;
		expect(active().textContent?.trim()).toBe('Share');
		expect(active().getAttribute('aria-expanded')).toBe('false');

		active().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
		await flushPromises();
		expect(active().textContent).toBe('Mail');
		active().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
		expect(active().textContent).toBe('Chat');
		active().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		await flushPromises();
		expect(active().textContent?.trim()).toBe('Share');
		expect(wrapper.findAll('[role="menu"]')).toHaveLength(1);

		active().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
		await flushPromises();
		active().click();
		await flushPromises();
		expect(wrapper.find('[role="menu"]').exists()).toBe(false);
		expect(document.activeElement).toBe(root.element);
		wrapper.unmount();
	});
});
