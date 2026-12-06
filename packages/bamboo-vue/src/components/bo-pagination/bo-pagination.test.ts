import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoPagination from '#/components/bo-pagination/bo-pagination.vue';

describe('BoPagination', () => {
	it('renders current page accessibly and updates page navigation', async () => {
		const w = mount(BoPagination, { props: { total: 50, pageSize: 10, page: 2 } });
		expect(w.find('[aria-current="page"]').text()).toBe('2');
		await w.find('[aria-label="Next page"]').trigger('click');
		expect(w.emitted('update:page')).toEqual([[3]]);
		await w.find('[aria-label="Previous page"]').trigger('click');
		expect(w.emitted('update:page')).toEqual([[3], [2]]);
	});

	it('renders the same number of items on every page', () => {
		const items = (page: number, siblingCount?: number): string[] =>
			mount(BoPagination, { props: { total: 200, pageSize: 10, page, siblingCount } })
				.findAll('.bo-pagination__item')
				.slice(1, -1)
				.map((item) => (item.find('.bo-pagination__ellipsis').exists() ? '...' : item.text()));

		expect(items(1)).toEqual(['1', '2', '3', '4', '5', '...', '20']);
		expect(items(4)).toEqual(['1', '2', '3', '4', '5', '...', '20']);
		expect(items(5)).toEqual(['1', '...', '4', '5', '6', '...', '20']);
		expect(items(16)).toEqual(['1', '...', '15', '16', '17', '...', '20']);
		expect(items(17)).toEqual(['1', '...', '16', '17', '18', '19', '20']);
		expect(items(18)).toEqual(['1', '...', '16', '17', '18', '19', '20']);
		expect(items(20)).toEqual(['1', '...', '16', '17', '18', '19', '20']);
		for (let page = 1; page <= 20; page++) {
			expect(items(page, 2)).toHaveLength(9);
		}
	});

	it('renders buttons that do not submit a form and accepts other labels', () => {
		const wrapper = mount(BoPagination, {
			props: {
				total: 30,
				labels: { previousPage: 'Back', page: (page: number) => `Show page ${page}` },
			},
		});
		const buttons = wrapper.findAll('button');
		expect(buttons.every((button) => button.attributes('type') === 'button')).toBe(true);
		expect(buttons[0]!.attributes('aria-label')).toBe('Back');
		expect(buttons[1]!.attributes('aria-label')).toBe('Show page 1');
	});
});
