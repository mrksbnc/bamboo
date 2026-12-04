import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoBreadcrumb from '#/components/bo-breadcrumb/bo-breadcrumb.vue';

describe('BoBreadcrumb', () => {
	it('renders links, current page, separators and label', () => {
		const w = mount(BoBreadcrumb, {
			props: {
				items: [
					{ label: 'Home', href: '/' },
					{ label: 'Settings', href: '/settings' },
					{ label: 'Profile' },
				],
				separator: '>',
			},
		});
		expect(w.find('nav').attributes('aria-label')).toBe('Breadcrumb');
		expect(w.findAll('a')).toHaveLength(2);
		expect(w.find('[aria-current="page"]').text()).toBe('Profile');
		expect(w.findAll('[aria-hidden="true"]')).toHaveLength(2);
	});

	describe('maxItems', () => {
		const items = ['Home', 'Workspace', 'Projects', 'Bamboo', 'Settings'].map((label) => ({
			label,
			href: `/${label}`,
		}));

		it('collapses the items after the first one, and shows them on click', async () => {
			const w = mount(BoBreadcrumb, { props: { items, maxItems: 3 }, attachTo: document.body });
			expect(w.findAll('li').map((item) => item.text())).toEqual([
				'Home',
				'',
				'Bamboo',
				'Settings',
			]);
			const button = w.get('button');
			expect(button.attributes('aria-label')).toBe('Show all items');
			button.element.focus();
			await button.trigger('click');
			expect(w.findAll('li').map((item) => item.text())).toEqual(items.map((item) => item.label));
			expect(document.activeElement?.textContent?.trim()).toBe('Workspace');
			w.unmount();
		});

		it('shows every item that fits, and collapses new items again', async () => {
			const w = mount(BoBreadcrumb, { props: { items, maxItems: 5 } });
			expect(w.find('button').exists()).toBe(false);
			await w.setProps({ maxItems: 1 });
			expect(w.findAll('li')).toHaveLength(3);
			await w.get('button').trigger('click');
			expect(w.findAll('li')).toHaveLength(5);
			await w.setProps({ items: [...items] });
			expect(w.findAll('li')).toHaveLength(5);
			await w.setProps({ items: items.slice(1) });
			expect(w.findAll('li')).toHaveLength(3);
		});

		it('passes the hidden items to the ellipsis slot', () => {
			const w = mount(BoBreadcrumb, {
				props: { items, maxItems: 2 },
				slots: { ellipsis: `<template #ellipsis="{ items }">{{ items.length }} more</template>` },
			});
			expect(w.get('[data-slot="breadcrumb-ellipsis"]').text()).toBe('3 more');
		});
	});
});
