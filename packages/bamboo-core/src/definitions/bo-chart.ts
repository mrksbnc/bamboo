import { HTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '#/manifests/types.js';

export type BoChartType = 'line' | 'area' | 'bar' | 'pie' | 'donut';

export interface BoChartSeries {
	name: string;
	data: number[];
	color?: string;
}

/** The value of a series in the tooltip. */
export interface BoChartTooltipItem {
	key: string;
	/** The name of the series. */
	name: string;
	value: number;
	/** The formatted value. */
	text: string;
	color: string;
}

export interface BoChartProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	type?: BoChartType;
	title?: string;
	labels?: string[];
	series?: BoChartSeries[];
	height?: number;
	showLegend?: boolean;
	showGrid?: boolean;
	/**
	 * Shows the values of the category under the pointer, or of the one that the arrow keys select.
	 * @default true
	 */
	showTooltip?: boolean;
	/** Stacks the bars of a category. */
	stacked?: boolean;
	/** Returns the text of a value on the axis and in the tooltip. */
	formatValue?: (value: number) => string;
	ariaLabel?: HTMLAttributes['aria-label'];
}

type BoChartManifestDefaults = ManifestDefaults<
	BoChartProps,
	'type' | 'height' | 'showLegend' | 'showGrid' | 'showTooltip' | 'stacked'
>;

export interface BoChartStyleManifest {
	readonly base: 'bo-chart';
	readonly header: 'bo-chart__header';
	readonly title: 'bo-chart__title';
	readonly plot: 'bo-chart__plot';
	readonly svg: 'bo-chart__svg';
	readonly grid: 'bo-chart__grid';
	readonly axis: 'bo-chart__axis';
	readonly line: 'bo-chart__line';
	readonly area: 'bo-chart__area';
	readonly bar: 'bo-chart__bar';
	readonly point: 'bo-chart__point';
	readonly pie: 'bo-chart__pie';
	readonly legend: 'bo-chart__legend';
	readonly legendItem: 'bo-chart__legend-item';
	readonly legendSwatch: 'bo-chart__legend-swatch';
	readonly cursor: 'bo-chart__cursor';
	readonly tooltip: 'bo-chart__tooltip';
	readonly tooltipLabel: 'bo-chart__tooltip-label';
	readonly tooltipItem: 'bo-chart__tooltip-item';
	readonly tooltipSwatch: 'bo-chart__tooltip-swatch';
	readonly tooltipName: 'bo-chart__tooltip-name';
	readonly tooltipValue: 'bo-chart__tooltip-value';
	readonly empty: 'bo-chart__empty';
	readonly srOnly: 'bo-chart__sr-only';
}

export type ChartManifest = ComponentManifest<
	BoChartStyleManifest,
	BoChartManifestDefaults,
	'Chart'
>;
