import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { BoItem, BoItemGroup } from '#/components/bo-item/index.js';

describe('BoItem', () => {
	it('renders the title, the description and the filled slots', () => {
		const wrapper = mount(BoItem, {
			props: { title: 'Backups', description: 'Runs every night.' },
			slots: { media: 'media', actions: '<button>Edit</button>' },
		});
		expect(wrapper.get('[data-slot="item-title"]').text()).toBe('Backups');
		expect(wrapper.get('[data-slot="item-description"]').text()).toBe('Runs every night.');
		expect(wrapper.get('[data-slot="item-media"]').text()).toBe('media');
		expect(wrapper.find('[data-slot="item-actions"] button').exists()).toBe(true);
		expect(wrapper.find('[data-slot="item-header"]').exists()).toBe(false);
		expect(wrapper.find('[data-slot="item-footer"]').exists()).toBe(false);
	});

	it('applies the variant, the size and the media variant', () => {
		const wrapper = mount(BoItem, {
			props: { variant: 'outline', size: 'sm', mediaVariant: 'icon' },
			slots: { media: 'media' },
		});
		expect(wrapper.classes()).toEqual(['bo-item', 'bo-item--outline', 'bo-item--size-sm']);
		expect(wrapper.get('[data-slot="item-media"]').classes()).toContain('bo-item__media--icon');
	});

	it('links the title and keeps the actions outside of the link', () => {
		const wrapper = mount(BoItem, {
			props: { title: 'Backups', href: '#backups' },
			slots: { actions: '<button>Edit</button>' },
		});
		const link = wrapper.get('a');
		expect(link.attributes('href')).toBe('#backups');
		expect(link.text()).toBe('Backups');
		expect(link.find('button').exists()).toBe(false);
	});

	it('is a list item only inside a group', () => {
		expect(mount(BoItem).attributes('role')).toBeUndefined();

		const group = mount(BoItemGroup, {
			props: { ariaLabel: 'Services' },
			slots: { default: () => [h(BoItem, { title: 'One' }), h(BoItem, { title: 'Two' })] },
		});
		expect(group.attributes('role')).toBe('list');
		expect(group.attributes('aria-label')).toBe('Services');
		expect(group.findAll('[role="listitem"]')).toHaveLength(2);
	});
});
