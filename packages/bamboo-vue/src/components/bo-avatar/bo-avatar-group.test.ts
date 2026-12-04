import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoAvatarGroupCount from '#/components/bo-avatar/bo-avatar-group-count.vue';
import BoAvatarGroup from '#/components/bo-avatar/bo-avatar-group.vue';
import BoAvatar from '#/components/bo-avatar/bo-avatar.vue';

describe('BoAvatarGroup', () => {
	it('renders a named group with its avatars and a count', () => {
		const wrapper = mount(
			{
				components: { BoAvatar, BoAvatarGroup, BoAvatarGroupCount },
				template: `<bo-avatar-group aria-label="Members">
					<bo-avatar label="AL" />
					<bo-avatar-group-count size="lg" aria-label="3 more members">+3</bo-avatar-group-count>
				</bo-avatar-group>`,
			},
			{},
		);
		const group = wrapper.get('[data-slot="avatar-group"]');
		expect(group.attributes()).toMatchObject({ role: 'group', 'aria-label': 'Members' });
		expect(group.find('[data-slot="avatar"]').exists()).toBe(true);
		const count = group.get('[data-slot="avatar-group-count"]');
		expect(count.text()).toBe('+3');
		expect(count.classes()).toContain('bo-avatar-size-lg');
		expect(count.attributes()).toMatchObject({ role: 'img', 'aria-label': '3 more members' });
	});

	it('gives a count without a label no role', () => {
		const wrapper = mount(BoAvatarGroupCount, { slots: { default: '+1' } });
		expect(wrapper.attributes('role')).toBeUndefined();
		expect(wrapper.classes()).toContain('bo-avatar-size-default');
	});
});
