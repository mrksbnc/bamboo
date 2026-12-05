import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import BoChart from '#/components/bo-chart/bo-chart.vue';
import { roundScale } from '#/components/bo-chart/geometry.js';

enableAutoUnmount(afterEach);

const twoSeries = [
	{ name: 'Desktop', data: [10, 20, 30] },
	{ name: 'Mobile', data: [5, 15] },
];

/** Returns the y coordinates of a bar, which is a path of absolute commands. */
function barRange(path: string): [number, number] {
	const values = [...path.matchAll(/(?:[MQ] [\d.]+|V) ([\d.]+)/g)].map((match) => Number(match[1]));
	return [Math.min(...values), Math.max(...values)];
}

/** Moves the pointer to a point of the plot. */
async function point(plot: Element, clientX: number, clientY: number): Promise<void> {
	plot.dispatchEvent(new MouseEvent('pointermove', { clientX, clientY }));
	await nextTick();
}

describe('BoChart', () => {
	it('renders line, area, and bar series from shared labels', () => {
		const line = mount(BoChart, {
			props: {
				type: 'line',
				labels: ['Jan', 'Feb', 'Mar'],
				series: [{ name: 'Revenue', data: [10, 20, 15] }],
			},
		});
		expect(line.findAll('path')).toHaveLength(1);
		expect(line.findAll('circle')).toHaveLength(3);
		expect(line.text()).toContain('Revenue');

		const area = mount(BoChart, {
			props: { type: 'area', labels: ['A', 'B'], series: [{ name: 'Users', data: [2, 4] }] },
		});
		expect(area.findAll('path')).toHaveLength(2);

		const bar = mount(BoChart, {
			props: {
				type: 'bar',
				labels: ['A', 'B'],
				series: [
					{ name: 'Current', data: [2, 4] },
					{ name: 'Previous', data: [1, 3] },
				],
			},
		});
		expect(bar.findAll('.bo-chart__bar')).toHaveLength(4);
	});

	it('renders pie and donut segments with accessible summaries', () => {
		const pie = mount(BoChart, {
			props: {
				type: 'pie',
				labels: ['Chrome', 'Firefox', 'Safari'],
				series: [{ name: 'Browsers', data: [60, 25, 15] }],
			},
		});
		expect(pie.findAll('path')).toHaveLength(3);
		expect(pie.attributes('role')).toBe('figure');
		expect(pie.text()).toContain('Chrome');

		const donut = mount(BoChart, {
			props: { type: 'donut', labels: ['Complete'], series: [{ name: 'Progress', data: [100] }] },
		});
		expect(donut.find('path').attributes('d')).toContain('A');
		expect(donut.find('p.bo-chart__sr-only').text()).toContain('donut chart');
	});

	it('renders an empty state without a chart surface', () => {
		const wrapper = mount(BoChart, { props: { title: 'Empty' } });

		expect(wrapper.find('svg').exists()).toBe(false);
		expect(wrapper.text()).toContain('No chart data');
		expect(wrapper.attributes('aria-label')).toBe('Empty');
		expect(wrapper.find('[tabindex]').exists()).toBe(false);
	});

	it('positions bars and keeps the axis labels inside the view box', () => {
		const wrapper = mount(BoChart, {
			props: { type: 'bar', height: 200, labels: ['A'], series: [{ name: 'S', data: [4] }] },
		});

		expect(
			Number(/^M ([\d.]+)/.exec(wrapper.get('.bo-chart__bar').attributes('d')!)![1]),
		).toBeGreaterThan(0);
		for (const text of wrapper.findAll('text')) {
			expect(Number(text.attributes('y'))).toBeLessThan(200);
		}
	});

	it('uses one color for a slice and its legend entry', () => {
		const wrapper = mount(BoChart, {
			props: {
				type: 'pie',
				labels: ['All'],
				series: [{ name: 'S', data: [1], color: 'rgb(1, 2, 3)' }],
			},
		});

		expect(wrapper.find('path').attributes('fill')).toBe('rgb(1, 2, 3)');
		expect(wrapper.find('.bo-chart__legend-swatch').attributes('style')).toContain('rgb(1, 2, 3)');
	});

	it('keeps stacked bars inside the plot and apart from each other', () => {
		const wrapper = mount(BoChart, {
			props: {
				type: 'bar',
				stacked: true,
				height: 244,
				labels: ['A'],
				series: [
					{ name: 'One', data: [60] },
					{ name: 'Two', data: [0] },
					{ name: 'Three', data: [40] },
				],
			},
		});
		const bars = wrapper.findAll('.bo-chart__bar').map((bar) => barRange(bar.attributes('d')!));
		expect(bars).toHaveLength(2);
		// The plot goes from 20 to 200, and the axis from 100 to 0.
		expect(bars[1]![0]).toBe(20);
		expect(bars[1]![1]).toBe(92);
		expect(bars[0]![0]).toBe(94);
		expect(bars[0]![1]).toBe(200);
	});

	it('uses round steps on the axis', () => {
		expect(roundScale([305]).ticks).toEqual([0, 100, 200, 300, 400]);
		expect(roundScale([-15, 20]).ticks).toEqual([-20, -10, 0, 10, 20]);
		expect(roundScale([0.02, 0.05]).ticks).toEqual([0, 0.02, 0.04, 0.06]);
		expect(roundScale([]).min).toBe(0);
		expect(roundScale([]).max).toBe(1);
	});

	it('shows every series of the category under the pointer', async () => {
		const wrapper = mount(BoChart, {
			props: { labels: ['Jan', 'Feb', 'Mar'], series: twoSeries },
		});
		expect(wrapper.find('.bo-chart__tooltip').exists()).toBe(false);
		await point(wrapper.get('.bo-chart__plot').element, 330, 100);
		expect(wrapper.get('.bo-chart__tooltip').text()).toBe('FebDesktop20Mobile15');
		await point(wrapper.get('.bo-chart__plot').element, 2000, 100);
		expect(wrapper.get('.bo-chart__tooltip').text()).toBe('MarDesktop30');
		await wrapper.get('.bo-chart__plot').trigger('pointerleave');
		expect(wrapper.find('.bo-chart__tooltip').exists()).toBe(false);
	});

	it('finds the slice under the pointer', async () => {
		const wrapper = mount(BoChart, {
			props: {
				type: 'donut',
				labels: ['Right', 'Left'],
				series: [{ name: 'Share', data: [50, 50] }],
			},
		});
		const plot = wrapper.get('.bo-chart__plot');
		await point(plot.element, 220, 160);
		expect(wrapper.get('.bo-chart__tooltip').text()).toBe('LeftShare50');
		expect(wrapper.findAll('.bo-chart__pie')[1]!.attributes('data-active')).toBe('true');
		await point(plot.element, 320, 160);
		expect(wrapper.find('.bo-chart__tooltip').exists()).toBe(false);
	});

	it('moves the tooltip with the arrow keys and announces the values', async () => {
		const wrapper = mount(BoChart, {
			props: {
				type: 'bar',
				labels: ['Jan', 'Feb', 'Mar'],
				series: twoSeries,
				formatValue: (value: number) => `$${value}`,
			},
			attachTo: document.body,
		});
		const plot = wrapper.get('.bo-chart__plot');
		expect(plot.attributes('tabindex')).toBe('0');
		await plot.trigger('keydown', { key: 'ArrowRight' });
		await plot.trigger('keydown', { key: 'ArrowRight' });
		expect(wrapper.get('[role="status"]').text()).toBe('Feb: Desktop $20, Mobile $15');
		await plot.trigger('keydown', { key: 'End' });
		await plot.trigger('keydown', { key: 'ArrowRight' });
		expect(wrapper.get('.bo-chart__tooltip').text()).toBe('MarDesktop$30');
		await plot.trigger('keydown', { key: 'Escape' });
		expect(wrapper.find('.bo-chart__tooltip').exists()).toBe(false);
		expect(wrapper.get('[role="status"]').text()).toBe('');
	});

	it('gives the values in a table, with or without the tooltip', () => {
		const wrapper = mount(BoChart, {
			props: { labels: ['Jan', 'Feb', 'Mar'], series: twoSeries, showTooltip: false },
		});
		expect(wrapper.find('[tabindex]').exists()).toBe(false);
		const cells = wrapper.findAll('table td').map((cell) => cell.text());
		expect(cells).toEqual(['', '10', '5', '20', '15', '30', '']);
	});

	it('renders the tooltip slot', async () => {
		const wrapper = mount(BoChart, {
			props: { labels: ['Jan'], series: [{ name: 'Revenue', data: [7] }] },
			slots: {
				tooltip:
					'<template #tooltip="{ label, items }">{{ label }}={{ items[0].value }}</template>',
			},
		});
		await point(wrapper.get('.bo-chart__plot').element, 300, 80);
		expect(wrapper.get('.bo-chart__tooltip').text()).toBe('Jan=7');
	});

	it('draws at the width of the element', async () => {
		const clientWidth = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300);
		const wrapper = mount(BoChart, {
			props: { series: [{ name: 'Revenue', data: [7] }] },
		});
		await nextTick();
		expect(wrapper.get('svg').attributes('viewBox')).toBe('0 0 300 320');
		clientWidth.mockRestore();
	});
});
