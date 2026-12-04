<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="command"
		:class="COMMAND_MANIFEST.styles.base"
		@keydown="onKeydown"
	>
		<slot :search="search" :visible-count="visibleCount" />
	</div>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandProps,
} from '@workspace/bamboo-core';
import { computed, nextTick, onMounted, provide, ref, shallowReactive, watch, type Ref } from 'vue';
import { matchesSearch } from '#/components/bo-command/filter.js';
import { commandContextKey, type CommandItemRecord } from '#/components/bo-command/keys.js';

const props = withDefaults(defineProps<Omit<BoCommandProps, 'search'>>(), {
	id: () => generateComponentId('command'),
	dataTestId: () => generateDataTestId('command'),
	shouldFilter: () => COMMAND_MANIFEST.defaults.shouldFilter,
	loop: () => COMMAND_MANIFEST.defaults.loop,
	ariaLabel: () => COMMAND_MANIFEST.defaults.ariaLabel,
});

const search = defineModel<string>('search', { default: '' });

defineSlots<{ default?: (props: { search: string; visibleCount: number }) => unknown }>();

const items = shallowReactive(new Map<string, Readonly<Ref<CommandItemRecord>>>());
const highlightedId = ref<string>();
const listElement = ref<HTMLElement | null>(null);
const listId = ref(`${props.id}-list`);

const query = computed(() => search.value.trim());
const isFiltering = computed(() => props.shouldFilter && query.value !== '');
const visibleItems = computed(() => {
	const records = Array.from(items.values(), (item) => item.value);
	if (!isFiltering.value) {
		return records;
	}
	const filter = props.filter ?? matchesSearch;
	return records.filter((item) => filter(item.value, query.value, item.keywords));
});
const visibleIds = computed(() => new Set(visibleItems.value.map((item) => item.id)));
const visibleGroupIds = computed(() => new Set(visibleItems.value.map((item) => item.groupId)));
const visibleCount = computed(() => visibleItems.value.length);

/** The items that can be chosen, in DOM order. */
function enabledItems(): HTMLElement[] {
	return Array.from(
		listElement.value?.querySelectorAll<HTMLElement>(
			'[role="option"]:not([aria-disabled="true"])',
		) ?? [],
	);
}

function highlight(id: string | undefined): void {
	highlightedId.value = id;
}

function highlightElement(element: HTMLElement | undefined): void {
	highlight(element?.id);
	if (!element) {
		return;
	}
	// Show the heading of the group together with its first item.
	const first = enabledItems()[0];
	if (element === first && listElement.value) {
		listElement.value.scrollTop = 0;
	} else {
		element.scrollIntoView?.({ block: 'nearest' });
	}
}

/** Points at the selected item, or at the first one. */
function resetHighlight(): void {
	const elements = enabledItems();
	const selected = isFiltering.value
		? undefined
		: elements.find((element) => element.dataset['selected'] !== undefined);
	highlightElement(selected ?? elements[0]);
}

function move(direction: 1 | -1): void {
	const elements = enabledItems();
	const last = elements.length - 1;
	const current = elements.findIndex((element) => element.id === highlightedId.value);
	let next = current + direction;
	if (current < 0) {
		next = direction === 1 ? 0 : last;
	} else if (next < 0 || next > last) {
		next = props.loop ? (next < 0 ? last : 0) : current;
	}
	highlightElement(elements[next]);
}

function onKeydown(event: KeyboardEvent): void {
	// An input method uses the same keys to pick a candidate.
	if (event.defaultPrevented || event.isComposing) {
		return;
	}
	switch (event.key) {
		case 'ArrowDown':
			event.preventDefault();
			move(1);
			break;
		case 'ArrowUp':
			event.preventDefault();
			move(-1);
			break;
		case 'Home':
			event.preventDefault();
			highlightElement(enabledItems()[0]);
			break;
		case 'End':
			event.preventDefault();
			highlightElement(enabledItems().at(-1));
			break;
		case 'Enter': {
			const element = enabledItems().find((item) => item.id === highlightedId.value);
			if (element) {
				event.preventDefault();
				element.click();
			}
			break;
		}
	}
}

onMounted(resetHighlight);
watch(query, async () => {
	await nextTick();
	resetHighlight();
});
// Items that load later, or that go away, can leave the menu without a highlighted item.
watch(visibleIds, async (ids) => {
	await nextTick();
	if (!highlightedId.value || !ids.has(highlightedId.value)) {
		resetHighlight();
	}
});

provide(commandContextKey, {
	search,
	listId,
	ariaLabel: computed(() => props.ariaLabel),
	highlightedId,
	highlight,
	register: (item) => {
		const key = item.value.id;
		items.set(key, item);
		return () => {
			if (items.get(key) === item) {
				items.delete(key);
			}
		};
	},
	isVisible: (id) => visibleIds.value.has(id),
	isGroupVisible: (groupId) => visibleGroupIds.value.has(groupId),
	visibleCount,
	isFiltering,
	listElement,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
