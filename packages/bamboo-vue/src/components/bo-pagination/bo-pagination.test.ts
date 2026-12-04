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
