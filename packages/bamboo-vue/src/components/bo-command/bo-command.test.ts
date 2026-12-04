import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';
import { matchesSearch } from '#/components/bo-command/filter.js';
import {
	BoCommand,
	BoCommandDialog,
	BoCommandEmpty,
	BoCommandGroup,
	BoCommandInput,
	BoCommandItem,
	BoCommandList,
	BoCommandSeparator,
	type BoCommandFilter,
} from '#/components/bo-command/index.js';

enableAutoUnmount(afterEach);

const onSelect = vi.fn<(value: string) => void>();

function menu() {
	return [
		h(BoCommandInput, { autofocus: true, placeholder: 'Search' }),
		h(BoCommandList, () => [
			h(BoCommandEmpty, () => 'Nothing found'),
			h(BoCommandGroup, { id: 'apps', heading: 'Apps' }, () => [
				h(BoCommandItem, { id: 'calendar', value: 'Calendar', onSelect }),
				h(BoCommandItem, { id: 'mail', value: 'Mail', disabled: true, onSelect }),
				h(BoCommandItem, { id: 'cafe', value: 'Café', keywords: ['coffee'], onSelect }),
			]),
			h(BoCommandSeparator),
			h(BoCommandGroup, { id: 'settings', heading: 'Settings' }, () => [
				h(BoCommandItem, { id: 'profile', value: 'Profile', onSelect }),
			]),
		]),
	];
}

function mountMenu(props: Record<string, unknown> = {}) {
	onSelect.mockClear();
	return mount(BoCommand, { props, slots: { default: menu }, attachTo: document.body });
}

type Wrapper = ReturnType<typeof mountMenu>;

function names(wrapper: Wrapper): string[] {
	return wrapper.findAll('[role="option"]').map((item) => item.text());
}

function highlighted(wrapper: Wrapper): string | undefined {
	return wrapper.find('[data-highlighted]').attributes('id');
}

async function settle(): Promise<void> {
	await nextTick();
	await nextTick();
}

describe('BoCommand', () => {
	it('connects the search field with the list and the highlighted item', async () => {
		const wrapper = mountMenu({ ariaLabel: 'Actions' });
		await settle();
		const input = wrapper.get('input');
		expect(input.attributes('aria-controls')).toBe(
			wrapper.get('[role="listbox"]').attributes('id'),
		);
		expect(input.attributes('aria-activedescendant')).toBe('calendar');
		expect(input.attributes('aria-label')).toBe('Actions');
		expect(wrapper.get('#apps').attributes('aria-labelledby')).toBe('apps-heading');
		expect(document.activeElement).toBe(input.element);
	});

	it('shows the items that match and hides empty groups and separators', async () => {
		const wrapper = mountMenu();
		await wrapper.get('input').setValue('prof');
		await settle();
		expect(names(wrapper)).toEqual(['Profile']);
		expect(wrapper.get('#apps').attributes('style')).toContain('display: none');
		expect(wrapper.find('[data-slot="command-separator"]').exists()).toBe(false);
		expect(highlighted(wrapper)).toBe('profile');
		expect(wrapper.emitted('update:search')).toEqual([['prof']]);

		await wrapper.get('input').setValue('');
		await settle();
		expect(names(wrapper)).toHaveLength(4);
		expect(highlighted(wrapper)).toBe('calendar');
	});

	it('shows the empty message if nothing matches', async () => {
		const wrapper = mountMenu();
		expect(wrapper.text()).not.toContain('Nothing found');
		await wrapper.get('input').setValue('zzz');
		await settle();
		expect(wrapper.text()).toContain('Nothing found');
		expect(wrapper.get('input').attributes('aria-activedescendant')).toBeUndefined();
	});

	it('moves with the arrow keys, skips disabled items and stops at the ends', async () => {
		const wrapper = mountMenu();
		await settle();
		const input = wrapper.get('input');
		await input.trigger('keydown', { key: 'ArrowUp' });
		expect(highlighted(wrapper)).toBe('calendar');
		await input.trigger('keydown', { key: 'ArrowDown' });
		expect(highlighted(wrapper)).toBe('cafe');
		await input.trigger('keydown', { key: 'End' });
		await input.trigger('keydown', { key: 'ArrowDown' });
		expect(highlighted(wrapper)).toBe('profile');
		await input.trigger('keydown', { key: 'Home' });
		expect(highlighted(wrapper)).toBe('calendar');
	});

	it('wraps around with loop', async () => {
		const wrapper = mountMenu({ loop: true });
		await settle();
		await wrapper.get('input').trigger('keydown', { key: 'ArrowUp' });
		expect(highlighted(wrapper)).toBe('profile');
		await wrapper.get('input').trigger('keydown', { key: 'ArrowDown' });
		expect(highlighted(wrapper)).toBe('calendar');
	});

	it('chooses with Enter and with a click, but not while an input method is active', async () => {
		const wrapper = mountMenu();
		await settle();
		await wrapper.get('input').trigger('keydown', { key: 'Enter', isComposing: true });
		expect(onSelect).not.toHaveBeenCalled();
		await wrapper.get('input').trigger('keydown', { key: 'Enter' });
		expect(onSelect).toHaveBeenLastCalledWith('Calendar');
		await wrapper.get('#profile').trigger('click');
		expect(onSelect).toHaveBeenLastCalledWith('Profile');
		await wrapper.get('#mail').trigger('click');
		expect(onSelect).toHaveBeenCalledTimes(2);
	});

	it('follows the pointer', async () => {
		const wrapper = mountMenu();
		await wrapper.get('#profile').trigger('pointermove');
		expect(highlighted(wrapper)).toBe('profile');
		await wrapper.get('#mail').trigger('pointermove');
		expect(highlighted(wrapper)).toBe('profile');
	});

	it('keeps every item without filtering, and uses a custom filter', async () => {
		const unfiltered = mountMenu({ shouldFilter: false });
		await unfiltered.get('input').setValue('zzz');
		await settle();
		expect(names(unfiltered)).toHaveLength(4);

		const filter = vi.fn<BoCommandFilter>((value) => value === 'Mail');
		const custom = mountMenu({ filter });
		await custom.get('input').setValue('x');
		await settle();
		expect(names(custom)).toEqual(['Mail']);
		expect(filter).toHaveBeenCalledWith('Café', 'x', ['coffee']);
	});

	it('matches every word in the value or the keywords without case and accents', () => {
		expect(matchesSearch('Café', 'cafe', [])).toBe(true);
		expect(matchesSearch('Café', 'COFFEE ca', ['coffee'])).toBe(true);
		expect(matchesSearch('Café', 'coffee tea', ['coffee'])).toBe(false);
	});
});

describe('BoCommandDialog', () => {
	it('focuses the search field, and closes with Escape', async () => {
		const wrapper = mount(BoCommandDialog, {
			props: { open: true, ariaLabel: 'Actions' },
			slots: { default: menu },
			attachTo: document.body,
			global: { stubs: { teleport: true, transition: true } },
		});
		await settle();
		const dialog = wrapper.get('[role="dialog"]');
		expect(dialog.attributes('aria-label')).toBe('Actions');
		expect(document.activeElement).toBe(wrapper.get('input').element);
		await wrapper.get('input').trigger('keydown', { key: 'Escape' });
		expect(wrapper.emitted('update:open')).toEqual([[false]]);
	});

	it('clears the search text when it opens', async () => {
		const wrapper = mount(BoCommandDialog, {
			props: { open: false, search: 'old' },
			slots: { default: menu },
			global: { stubs: { teleport: true, transition: true } },
		});
		await wrapper.setProps({ open: true });
		expect(wrapper.emitted('update:search')).toEqual([['']]);
	});
});
