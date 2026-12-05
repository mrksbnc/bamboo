import { enableAutoUnmount, mount } from '@vue/test-utils';
import type { BoTableAction } from '@workspace/bamboo-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h, type VNode } from 'vue';
import { BoDataTable } from '#/components/bo-data-table/index.js';

enableAutoUnmount(afterEach);

const columns = [
	{ key: 'name', label: 'Name', sortable: true },
	{ key: 'size', label: 'Size', sortable: true, searchable: false },
];
const rows = [
	{ id: 'c', name: 'Cherry', size: 3 },
	{ id: 'a', name: 'Apple', size: 10 },
	{ id: 'b', name: 'Banana', size: 2 },
];

function mountTable(
	props: Record<string, unknown> = {},
	slots: Record<string, (slotProps: Record<string, unknown>) => VNode> = {},
) {
	return mount(BoDataTable, {
		props: { id: 'fruit', columns, rows, rowKey: 'id', pageSize: 2, ...props },
		slots,
		attachTo: document.body,
	});
}

type Wrapper = ReturnType<typeof mountTable>;

function names(wrapper: Wrapper): string[] {
	return wrapper
		.findAll('.bo-table__body [role="row"]')
		.map((row) => row.findAll('.bo-table__value')[0]?.text() ?? row.text());
}

function button(wrapper: Wrapper, text: string) {
	return wrapper.findAll('button').find((item) => item.text() === text)!;
}

describe('BoDataTable', () => {
	it('shows one page and moves between the pages', async () => {
		const wrapper = mountTable();
		expect(names(wrapper)).toEqual(['Cherry', 'Apple']);
		expect(wrapper.text()).toContain('Page 1 of 2');
		expect(button(wrapper, 'Previous').attributes('disabled')).toBeDefined();
		await button(wrapper, 'Next').trigger('click');
		expect(names(wrapper)).toEqual(['Banana']);
		expect(wrapper.emitted('update:page')).toEqual([[2]]);
		expect(button(wrapper, 'Next').attributes('disabled')).toBeDefined();
	});

	it('sorts all pages, and starts again at the first page', async () => {
		const wrapper = mountTable({ page: 2 });
		await wrapper.findAll('.bo-table__sort')[1]?.trigger('click');
		expect(wrapper.emitted('update:page')).toEqual([[1]]);
		expect(names(wrapper)).toEqual(['Banana', 'Cherry']);
		expect(wrapper.findAll('[role="columnheader"]')[1]?.attributes('aria-sort')).toBe('ascending');
	});

	it('searches the searchable columns', async () => {
		const wrapper = mountTable();
		const input = wrapper.get('input[type="search"]');
		expect(input.attributes('aria-label')).toBe('Search');
		await input.setValue('BAN');
		expect(names(wrapper)).toEqual(['Banana']);
		expect(wrapper.text()).toContain('Page 1 of 1');
		await input.setValue('10');
		expect(wrapper.text()).toContain('No results.');
		expect(wrapper.emitted('update:search')).toEqual([['BAN'], ['10']]);
	});

	it('uses a custom filter', () => {
		const wrapper = mountTable({
			search: 'big',
			filter: (row: Record<string, unknown>) => Number(row['size']) > 5,
		});
		expect(names(wrapper)).toEqual(['Apple']);
	});

	it('keeps the selection of other pages and counts the matching rows', async () => {
		const wrapper = mountTable({ selectable: true, selected: ['b'] });
		expect(wrapper.text()).toContain('1 of 3 row(s) selected.');
		await wrapper.get('[aria-label="Select all rows"]').trigger('click');
		expect(wrapper.emitted('update:selected')).toEqual([[['b', 'c', 'a']]]);
		await wrapper.get('input[type="search"]').setValue('banana');
		expect(wrapper.text()).toContain('1 of 1 row(s) selected.');
	});

	it('identifies rows by their index in all rows without a row key', async () => {
		const wrapper = mountTable({ rowKey: undefined, selectable: true, page: 2 });
		await wrapper.get('[aria-label="Select row 1"]').trigger('click');
		expect(wrapper.emitted('update:selected')).toEqual([[[2]]]);
	});

	it('gives the actions and the slots the index in all rows', async () => {
		const onClick = vi.fn<NonNullable<BoTableAction['onClick']>>();
		const wrapper = mountTable(
			{ page: 2, actions: [{ label: 'Open', onClick }] },
			{
				'cell-name': ({ value, index }) => h('b', `${value} ${index}`),
			},
		);
		expect(wrapper.get('b').text()).toBe('Banana 2');
		await button(wrapper, 'Open').trigger('click');
		expect(onClick).toHaveBeenCalledWith(rows[2], 2);
	});

	it('hides and shows columns, but keeps the last one', async () => {
		const wrapper = mountTable();
		await button(wrapper, 'Columns').trigger('click');
		const items = () => wrapper.findAll('[role="menuitemcheckbox"]');
		expect(items().map((item) => item.attributes('aria-checked'))).toEqual(['true', 'true']);
		await items()[1]?.trigger('click');
		expect(wrapper.emitted('update:hiddenColumns')).toEqual([[['size']]]);
		expect(wrapper.findAll('[role="columnheader"]')).toHaveLength(1);
		await button(wrapper, 'Columns').trigger('click');
		expect(items()[0]?.attributes('disabled')).toBeDefined();
		await items()[1]?.trigger('click');
		expect(wrapper.emitted('update:hiddenColumns')?.at(-1)).toEqual([[]]);
	});

	it('falls back to the last page if the open page disappears', async () => {
		const wrapper = mountTable({ page: 2 });
		await wrapper.setProps({ rows: rows.slice(0, 2) });
		expect(names(wrapper)).toEqual(['Cherry', 'Apple']);
		expect(wrapper.text()).toContain('Page 1 of 1');
	});

	it('leaves the rows alone with manual', () => {
		const wrapper = mountTable({
			manual: true,
			total: 9,
			page: 2,
			search: 'zzz',
			sort: { key: 'name', direction: 'asc' },
		});
		expect(names(wrapper)).toEqual(['Cherry', 'Apple', 'Banana']);
		expect(wrapper.text()).toContain('Page 2 of 5');
	});

	it('shows only the table if the other parts are off', () => {
		const wrapper = mountTable({ searchable: false, columnToggle: false, pageSize: 0 });
		expect(wrapper.find('[data-slot="data-table-toolbar"]').exists()).toBe(false);
		expect(wrapper.find('[data-slot="data-table-footer"]').exists()).toBe(false);
		expect(names(wrapper)).toHaveLength(3);
	});

	it('uses the labels', () => {
		const wrapper = mountTable({
			labels: { next: 'Forward', page: (page: number) => `S. ${page}` },
		});
		expect(wrapper.text()).toContain('S. 1');
		expect(button(wrapper, 'Forward').exists()).toBe(true);
		expect(button(wrapper, 'Previous').exists()).toBe(true);
	});

	it('keeps its height when the page changes and releases it for other rows', async () => {
		const height = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(240);
		const wrapper = mountTable();
		expect(wrapper.element.style.minHeight).toBe('');
		await button(wrapper, 'Next').trigger('click');
		expect(names(wrapper)).toEqual(['Banana']);
		expect(wrapper.element.style.minHeight).toBe('240px');
		await wrapper.setProps({ rows: rows.slice(0, 2) });
		expect(wrapper.element.style.minHeight).toBe('');
		height.mockRestore();
	});
});
