<template>
	<fixture-row title="line and area: crosshair and every series">
		<div ref="line" class="w-[440px]">
			<bo-chart type="line" title="Visitors" :labels="months" :series="twoSeries" />
		</div>
		<div ref="area" class="w-[440px]">
			<bo-chart type="area" title="Visitors (area)" :labels="months" :series="twoSeries" />
		</div>
	</fixture-row>
	<fixture-row title="bars: the category behind the pointer, formatted values">
		<div ref="bar" class="w-[440px]">
			<bo-chart
				type="bar"
				title="Revenue"
				:labels="months"
				:series="twoSeries"
				:format-value="(value) => `$${value}`"
			/>
		</div>
		<div ref="stacked" class="w-[440px]">
			<bo-chart type="bar" title="Revenue (stacked)" :labels="months" :series="twoSeries" stacked />
		</div>
	</fixture-row>
	<fixture-row title="donut, and the tooltip slot">
		<div ref="donut" class="w-[440px]">
			<bo-chart
				type="donut"
				title="Traffic sources"
				:labels="['Direct', 'Search', 'Social']"
				:series="[{ name: 'Visits', data: [275, 200, 187] }]"
			/>
		</div>
		<div ref="custom" class="w-[440px]">
			<bo-chart type="line" title="Visitors" :labels="months" :series="twoSeries">
				<template #tooltip="{ label, items }">
					<strong>{{ label }}</strong>
					<span>{{ items.length }} series</span>
				</template>
			</bo-chart>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoChartSeries } from '@workspace/bamboo-core';
import { onMounted, useTemplateRef } from 'vue';
import { BoChart } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const twoSeries: BoChartSeries[] = [
	{ name: 'Desktop', data: [186, 305, 237, 73, 209, 214] },
	{ name: 'Mobile', data: [80, 200, 120, 190, 130, 140] },
];

const charts = {
	line: { element: useTemplateRef<HTMLElement>('line'), steps: 2 },
	area: { element: useTemplateRef<HTMLElement>('area'), steps: 5 },
	bar: { element: useTemplateRef<HTMLElement>('bar'), steps: 3 },
	stacked: { element: useTemplateRef<HTMLElement>('stacked'), steps: 6 },
	donut: { element: useTemplateRef<HTMLElement>('donut'), steps: 1 },
	custom: { element: useTemplateRef<HTMLElement>('custom'), steps: 4 },
};

onMounted(() => {
	for (const { element, steps } of Object.values(charts)) {
		const plot = element.value?.querySelector('.bo-chart__plot');
		for (let step = 0; step < steps; step += 1) {
			plot?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
		}
	}
});
</script>
