import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoTagsInput from '#/components/bo-tags-input/bo-tags-input.vue';

describe('BoTagsInput', () => {
	it('adds and removes tags through the keyboard and controls', async () => {
		const wrapper = mount(BoTagsInput, { props: { modelValue: [] } });
		const input = wrapper.find('input');
		await input.setValue('vue');
		await input.trigger('keydown', { key: 'Enter' });
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['vue']]);
		expect(wrapper.find('.bo-tags-input__tag').text()).toContain('vue');
		await wrapper.find('button').trigger('click');
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
	});

	it('does not add duplicates by default and respects maxTags', async () => {
		const wrapper = mount(BoTagsInput, { props: { modelValue: ['vue'], maxTags: 1 } });
		const input = wrapper.find('input');
		await input.setValue('vue');
		await input.trigger('keydown', { key: 'Enter' });
		expect(wrapper.emitted('update:modelValue')).toBeUndefined();
		await input.setValue('react');
		await input.trigger('keydown', { key: 'Enter' });
		expect(wrapper.emitted('update:modelValue')).toBeUndefined();
	});

	it('hides the placeholder once maxTags tags are added', async () => {
		const wrapper = mount(BoTagsInput, {
			props: { modelValue: [], maxTags: 1, placeholder: 'Add a tag' },
		});
		expect(wrapper.find('input').attributes('placeholder')).toBe('Add a tag');
		await wrapper.setProps({ modelValue: ['vue'] });
		expect(wrapper.find('input').attributes('placeholder')).toBeUndefined();
	});

	it('renders a plain text box inside a labelled group', () => {
		const wrapper = mount(BoTagsInput, { props: { id: 'tags', label: 'Tags' } });
		const input = wrapper.find('input');
		expect(input.attributes('role')).toBeUndefined();
		expect(input.attributes('aria-expanded')).toBeUndefined();
		expect(input.attributes('id')).toBe('tags');
		const group = wrapper.find('[role="group"]');
		expect(group.attributes('aria-labelledby')).toBe(wrapper.find('label').attributes('id'));
	});

	it('removes tags with a named icon button', () => {
		const wrapper = mount(BoTagsInput, { props: { modelValue: ['vue'] } });
		const button = wrapper.find('.bo-tags-input__remove');
		expect(button.attributes('aria-label')).toBe('Remove vue');
		expect(button.text()).toBe('');
		expect(button.find('.bo-icon').exists()).toBe(true);
	});

	it('adds every delimited tag when used with v-model', async () => {
		const wrapper = mount(BoTagsInput, {
			props: {
				modelValue: [],
				'onUpdate:modelValue': (value: string[]) => wrapper.setProps({ modelValue: value }),
			},
		});
		await wrapper.find('input').setValue('vue,react,svelte');
		expect(wrapper.props('modelValue')).toEqual(['vue', 'react']);
		expect((wrapper.find('input').element as HTMLInputElement).value).toBe('svelte');
	});
});
