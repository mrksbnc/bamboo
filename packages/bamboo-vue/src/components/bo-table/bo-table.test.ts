import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { BoTable } from '#/components/bo-table/index.js';

const columns = [
	{ key: 'name', label: 'Name', sortable: true },
	{ key: 'count', label: 'Count', align: 'end' as const, sortable: true },
];
const rows = [
	{ id: 'a', name: 'Bamboo', count: 10 },
	{ id: 'b', name: 'Aspen', count: 2 },
	{ id: 'c', name: 'Cedar', count: 7 },
];

function columnText(wrapper: ReturnType<typeof mount>, column: number): string[] {
	return wrapper
		.findAll('.bo-table__body [role="row"]')
		.map((row) => row.findAll('[role="cell"]')[column]!.text());
}

describe('BoTable', () => {
	it('renders an ARIA table with headers and cells', () => {
		const wrapper = mount(BoTable, {
			props: { columns: [{ key: 'name', label: 'Name' }], rows: [{ name: 'Bamboo' }] },
		});
		expect(wrapper.attributes('role')).toBe('table');
		expect(wrapper.findAll('[role="rowgroup"]')).toHaveLength(2);
		expect(wrapper.find('[role="columnheader"]').text()).toBe('Name');
		expect(wrapper.find('[role="cell"]').text()).toBe('Bamboo');
	});

	it('sets one grid template on the table from the column widths', () => {
		const wrapper = mount(BoTable, {
			props: {
				columns: [
					{ key: 'a', label: 'A', width: 60 },
					{ key: 'b', label: 'B', width: '120px' },
					{ key: 'c', label: 'C', width: 'minmax(0, 1fr)' },
					{ key: 'd', label: 'D' },
				],
				rows: [{}],
				actions: [{ label: 'Edit' }],
				selectable: true,
			},
		});
		expect((wrapper.element as HTMLElement).style.gridTemplateColumns).toBe(
			'max-content 60fr 120px minmax(0px, 1fr) auto max-content',
		);
		for (const row of wrapper.findAll('[role="row"]')) {
			expect((row.element as HTMLElement).style.gridTemplateColumns).toBe('');
		}
	});

	it('names the table with the caption and puts the caption first', () => {
		const wrapper = mount(BoTable, {
			props: { id: 'invoices', columns, rows, caption: 'Invoices' },
		});
		expect(wrapper.attributes('aria-labelledby')).toBe('invoices-caption');
		expect(wrapper.element.firstElementChild?.getAttribute('role')).toBe('caption');
	});

	it('renders actions as buttons with their kind and variant', async () => {
		const onEdit = vi.fn<(row: Record<string, unknown>, index: number) => void>();
		const wrapper = mount(BoTable, {
			props: {
				columns: [{ key: 'name', label: 'Name' }],
				rows: [{ name: 'Bamboo' }],
				actions: [
					{ label: 'Edit', icon: 'edit_2', onClick: onEdit },
					{ label: 'Delete', icon: 'trash_2', variant: 'destructive' },
					{ label: 'Open', kind: 'outline' },
				],
			},
		});
		const headers = wrapper.findAll('[role="columnheader"]').map((header) => header.text());
		expect(headers).toEqual(['Name', 'Actions']);

		const buttons = wrapper.findAll('.bo-table__actions button');
		expect(buttons.map((button) => button.attributes('aria-label'))).toEqual([
			'Edit',
			'Delete',
			undefined,
		]);
		expect(buttons[0]!.classes()).toContain('bo-button--ghost-secondary');
		expect(buttons[0]!.classes()).toContain('bo-button--icon-only-sm');
		expect(buttons[1]!.classes()).toContain('bo-button--ghost-destructive');
		expect(buttons[2]!.classes()).toContain('bo-button--outline-secondary');
		expect(buttons[2]!.text()).toBe('Open');

		await buttons[0]!.trigger('click');
		expect(onEdit).toHaveBeenCalledWith({ name: 'Bamboo' }, 0);
	});

	it('supports a custom actions slot', () => {
		const wrapper = mount(BoTable, {
			props: { columns: [{ key: 'name', label: 'Name' }], rows: [{ name: 'Bamboo' }] },
			slots: { actions: '<button type="button">View</button>' },
		});
		expect(wrapper.findAll('[role="columnheader"]')).toHaveLength(2);
		expect(wrapper.find('button').text()).toBe('View');
	});

	it('sorts ascending, descending and back to the original order', async () => {
		const wrapper = mount(BoTable, { props: { columns, rows } });
		const header = () => wrapper.findAll('[role="columnheader"]')[1]!;

		await header().find('button').trigger('click');
		expect(columnText(wrapper, 1)).toEqual(['2', '7', '10']);
		expect(header().attributes('aria-sort')).toBe('ascending');
		expect(wrapper.emitted('update:sort')?.[0]).toEqual([{ key: 'count', direction: 'asc' }]);

		await header().find('button').trigger('click');
		expect(columnText(wrapper, 1)).toEqual(['10', '7', '2']);
		expect(header().attributes('aria-sort')).toBe('descending');

		await header().find('button').trigger('click');
		expect(columnText(wrapper, 1)).toEqual(['10', '2', '7']);
		expect(header().attributes('aria-sort')).toBeUndefined();
	});

	it('keeps the row order with manualSort', () => {
		const wrapper = mount(BoTable, {
			props: { columns, rows, sort: { key: 'name', direction: 'asc' }, manualSort: true },
		});
		expect(columnText(wrapper, 0)).toEqual(['Bamboo', 'Aspen', 'Cedar']);
		expect(wrapper.findAll('[role="columnheader"]')[0]!.attributes('aria-sort')).toBe('ascending');
	});

	it('selects rows by key and marks selected rows', async () => {
		const wrapper = mount(BoTable, {
			props: {
				columns,
				rows,
				rowKey: 'id',
				selectable: true,
				selected: ['b'],
				'onUpdate:selected': (keys: (string | number)[]) => wrapper.setProps({ selected: keys }),
			},
		});
		const bodyRows = () => wrapper.findAll('.bo-table__body [role="row"]');
		expect(bodyRows()[1]!.attributes('data-state')).toBe('selected');
		expect(wrapper.find('input[aria-label="Select all rows"]').attributes('data-state')).toBe(
			'indeterminate',
		);

		await bodyRows()[0]!.find('input[type="checkbox"]').setValue(true);
		expect(wrapper.props('selected')).toEqual(['b', 'a']);

		await wrapper.find('input[aria-label="Select all rows"]').setValue(true);
		expect(wrapper.props('selected')).toEqual(['a', 'b', 'c']);

		await wrapper.find('input[aria-label="Select all rows"]').setValue(false);
		expect(wrapper.props('selected')).toEqual([]);
	});

	it('renders a footer row keyed by column', () => {
		const wrapper = mount(BoTable, {
			props: { columns, rows, footer: { name: 'Total', count: 19 } },
		});
		const footer = wrapper.find('.bo-table__foot');
		expect(footer.attributes('role')).toBe('rowgroup');
		expect(footer.findAll('[role="cell"]').map((cell) => cell.text())).toEqual(['Total', '19']);
	});

	it('renders an empty row that spans every column', () => {
		const wrapper = mount(BoTable, {
			props: { columns, rows: [], actions: [{ label: 'Edit' }] },
			slots: { empty: 'Nothing here.' },
		});
		const cell = wrapper.find('.bo-table__empty');
		expect(cell.text()).toBe('Nothing here.');
		expect(cell.attributes('aria-colspan')).toBe('3');
	});

	it('shows a loading row and sets aria-busy', () => {
		const wrapper = mount(BoTable, { props: { columns, rows, loading: true } });
		expect(wrapper.attributes('aria-busy')).toBe('true');
		expect(wrapper.find('[role="status"]').text()).toBe('Loading…');
		expect(wrapper.findAll('.bo-table__body [role="row"]')).toHaveLength(1);
	});

	it('keeps the body height while it loads', async () => {
		const height = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(123);
		const wrapper = mount(BoTable, { props: { columns, rows } });
		const body = () => wrapper.find<HTMLElement>('.bo-table__body').element;
		expect(body().style.minHeight).toBe('');
		await wrapper.setProps({ loading: true });
		expect(body().style.minHeight).toBe('123px');
		await wrapper.setProps({ loading: false });
		expect(body().style.minHeight).toBe('');
		height.mockRestore();
	});

	it('truncates long values and shows them as a tooltip', () => {
		const wrapper = mount(BoTable, {
			props: {
				columns: [{ key: 'name', label: 'Name', truncate: true }],
				rows: [{ name: 'A very long name' }],
			},
		});
		const cell = wrapper.find('[role="cell"]');
		expect(cell.classes()).toContain('bo-table__cell--truncate');
		expect(cell.attributes('title')).toBe('A very long name');
	});
});
