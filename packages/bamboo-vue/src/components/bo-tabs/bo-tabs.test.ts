import { mount } from '@vue/test-utils';
import type { BoTabsValue } from '@workspace/bamboo-core';
import { describe, expect, it } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import BoTabsContent from '#/components/bo-tabs/bo-tabs-content.vue';
import BoTabsList from '#/components/bo-tabs/bo-tabs-list.vue';
import BoTabsTrigger from '#/components/bo-tabs/bo-tabs-trigger.vue';
import BoTabs from '#/components/bo-tabs/bo-tabs.vue';

const TabsFixture = defineComponent({
	setup() {
		const value = ref<BoTabsValue | undefined>('first');
		return () =>
			h(
				BoTabs,
				{
					modelValue: value.value,
					'onUpdate:modelValue': (next: BoTabsValue | undefined) => (value.value = next),
				},
				{
					default: () => [
						h(BoTabsList, null, {
							default: () => [
								h(BoTabsTrigger, { value: 'first' }, () => 'First'),
								h(BoTabsTrigger, { value: 'second' }, () => 'Second'),
							],
						}),
						h(BoTabsContent, { value: 'first' }, () => 'First content'),
						h(BoTabsContent, { value: 'second' }, () => 'Second content'),
					],
				},
			);
	},
});

describe('BoTabs', () => {
	it('activates the default tab and switches on trigger click', async () => {
		const wrapper = mount(TabsFixture);
		const triggers = wrapper.findAll('[role="tab"]');

		expect(triggers[0]!.attributes('aria-selected')).toBe('true');
		await triggers[1]!.trigger('click');
		expect(triggers[1]!.attributes('aria-selected')).toBe('true');
		expect(wrapper.find('[role="tabpanel"]')?.text()).toContain('Second content');
	});

	it('supports manual activation, disabled tabs, and keyboard navigation', async () => {
		const wrapper = mount(BoTabs, {
			attachTo: document.body,
			props: { defaultValue: 'first', activationMode: 'manual', orientation: 'vertical' },
			global: { components: { BoTabsList, BoTabsTrigger, BoTabsContent } },
			slots: {
				default:
					'<BoTabsList><BoTabsTrigger value="first">First</BoTabsTrigger><BoTabsTrigger value="disabled" disabled>Disabled</BoTabsTrigger><BoTabsTrigger value="second">Second</BoTabsTrigger></BoTabsList><BoTabsContent value="first" forceMount>First content</BoTabsContent><BoTabsContent value="second">Second content</BoTabsContent>',
			},
		});
		const triggers = wrapper.findAll('[role="tab"]');
		expect(wrapper.attributes('data-orientation')).toBe('vertical');
		expect(triggers[1]?.attributes('disabled')).toBeDefined();
		await triggers[0]!.trigger('keydown', { key: 'ArrowDown' });
		expect(document.activeElement).toBe(triggers[2]!.element);
		expect(triggers[2]?.attributes('aria-selected')).toBe('false');
		await triggers[2]!.trigger('keydown', { key: 'Enter' });
		expect(triggers[2]?.attributes('aria-selected')).toBe('true');
		expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(2);
	});

	it('gives every group its own ids', () => {
		const wrapper = mount(() => [h(TabsFixture), h(TabsFixture)]);
		const ids = wrapper.findAll('[role="tab"]').map((tab) => tab.attributes('id'));
		expect(new Set(ids).size).toBe(4);
	});

	it('links each trigger to its panel', () => {
		const wrapper = mount(TabsFixture);
		expect(wrapper.find('[role="tab"]').attributes('aria-controls')).toBe(
			wrapper.find('[role="tabpanel"]').attributes('id'),
		);
	});

	it('skips a tab that becomes disabled after it mounts', async () => {
		const disabled = ref(false);
		const wrapper = mount(
			defineComponent({
				setup: () => () =>
					h(BoTabs, { defaultValue: 'a' }, () => [
						h(BoTabsList, null, () => [
							h(BoTabsTrigger, { value: 'a' }, () => 'A'),
							h(BoTabsTrigger, { value: 'b', disabled: disabled.value }, () => 'B'),
							h(BoTabsTrigger, { value: 'c' }, () => 'C'),
						]),
					]),
			}),
			{ attachTo: document.body },
		);
		disabled.value = true;
		await nextTick();
		const triggers = wrapper.findAll('[role="tab"]');
		await triggers[0]!.trigger('keydown', { key: 'ArrowRight' });
		expect(triggers[2]!.attributes('aria-selected')).toBe('true');
		wrapper.unmount();
	});

	it('applies the variant of the list', () => {
		const list = mount(BoTabsList);
		expect(list.classes()).toContain('bo-tabs__list--default');

		const line = mount(BoTabsList, { props: { variant: 'line' } });
		expect(line.classes()).toContain('bo-tabs__list--line');
		expect(line.classes()).not.toContain('bo-tabs__list--default');
	});

	it('moves to the next tab with ArrowLeft in right-to-left text', async () => {
		document.body.style.direction = 'rtl';
		const wrapper = mount(
			defineComponent({
				setup: () => () =>
					h(BoTabs, { defaultValue: 'a' }, () => [
						h(BoTabsList, null, () => [
							h(BoTabsTrigger, { value: 'a' }, () => 'A'),
							h(BoTabsTrigger, { value: 'b' }, () => 'B'),
						]),
					]),
			}),
			{ attachTo: document.body },
		);
		try {
			const triggers = wrapper.findAll('[role="tab"]');
			await triggers[0]!.trigger('keydown', { key: 'ArrowLeft' });
			expect(triggers[1]!.attributes('aria-selected')).toBe('true');
			await triggers[1]!.trigger('keydown', { key: 'ArrowRight' });
			expect(triggers[0]!.attributes('aria-selected')).toBe('true');
		} finally {
			wrapper.unmount();
			document.body.style.direction = '';
		}
	});
});
