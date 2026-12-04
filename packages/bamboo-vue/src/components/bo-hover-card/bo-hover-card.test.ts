import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick } from 'vue';
import BoHoverCardContent from '#/components/bo-hover-card/bo-hover-card-content.vue';
import BoHoverCardTrigger from '#/components/bo-hover-card/bo-hover-card-trigger.vue';
import BoHoverCard from '#/components/bo-hover-card/bo-hover-card.vue';

describe('BoHoverCard', () => {
	it('opens after its configured delay', async () => {
		vi.useFakeTimers();
		const wrapper = mount(BoHoverCard, {
			props: { openDelay: 10 },
			slots: {
				default: defineComponent({
					components: { BoHoverCardTrigger, BoHoverCardContent },
					template:
						'<BoHoverCardTrigger>Profile</BoHoverCardTrigger><BoHoverCardContent>Bio</BoHoverCardContent>',
				}),
			},
		});

		await wrapper.find('.bo-hover-card-trigger').trigger('mouseenter');
		vi.advanceTimersByTime(10);
		await nextTick();
		expect(document.body.textContent).toContain('Bio');
		wrapper.unmount();
		vi.useRealTimers();
	});

	it('closes at once on Escape', async () => {
		const wrapper = mount(BoHoverCard, {
			props: { open: true, 'onUpdate:open': (open: boolean) => wrapper.setProps({ open }) },
			slots: {
				default: defineComponent({
					components: { BoHoverCardTrigger, BoHoverCardContent },
					template:
						'<BoHoverCardTrigger>Profile</BoHoverCardTrigger><BoHoverCardContent data-extra="yes">Bio</BoHoverCardContent>',
				}),
			},
		});
		await nextTick();
		expect(document.body.querySelector('[data-extra="yes"]')).not.toBeNull();
		document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
		await nextTick();
		expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
		wrapper.unmount();
	});
});
