<template>
	<nav
		:id="id"
		:data-testid="dataTestId"
		:role="role"
		:aria-label="ariaLabel ?? 'Pagination'"
		:class="PAGINATION_MANIFEST.styles.container"
	>
		<ul :class="PAGINATION_MANIFEST.styles.list">
			<li :class="PAGINATION_MANIFEST.styles.item">
				<button
					type="button"
					:class="[PAGINATION_MANIFEST.styles.button, PAGINATION_MANIFEST.styles.buttonPrevious]"
					:disabled="disabled || page <= 1"
					:aria-label="labels?.previousPage ?? DEFAULT_LABELS.previousPage"
					@click="onPrev"
				>
					<slot name="previous">
						<bo-icon icon="chevron_left" size="sm" variant="inherit" />
						<span :class="PAGINATION_MANIFEST.styles.label">{{
							labels?.previous ?? DEFAULT_LABELS.previous
						}}</span>
					</slot>
				</button>
			</li>

			<template v-for="(p, index) in visiblePages" :key="`${index}-${p}`">
				<li :class="PAGINATION_MANIFEST.styles.item">
					<span v-if="p === '...'" :class="PAGINATION_MANIFEST.styles.ellipsis">
						<bo-icon icon="more_horizontal" size="sm" variant="inherit" />
					</span>
					<button
						v-else
						type="button"
						:class="[
							PAGINATION_MANIFEST.styles.button,
							p === page ? PAGINATION_MANIFEST.styles.buttonActive : '',
						]"
						:aria-label="labels?.page?.(p as number) ?? `Page ${p}`"
						:aria-current="p === page ? 'page' : undefined"
						:disabled="disabled"
						@click="() => onPage(p as number)"
					>
						{{ p }}
					</button>
				</li>
			</template>

			<li :class="PAGINATION_MANIFEST.styles.item">
				<button
					type="button"
					:class="[PAGINATION_MANIFEST.styles.button, PAGINATION_MANIFEST.styles.buttonNext]"
					:disabled="disabled || page >= totalPages"
					:aria-label="labels?.nextPage ?? DEFAULT_LABELS.nextPage"
					@click="onNext"
				>
					<slot name="next">
						<span :class="PAGINATION_MANIFEST.styles.label">{{
							labels?.next ?? DEFAULT_LABELS.next
						}}</span>
						<bo-icon icon="chevron_right" size="sm" variant="inherit" />
					</slot>
				</button>
			</li>
		</ul>
	</nav>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	PAGINATION_MANIFEST,
	type BoPaginationProps,
} from '@workspace/bamboo-core';
import { computed } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';

const DEFAULT_LABELS = PAGINATION_MANIFEST.defaults.labels;

const props = withDefaults(defineProps<BoPaginationProps>(), {
	id: () => generateComponentId('pagination'),
	dataTestId: () => generateDataTestId('pagination'),
	pageSize: () => PAGINATION_MANIFEST.defaults.pageSize,
	siblingCount: () => PAGINATION_MANIFEST.defaults.siblingCount,
	role: () => PAGINATION_MANIFEST.defaults.role,
});

defineSlots<{
	/** Replaces the content of the button that goes to the previous page. */
	previous?: () => unknown;
	/** Replaces the content of the button that goes to the next page. */
	next?: () => unknown;
}>();

const page = defineModel<number>('page', { default: 1 });

const totalPages = computed<number>(() => {
	return Math.max(1, Math.ceil(props.total / (props.pageSize ?? 10)));
});

/*
 * Renders the same number of items on every page, so the Previous and Next buttons never move: the first
 * and last pages, the current page with `siblingCount` pages on each side, and an ellipsis or a page
 * between them. Near either end, the pages next to that end fill the place of the missing ellipsis.
 */
const visiblePages = computed<(number | string)[]>(() => {
	const total = totalPages.value;
	const current = Math.min(Math.max(page.value, 1), total);
	const siblings = Math.max(0, props.siblingCount ?? 1);
	const slots = siblings * 2 + 5;
	const range = (from: number, to: number): number[] =>
		Array.from({ length: to - from + 1 }, (_, i) => from + i);

	if (total <= slots) {
		return range(1, total);
	}
	if (current <= siblings + 3) {
		return [...range(1, slots - 2), '...', total];
	}
	if (current >= total - siblings - 2) {
		return [1, '...', ...range(total - slots + 3, total)];
	}
	return [1, '...', ...range(current - siblings, current + siblings), '...', total];
});

function onPage(p: number): void {
	if (!props.disabled) {
		page.value = p;
	}
}

function onPrev(): void {
	if (!props.disabled && page.value > 1) {
		page.value--;
	}
}

function onNext(): void {
	if (!props.disabled && page.value < totalPages.value) {
		page.value++;
	}
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/pagination.manifest.css';
</style>
