<template>
	<fixture-row title="line and area (two series, title, legend, grid)">
		<div class="w-[440px]">
			<bo-chart type="line" title="Visitors" :labels="months" :series="twoSeries" />
		</div>
		<div class="w-[440px]">
			<bo-chart type="area" title="Visitors (area)" :labels="months" :series="twoSeries" />
		</div>
	</fixture-row>
	<fixture-row title="bar grouped and bar stacked">
		<div class="w-[440px]">
			<bo-chart type="bar" title="Revenue by channel" :labels="months" :series="threeSeries" />
		</div>
		<div class="w-[440px]">
			<bo-chart
				type="bar"
				title="Revenue by channel (stacked)"
				:labels="months"
				:series="threeSeries"
				stacked
			/>
		</div>
	</fixture-row>
	<fixture-row title="pie and donut">
		<div class="w-[440px]">
			<bo-chart type="pie" title="Traffic sources" :labels="sources" :series="sourceSeries" />
		</div>
		<div class="w-[440px]">
			<bo-chart
				type="donut"
				title="Traffic sources (donut)"
				:labels="sources"
				:series="sourceSeries"
			/>
		</div>
	</fixture-row>
	<fixture-row
		title="default type (line), no title, no legend, no grid, custom series colours, min height"
	>
		<div class="w-[440px]">
			<bo-chart :labels="months" :series="customColors" :show-legend="false" :show-grid="false" />
		</div>
		<div class="w-[440px]">
			<bo-chart
				type="bar"
				title="Height 180"
				:labels="months"
				:series="singleSeries"
				:height="180"
			/>
		</div>
	</fixture-row>
	<fixture-row title="negative values (line and bar), single data point">
		<div class="w-[440px]">
			<bo-chart type="line" title="Net change" :labels="months" :series="negativeSeries" />
		</div>
		<div class="w-[440px]">
			<bo-chart type="bar" title="Net change (bar)" :labels="months" :series="negativeSeries" />
		</div>
		<div class="w-[440px]">
			<bo-chart
				type="line"
				title="Single point"
				:labels="['March']"
				:series="[{ name: 'Signups', data: [42] }]"
			/>
		</div>
		<div class="w-[440px]">
			<bo-chart
				type="pie"
				title="Single slice"
				:labels="['All']"
				:series="[{ name: 'Share', data: [100] }]"
			/>
		</div>
	</fixture-row>
	<fixture-row title="empty (no series, empty series data)">
		<div class="w-[440px]">
			<bo-chart type="line" title="No data" />
		</div>
		<div class="w-[440px]">
			<bo-chart type="donut" title="Empty series" :series="[{ name: 'Empty', data: [] }]" />
		</div>
	</fixture-row>
	<fixture-row title="long labels and title, labels missing (index fallback)">
		<div class="w-[440px]">
			<bo-chart
				type="bar"
				title="A very long chart title that keeps going to show how the chart header wraps across lines"
				:labels="longLabels"
				:series="[
					{ name: 'A series with a long name to test legend wrapping', data: [12, 30, 18] },
					{ name: 'Second long series name', data: [8, 14, 22] },
				]"
			/>
		</div>
		<div class="w-[440px]">
			<bo-chart type="line" title="No labels" :series="singleSeries" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoChartSeries } from '@workspace/bamboo-core';
import { BoChart } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const sources = ['Direct', 'Search', 'Social', 'Referral', 'Email'];
const longLabels = ['North America and Canada', 'Europe, Middle East and Africa', 'Asia Pacific'];

const twoSeries: BoChartSeries[] = [
	{ name: 'Desktop', data: [186, 305, 237, 73, 209, 214] },
	{ name: 'Mobile', data: [80, 200, 120, 190, 130, 140] },
];
const threeSeries: BoChartSeries[] = [
	{ name: 'Online', data: [40, 52, 61, 48, 70, 66] },
	{ name: 'Retail', data: [30, 28, 35, 40, 38, 45] },
	{ name: 'Partners', data: [12, 18, 15, 22, 20, 25] },
];
const sourceSeries: BoChartSeries[] = [{ name: 'Visits', data: [275, 200, 187, 173, 90] }];
const customColors: BoChartSeries[] = [
	{ name: 'Purple', data: [10, 40, 25, 60, 45, 70], color: '#9333ea' },
	{ name: 'Teal', data: [30, 20, 45, 35, 55, 40], color: '#0d9488' },
];
const singleSeries: BoChartSeries[] = [{ name: 'Orders', data: [12, 19, 8, 24, 16, 21] }];
const negativeSeries: BoChartSeries[] = [
	{ name: 'Profit', data: [12, -8, 20, -15, 5, 18] },
	{ name: 'Forecast', data: [10, 4, 12, -4, 8, 14] },
];
</script>
