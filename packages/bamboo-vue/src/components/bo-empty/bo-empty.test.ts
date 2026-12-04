import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoEmpty from '#/components/bo-empty/bo-empty.vue';

describe('BoEmpty', () => {
	it('renders empty state content and action slot', () => {
		const w = mount(BoEmpty, {
			props: { title: 'Nothing here', description: 'Try again', role: 'status' },
			slots: { action: '<button>Retry</button>' },
		});
		expect(w.attributes('role')).toBe('status');
		expect(w.text()).toContain('Nothing here');
		expect(w.text()).toContain('Try again');
		expect(w.find('button').exists()).toBe(true);
	});

	it('applies the media variant', async () => {
		const wrapper = mount(BoEmpty, { slots: { media: '<i />' } });
		const media = wrapper.get('[data-slot="empty-media"]');
		expect(media.classes()).toContain('bo-empty__media--default');
		await wrapper.setProps({ mediaVariant: 'icon' });
		expect(media.classes()).toContain('bo-empty__media--icon');
	});
});
