<template>
	<nav
		:id="id"
		ref="navRef"
		:data-testid="dataTestId"
		:role="role"
		:aria-label="ariaLabel ?? 'Breadcrumb'"
		:class="BREADCRUMB_MANIFEST.styles.nav"
	>
		<ol :class="BREADCRUMB_MANIFEST.styles.list">
			<li
				v-for="entry in entries"
				:key="entry.index"
				:class="BREADCRUMB_MANIFEST.styles.item"
				:data-slot="entry.hidden ? 'breadcrumb-ellipsis' : undefined"
			>
				<slot v-if="entry.hidden" name="ellipsis" :items="entry.hidden" :expand="expand">
					<button
						type="button"
						:aria-label="ellipsisAriaLabel"
						:class="BREADCRUMB_MANIFEST.styles.ellipsis"
						@click="expand"
					>
						<bo-icon icon="more_horizontal" size="sm" variant="inherit" />
					</button>
				</slot>
				<a
					v-else-if="entry.item.href && !entry.current"
					:href="entry.item.href"
					:class="BREADCRUMB_MANIFEST.styles.link"
				>
					<bo-icon
						v-if="entry.item.icon"
						:icon="entry.item.icon"
						size="sm"
						variant="inherit"
						:class="BREADCRUMB_MANIFEST.styles.icon"
					/>
					{{ entry.item.label }}
				</a>
				<span
					v-else
					:class="
						entry.current ? BREADCRUMB_MANIFEST.styles.current : BREADCRUMB_MANIFEST.styles.link
					"
					:aria-current="entry.current ? 'page' : undefined"
				>
					<bo-icon
						v-if="entry.item.icon"
						:icon="entry.item.icon"
						size="sm"
						variant="inherit"
						:class="BREADCRUMB_MANIFEST.styles.icon"
					/>
					{{ entry.item.label }}
				</span>
				<span
					v-if="!entry.current"
					:class="BREADCRUMB_MANIFEST.styles.separator"
					aria-hidden="true"
				>
					<template v-if="separator">{{ separator }}</template>
					<bo-icon v-else icon="chevron_right" size="sm" variant="inherit" />
				</span>
			</li>
		</ol>
	</nav>
</template>

<script setup lang="ts">
import {
	BREADCRUMB_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoBreadcrumbItem,
	type BoBreadcrumbProps,
} from '@workspace/bamboo-core';
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';

interface BreadcrumbEntry {
	/** The position of the item, or the position of the first collapsed item. */
	index: number;
	item: BoBreadcrumbItem;
	current: boolean;
	/** The items that the ellipsis stands for. */
	hidden?: BoBreadcrumbItem[];
}

const props = withDefaults(defineProps<BoBreadcrumbProps>(), {
	id: () => generateComponentId('breadcrumb'),
	dataTestId: () => generateDataTestId('breadcrumb'),
	ellipsisAriaLabel: () => BREADCRUMB_MANIFEST.defaults.ellipsisAriaLabel,
});

defineSlots<{
	ellipsis?: (props: { items: BoBreadcrumbItem[]; expand: () => void }) => unknown;
}>();

const navRef = useTemplateRef<HTMLElement>('navRef');
const expanded = ref(false);

const entries = computed<BreadcrumbEntry[]>(() => {
	const all = props.items.map((item, index) => ({
		index,
		item,
		current: index === props.items.length - 1,
	}));
	const max = Math.max(2, props.maxItems ?? Infinity);
	if (expanded.value || all.length <= max) {
		return all;
	}
	// The first item and the last `max - 1` items stay.
	const hidden = props.items.slice(1, all.length - max + 1);
	return [
		all[0]!,
		{ index: 1, item: hidden[0]!, current: false, hidden },
		...all.slice(all.length - max + 1),
	];
});

/** Shows every item, and moves the focus from the ellipsis to the first link that it showed. */
async function expand(): Promise<void> {
	const focusIsInside = navRef.value?.contains(document.activeElement);
	expanded.value = true;
	await nextTick();
	if (focusIsInside) {
		const items = navRef.value?.querySelectorAll('li') ?? [];
		const link = [...items]
			.slice(1)
			.find((item) => item.querySelector('a'))
			?.querySelector('a');
		link?.focus();
	}
}

// Compares the content: a parent can pass an equal array on every render.
watch(
	() => JSON.stringify(props.items.map(({ label, href }) => [label, href])),
	() => {
		expanded.value = false;
	},
);
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/breadcrumb.manifest.css';
</style>
