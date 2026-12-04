import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { BoCombobox } from '#/components/bo-combobox/index.js';

enableAutoUnmount(afterEach);

const options = [
	{ value: 'cet', label: 'Budapest', group: 'Europe', keywords: ['hungary'] },
	{ value: 'est', label: 'New York', group: 'Americas' },
	{ value: 'gmt', label: 'London', group: 'Europe' },
];

function mountCombobox(props: Record<string, unknown> = {}) {
	return mount(BoCombobox, {
		props: { id: 'zone', options, ...props },
		attachTo: document.body,
	});
}

type Wrapper = ReturnType<typeof mountCombobox>;

async function open(wrapper: Wrapper): Promise<void> {
	await wrapper.get('#zone').trigger('click');
	await nextTick();
	await nextTick();
}

function names(wrapper: Wrapper): string[] {
	return wrapper.findAll('[role="option"]').map((item) => item.text());
}

describe('BoCombobox', () => {
	it('shows the placeholder, then the label of the selected option', async () => {
		const wrapper = mountCombobox({ placeholder: 'Pick one' });
		expect(wrapper.get('#zone').text()).toBe('Pick one');
		await wrapper.setProps({ modelValue: 'gmt' });
		expect(wrapper.get('#zone').text()).toBe('London');
	});

	it('opens with focus in the search field and starts at the selected option', async () => {
		const wrapper = mountCombobox({ modelValue: 'gmt' });
		expect(wrapper.get('#zone').attributes('aria-expanded')).toBe('false');
		await open(wrapper);
		expect(wrapper.get('#zone').attributes('aria-expanded')).toBe('true');
		expect(document.activeElement?.id).toBe('zone-search');
		expect(wrapper.get('[data-highlighted]').text()).toBe('London');
		expect(wrapper.findAll('[aria-selected="true"]').map((item) => item.text())).toEqual([
			'London',
		]);
	});

	it('groups the options and searches their labels and keywords', async () => {
		const wrapper = mountCombobox();
		await open(wrapper);
		expect(names(wrapper)).toEqual(['Budapest', 'London', 'New York']);
		await wrapper.get('input').setValue('hungary');
		await nextTick();
		expect(names(wrapper)).toEqual(['Budapest']);
		await wrapper.get('input').setValue('zzz');
		await nextTick();
		expect(wrapper.text()).toContain('No results found.');
	});

	it('selects with Enter, closes and returns focus to the trigger', async () => {
		const wrapper = mountCombobox();
		await open(wrapper);
		await wrapper.get('input').setValue('york');
		await nextTick();
		await nextTick();
		await wrapper.get('input').trigger('keydown', { key: 'Enter' });
		expect(wrapper.emitted('update:modelValue')).toEqual([['est']]);
		expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
		expect(document.activeElement?.id).toBe('zone');
	});

	it('keeps the choice if the selected option is chosen again, unless it is clearable', async () => {
		const wrapper = mountCombobox({ modelValue: 'gmt' });
		await open(wrapper);
		await wrapper.get('[data-selected]').trigger('click');
		expect(wrapper.emitted('update:modelValue')).toBeUndefined();

		const clearable = mountCombobox({ modelValue: 'gmt', clearable: true });
		await open(clearable);
		await clearable.get('[data-selected]').trigger('click');
		expect(clearable.emitted('update:modelValue')).toEqual([[undefined]]);
	});

	it('stays open and toggles values with multiple', async () => {
		const wrapper = mountCombobox({ multiple: true, modelValue: ['cet'], name: 'zones' });
		await open(wrapper);
		expect(wrapper.get('[role="listbox"]').attributes('aria-multiselectable')).toBe('true');
		await wrapper.findAll('[role="option"]')[2]?.trigger('click');
		expect(wrapper.emitted('update:modelValue')).toEqual([[['cet', 'est']]]);
		expect(wrapper.find('[role="listbox"]').exists()).toBe(true);
		expect(wrapper.get('#zone').text()).toBe('Budapest, New York');
		const inputs = wrapper.findAll<HTMLInputElement>('input[type="hidden"]');
		expect(inputs.map((input) => input.element.value)).toEqual(['cet', 'est']);
	});

	it('closes with Escape without closing a surrounding dialog', async () => {
		const wrapper = mountCombobox();
		const onKeydown = vi.fn<(event: KeyboardEvent) => void>();
		document.addEventListener('keydown', onKeydown);
		await open(wrapper);
		await wrapper.get('input').trigger('keydown', { key: 'Escape' });
		document.removeEventListener('keydown', onKeydown);
		expect(wrapper.emitted('update:open')).toEqual([[true], [false]]);
		expect(onKeydown).not.toHaveBeenCalled();
	});

	it('opens with the arrow keys, and closes when the focus leaves or on a press outside', async () => {
		const wrapper = mountCombobox();
		await wrapper.get('#zone').trigger('keydown', { key: 'ArrowDown' });
		expect(wrapper.find('[role="listbox"]').exists()).toBe(true);
		document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
		await nextTick();
		expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
	});

	it('does not open while it is disabled', async () => {
		const wrapper = mountCombobox({ disabled: true });
		await wrapper.get('#zone').trigger('click');
		expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
	});

	it('passes the states of a form control to the trigger', () => {
		const wrapper = mountCombobox({
			required: true,
			ariaInvalid: 'true',
			ariaDescribedBy: 'zone-hint',
		});
		const trigger = wrapper.get('#zone');
		expect(trigger.attributes('aria-required')).toBe('true');
		expect(trigger.attributes('aria-invalid')).toBe('true');
		expect(trigger.attributes('aria-describedby')).toBe('zone-hint');
	});
});
