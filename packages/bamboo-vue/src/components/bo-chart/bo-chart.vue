<template>
	<section
		:id="id"
		:data-testid="dataTestId"
		:class="CHART_MANIFEST.styles.base"
		role="figure"
		:aria-label="name"
		:aria-describedby="`${id}-summary`"
	>
		<header v-if="title" :class="CHART_MANIFEST.styles.header">
			<h2 :class="CHART_MANIFEST.styles.title">{{ title }}</h2>
		</header>
		<div
			ref="plotRef"
			:class="CHART_MANIFEST.styles.plot"
			:role="interactive ? 'application' : undefined"
			:aria-label="interactive ? name : undefined"
			:tabindex="interactive ? 0 : undefined"
			v-on="interactive ? listeners : {}"
		>
			<svg
				v-if="hasData"
				:class="CHART_MANIFEST.styles.svg"
				:viewBox="`0 0 ${width} ${height}`"
				:style="{ height: `${height}px` }"
				aria-hidden="true"
			>
				<g v-if="isCartesian">
					<rect
						v-if="active !== null && type === 'bar'"
						:x="xPosition(active) - slotWidth / 2"
						:y="PLOT_TOP"
						:width="slotWidth"
						:height="plotHeight"
						:class="CHART_MANIFEST.styles.cursor"
					/>
					<template v-if="showGrid">
						<line
							v-for="tick in yTicks"
							:key="tick.key"
							:x1="plotLeft"
							:x2="plotRight"
							:y1="tick.y"
							:y2="tick.y"
							:class="CHART_MANIFEST.styles.grid"
						/>
					</template>
					<text
						v-for="tick in yTicks"
						:key="`label-${tick.key}`"
						:x="plotLeft - 10"
						:y="tick.y + 4"
						text-anchor="end"
						:class="CHART_MANIFEST.styles.axis"
					>
						{{ tick.label }}
					</text>
					<text
						v-for="label in xLabels"
						:key="`x-${label.index}`"
						:x="label.x"
						:y="plotBottom + 24"
						:text-anchor="label.anchor"
						:class="CHART_MANIFEST.styles.axis"
					>
						{{ label.text }}
					</text>
					<template v-if="type === 'bar'">
						<path
							v-for="bar in bars"
							:key="bar.key"
							:d="bar.path"
							:fill="bar.color"
							:class="CHART_MANIFEST.styles.bar"
						/>
					</template>
					<template v-else>
						<line
							v-if="active !== null"
							:x1="xPosition(active)"
							:x2="xPosition(active)"
							:y1="PLOT_TOP"
							:y2="plotBottom"
							:class="CHART_MANIFEST.styles.cursor"
						/>
						<template v-for="line in lines" :key="line.key">
							<path
								v-if="type === 'area'"
								:d="line.areaPath"
								:fill="line.color"
								:class="CHART_MANIFEST.styles.area"
							/>
							<path :d="line.path" :stroke="line.color" :class="CHART_MANIFEST.styles.line" />
							<circle
								v-for="(point, index) in line.points"
								:key="index"
								:cx="point.x"
								:cy="point.y"
								:r="index === active ? 6 : 4"
								:fill="line.color"
								:class="CHART_MANIFEST.styles.point"
							/>
						</template>
					</template>
				</g>
				<template v-else>
					<path
						v-for="(slice, index) in slices"
						:key="slice.key"
						:d="slice.path"
						:fill="slice.color"
						:class="CHART_MANIFEST.styles.pie"
						:data-active="index === active || undefined"
					/>
				</template>
			</svg>
			<div v-else :class="CHART_MANIFEST.styles.empty" :style="{ height: `${height}px` }">
				No chart data
			</div>
			<div
				v-if="active !== null"
				:class="CHART_MANIFEST.styles.tooltip"
				:style="tooltipStyle"
				:data-type="type"
				aria-hidden="true"
			>
				<slot name="tooltip" :label="labels[active]!" :items="activeItems">
					<div :class="CHART_MANIFEST.styles.tooltipLabel">{{ labels[active] }}</div>
					<div
						v-for="item in activeItems"
						:key="item.key"
						:class="CHART_MANIFEST.styles.tooltipItem"
					>
						<span
							:class="CHART_MANIFEST.styles.tooltipSwatch"
							:style="{ backgroundColor: item.color }"
						/>
						<span :class="CHART_MANIFEST.styles.tooltipName">{{ item.name }}</span>
						<span :class="CHART_MANIFEST.styles.tooltipValue">{{ item.text }}</span>
					</div>
				</slot>
			</div>
		</div>
		<ul v-if="showLegend && legend.length" :class="CHART_MANIFEST.styles.legend" aria-hidden="true">
			<li v-for="entry in legend" :key="entry.key" :class="CHART_MANIFEST.styles.legendItem">
				<span
					:class="CHART_MANIFEST.styles.legendSwatch"
					:style="{ backgroundColor: entry.color }"
				/>
				{{ entry.label }}
			</li>
		</ul>
		<p :id="`${id}-summary`" :class="CHART_MANIFEST.styles.srOnly">{{ summary }}</p>
		<div v-if="hasData" :class="CHART_MANIFEST.styles.srOnly">
			<table>
				<thead>
					<tr>
						<td />
						<th v-for="series in tableSeries" :key="series.key" scope="col">{{ series.name }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="(label, index) in labels" :key="index">
						<th scope="row">{{ label }}</th>
						<td v-for="series in tableSeries" :key="series.key">
							{{ formatted(series.data[index]) }}
						</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p v-if="interactive" :class="CHART_MANIFEST.styles.srOnly" role="status">{{ announcement }}</p>
	</section>
</template>

<script setup lang="ts">
import {
	type BoChartProps,
	type BoChartTooltipItem,
	CHART_MANIFEST,
	generateComponentId,
	generateDataTestId,
} from '@workspace/bamboo-core';
import { computed, type CSSProperties, onMounted, ref } from 'vue';
import {
	barPath,
	linePath,
	type Point,
	roundScale,
	slicePath,
} from '#/components/bo-chart/geometry.js';
import { useResizeObserver } from '#/composables/internal/use-resize-observer.js';

/** The width until the element has been measured, such as on the server. */
const DEFAULT_WIDTH = 640;
const PLOT_TOP = 20;
const PLOT_END = 24;
const AXIS_HEIGHT = 44;
/** The average width of a character of the axis labels. */
const CHARACTER_WIDTH = 6.2;
/** The space between marks that touch each other. */
const GAP = 2;
const TOOLTIP_OFFSET = 12;
const PALETTE = [
	'var(--bo-chart-1)',
	'var(--bo-chart-2)',
	'var(--bo-chart-3)',
	'var(--bo-chart-4)',
	'var(--bo-chart-5)',
	'var(--bo-muted-foreground)',
];

interface LineMark {
	key: string;
	color: string;
	path: string;
	areaPath: string;
	points: Point[];
}

interface BarMark {
	key: string;
	path: string;
	color: string;
}

interface SliceMark {
	key: string;
	path: string;
	color: string;
	start: number;
	end: number;
}

interface LegendMark {
	key: string;
	label: string;
	color: string;
}

const props = withDefaults(defineProps<BoChartProps>(), {
	id: () => generateComponentId('chart'),
	dataTestId: () => generateDataTestId('chart'),
	type: () => CHART_MANIFEST.defaults.type,
	labels: () => [],
	series: () => [],
	height: () => CHART_MANIFEST.defaults.height,
	showLegend: () => CHART_MANIFEST.defaults.showLegend,
	showGrid: () => CHART_MANIFEST.defaults.showGrid,
	showTooltip: () => CHART_MANIFEST.defaults.showTooltip,
	stacked: () => CHART_MANIFEST.defaults.stacked,
});

defineSlots<{
	/** The content of the tooltip. */
	tooltip?(props: { label: string; items: BoChartTooltipItem[] }): unknown;
}>();

const plotRef = ref<HTMLElement | null>(null);
const width = ref(DEFAULT_WIDTH);
const activeIndex = ref<number | null>(null);
/** The vertical position of the pointer. `null` if the keyboard moved the tooltip. */
const pointerY = ref<number | null>(null);
const announcement = ref('');

const id = computed(() => props.id);
const type = computed(() => props.type ?? CHART_MANIFEST.defaults.type);
const height = computed(() => Math.max(180, props.height ?? CHART_MANIFEST.defaults.height));
const name = computed(() => props.ariaLabel ?? props.title ?? `${type.value} chart`);
const isCartesian = computed(() => type.value !== 'pie' && type.value !== 'donut');
const chartSeries = computed(() =>
	props.series.map((series, index) => ({
		...series,
		key: `series-${index}`,
		color: series.color ?? paletteColor(index),
	})),
);
/** Pie and donut charts show only the first series. */
const tableSeries = computed(() =>
	isCartesian.value ? chartSeries.value : chartSeries.value.slice(0, 1),
);
const labels = computed(() => {
	const count = Math.max(
		props.labels.length,
		...tableSeries.value.map((series) => series.data.length),
		0,
	);
	return Array.from({ length: count }, (_, index) => props.labels[index] ?? String(index + 1));
});
const hasData = computed(() =>
	tableSeries.value.some((series) =>
		isCartesian.value ? series.data.length > 0 : series.data.some((value) => value > 0),
	),
);
const interactive = computed(() => props.showTooltip && hasData.value);
const active = computed(() =>
	interactive.value && activeIndex.value !== null && activeIndex.value < labels.value.length
		? activeIndex.value
		: null,
);

const isStacked = computed(() => props.stacked && type.value === 'bar');
const scale = computed(() => {
	if (!isStacked.value) {
		return roundScale(chartSeries.value.flatMap((series) => series.data));
	}
	return roundScale(
		labels.value.flatMap((_label, index) => {
			const stack = chartSeries.value.map((series) => series.data[index] ?? 0);
			return [
				stack.reduce((sum, value) => sum + Math.max(value, 0), 0),
				stack.reduce((sum, value) => sum + Math.min(value, 0), 0),
			];
		}),
	);
});

const plotLeft = computed(() => {
	const longest = Math.max(...scale.value.ticks.map((tick) => formatted(tick).length));
	return Math.max(36, Math.ceil(longest * CHARACTER_WIDTH) + 16);
});
const plotRight = computed(() => Math.max(width.value - PLOT_END, plotLeft.value + 1));
const plotWidth = computed(() => plotRight.value - plotLeft.value);
const plotBottom = computed(() => height.value - AXIS_HEIGHT);
const plotHeight = computed(() => plotBottom.value - PLOT_TOP);
/** The space of a category on the horizontal axis. */
const slotWidth = computed(() => plotWidth.value / Math.max(labels.value.length, 1));
const yTicks = computed(() =>
	scale.value.ticks.map((value, index) => ({
		key: String(index),
		y: scaleY(value),
		label: formatted(value),
	})),
);

const xLabels = computed(() => {
	const isBar = type.value === 'bar';
	const count = labels.value.length;
	const space = isBar ? slotWidth.value : plotWidth.value / Math.max(count - 1, 1);
	const longest = Math.max(...labels.value.map((label) => label.length));
	const fits = Math.floor((space - 8) / CHARACTER_WIDTH);
	// A bar keeps its label, shortened, as long as enough of it shows. Otherwise labels are left out.
	const isShortened = isBar && longest > fits && fits >= 8;
	const step = isShortened ? 1 : Math.ceil((longest * CHARACTER_WIDTH + 8) / Math.max(space, 1));
	return labels.value
		.map((label, index) => {
			const x = xPosition(index);
			const half = (label.length * CHARACTER_WIDTH) / 2;
			const overflowsStart = index === 0 && x - half < 0;
			const overflowsEnd = index === count - 1 && x + half > width.value;
			return {
				index,
				x,
				text: isShortened && label.length > fits ? `${label.slice(0, fits - 1).trimEnd()}…` : label,
				anchor:
					!isBar && count > 1 && overflowsStart
						? 'start'
						: !isBar && count > 1 && overflowsEnd
							? 'end'
							: 'middle',
			};
		})
		.filter(({ index }) => index % step === 0);
});

const lines = computed<LineMark[]>(() =>
	chartSeries.value.map((series) => {
		const points = series.data.map((value, index) => ({ x: xPosition(index), y: scaleY(value) }));
		const path = linePath(points);
		const baseline = scaleY(0);
		return {
			key: series.key,
			color: series.color,
			path,
			areaPath: points.length
				? `${path} L ${points.at(-1)!.x} ${baseline} L ${points[0]!.x} ${baseline} Z`
				: '',
			points,
		};
	}),
);

const bars = computed<BarMark[]>(() => {
	const groupWidth = slotWidth.value * 0.76;
	const count = Math.max(chartSeries.value.length, 1);
	const barWidth = isStacked.value ? groupWidth : groupWidth / count;
	return labels.value.flatMap((_label, index) => {
		const start = xPosition(index) - groupWidth / 2;
		const stack = { positive: 0, negative: 0 };
		const values = chartSeries.value.map((series) => series.data[index] ?? 0);
		return chartSeries.value.flatMap((series, seriesIndex) => {
			const value = values[seriesIndex]!;
			if (value === 0) {
				return [];
			}
			const side = value > 0 ? 'positive' : 'negative';
			const lower = isStacked.value ? stack[side] : 0;
			stack[side] = lower + value;
			const isEnd =
				!isStacked.value ||
				!values.slice(seriesIndex + 1).some((other) => (value > 0 ? other > 0 : other < 0));
			const gap = isEnd ? 0 : GAP;
			const from = scaleY(lower);
			const to = scaleY(lower + value);
			const barHeight = Math.max(Math.abs(from - to) - gap, 1);
			return [
				{
					key: `${series.key}-${index}`,
					path: barPath(
						isStacked.value ? start : start + seriesIndex * barWidth,
						value > 0 ? from - barHeight : from,
						Math.max(barWidth - GAP, 1),
						barHeight,
						isEnd ? (value > 0 ? 'top' : 'bottom') : undefined,
					),
					color: series.color,
				},
			];
		});
	});
});

const pie = computed(() => {
	const outer = Math.max(Math.min(width.value - 48, height.value - 40) / 2, 1);
	return {
		center: { x: width.value / 2, y: height.value / 2 },
		outer,
		inner: type.value === 'donut' ? outer * 0.55 : 0,
	};
});
const slices = computed<SliceMark[]>(() => {
	const data = tableSeries.value[0]?.data ?? [];
	const total = data.reduce((sum, value) => sum + Math.max(value, 0), 0);
	if (isCartesian.value || !total) {
		return [];
	}
	const { center, outer, inner } = pie.value;
	let angle = -Math.PI / 2;
	return data.map((value, index) => {
		const start = angle;
		angle += (Math.max(value, 0) / total) * Math.PI * 2;
		return {
			key: `slice-${index}`,
			path: slicePath(center, start, angle, outer, inner),
			color: sliceColor(index),
			start,
			end: angle,
		};
	});
});

const legend = computed<LegendMark[]>(() =>
	isCartesian.value
		? chartSeries.value.map(({ key, name: label, color }) => ({ key, label, color }))
		: labels.value.map((label, index) => ({
				key: `legend-${index}`,
				label,
				color: sliceColor(index),
			})),
);

const summary = computed(() => {
	if (!hasData.value) {
		return 'No chart data available.';
	}
	if (!isCartesian.value) {
		return `${type.value} chart with ${labels.value.length} segments.`;
	}
	return `${type.value} chart with ${chartSeries.value.length} series and ${labels.value.length} categories.`;
});

const activeItems = computed<BoChartTooltipItem[]>(() => {
	const index = active.value;
	if (index === null) {
		return [];
	}
	return tableSeries.value.flatMap((series) => {
		const value = series.data[index];
		if (value === undefined) {
			return [];
		}
		const color = isCartesian.value ? series.color : sliceColor(index);
		return [{ key: series.key, name: series.name, value, text: formatted(value), color }];
	});
});

const tooltipStyle = computed<CSSProperties>(() => {
	const index = active.value ?? 0;
	let x = xPosition(index);
	let y = PLOT_TOP + plotHeight.value / 2;
	const slice = slices.value[index];
	if (slice) {
		const { center, outer, inner } = pie.value;
		const middle = (slice.start + slice.end) / 2;
		x = center.x + (Math.cos(middle) * (outer + inner)) / 2;
		y = center.y + (Math.sin(middle) * (outer + inner)) / 2;
	}
	const isBefore = x > width.value / 2;
	// The tooltip opens next to the bars of the category, unless that leaves too little room.
	const offset =
		type.value === 'bar'
			? Math.min(slotWidth.value / 2, width.value / 8) + TOOLTIP_OFFSET / 2
			: TOOLTIP_OFFSET;
	return {
		left: `${isBefore ? x - offset : x + offset}px`,
		top: `${pointerY.value ?? y}px`,
		maxWidth: `${Math.max(x, width.value - x) - offset}px`,
		transform: `translate(${isBefore ? '-100%' : '0'}, -50%)`,
	};
});

const listeners = {
	pointerdown: onPointer,
	pointermove: onPointer,
	pointerleave: onPointerLeave,
	focus: onFocus,
	blur: hide,
	keydown: onKeydown,
};

useResizeObserver(plotRef, measure);
onMounted(measure);

function measure(): void {
	width.value = plotRef.value?.clientWidth || DEFAULT_WIDTH;
}

function paletteColor(index: number): string {
	return PALETTE[index % PALETTE.length]!;
}

function sliceColor(index: number): string {
	const color = props.series[0]?.color;
	return labels.value.length === 1 && color ? color : paletteColor(index);
}

function formatted(value: number | undefined): string {
	if (value === undefined) {
		return '';
	}
	return props.formatValue ? props.formatValue(value) : String(value);
}

function scaleY(value: number): number {
	const { min, max } = scale.value;
	return PLOT_TOP + ((max - value) / (max - min)) * plotHeight.value;
}

function xPosition(index: number): number {
	const count = labels.value.length;
	if (count <= 1) {
		return plotLeft.value + plotWidth.value / 2;
	}
	return type.value === 'bar'
		? plotLeft.value + (index + 0.5) * slotWidth.value
		: plotLeft.value + (index / (count - 1)) * plotWidth.value;
}

/** Returns the category at a point of the plot, or `null` if there's none. */
function indexAt({ x, y }: Point): number | null {
	if (!isCartesian.value) {
		const { center, outer, inner } = pie.value;
		const distance = Math.hypot(x - center.x, y - center.y);
		if (distance > outer || distance < inner) {
			return null;
		}
		const turn = Math.PI * 2;
		const angle = Math.atan2(y - center.y, x - center.x) + Math.PI / 2;
		const position = ((angle + turn) % turn) - Math.PI / 2;
		const index = slices.value.findIndex(({ start, end }) => position >= start && position < end);
		return index === -1 ? null : index;
	}
	const count = labels.value.length;
	const position = x - plotLeft.value;
	const index =
		type.value === 'bar'
			? Math.floor(position / slotWidth.value)
			: Math.round((position / plotWidth.value) * (count - 1));
	return Math.min(Math.max(index, 0), count - 1);
}

function onPointer(event: PointerEvent): void {
	const box = plotRef.value?.getBoundingClientRect();
	if (!box) {
		return;
	}
	// The box is larger than the layout size inside a scaled element.
	const ratio = box.width ? width.value / box.width : 1;
	const point = { x: (event.clientX - box.left) * ratio, y: (event.clientY - box.top) * ratio };
	activeIndex.value = indexAt(point);
	pointerY.value = point.y;
}

function onPointerLeave(event: PointerEvent): void {
	// A finger leaves the chart when it's lifted. The tooltip stays until the chart loses focus.
	if (event.pointerType !== 'touch') {
		hide();
	}
}

function hide(): void {
	activeIndex.value = null;
	pointerY.value = null;
	announcement.value = '';
}

function moveTo(index: number): void {
	activeIndex.value = index;
	pointerY.value = null;
	const items = activeItems.value.map((item) => `${item.name} ${item.text}`);
	announcement.value = `${labels.value[index]}: ${items.join(', ')}`;
}

function onFocus(): void {
	if (active.value === null && plotRef.value?.matches(':focus-visible')) {
		moveTo(0);
	}
}

function onKeydown(event: KeyboardEvent): void {
	const last = labels.value.length - 1;
	const current = active.value;
	if (event.key === 'Escape') {
		if (current === null) {
			return;
		}
		hide();
	} else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
		moveTo(current === null ? 0 : Math.min(current + 1, last));
	} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
		moveTo(current === null ? last : Math.max(current - 1, 0));
	} else if (event.key === 'Home') {
		moveTo(0);
	} else if (event.key === 'End') {
		moveTo(last);
	} else {
		return;
	}
	event.preventDefault();
	event.stopPropagation();
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/chart.manifest.css';
</style>
