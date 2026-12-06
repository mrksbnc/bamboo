<template>
	<div ref="rootRef" :id="id" :data-testid="dataTestId" :class="DROPDOWN_MANIFEST.styles.base">
		<slot v-if="hasOwnParts()" />
		<template v-else>
			<template v-for="selection in [readSelection()]" :key="0">
				<bo-dropdown-trigger :aria-label="ariaLabel">
					<slot name="trigger">Options</slot>
					<span v-if="selection" :class="DROPDOWN_MANIFEST.styles.value">
						<span v-if="selection.label !== undefined">{{ selection.label }}</span>
						<span
							v-for="(sizerLabel, index) in selection.labels"
							:key="index"
							:class="DROPDOWN_MANIFEST.styles.valueSizer"
							aria-hidden="true"
							>{{ sizerLabel }}</span
						>
					</span>
				</bo-dropdown-trigger>
			</template>
			<bo-dropdown-content>
				<slot />
			</bo-dropdown-content>
		</template>
	</div>
</template>
<script setup lang="ts">
import { DROPDOWN_MANIFEST, generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import type { BoDropdownProps } from '@workspace/bamboo-core';
import {
	Comment,
	computed,
	Fragment,
	nextTick,
	provide,
	ref,
	useId,
	useTemplateRef,
	type VNode,
	type VNodeArrayChildren,
	type VNodeChild,
} from 'vue';
import BoDropdownContent from '#/components/bo-dropdown/bo-dropdown-content.vue';
import BoDropdownRadioGroup from '#/components/bo-dropdown/bo-dropdown-radio-group.vue';
import BoDropdownRadioItem from '#/components/bo-dropdown/bo-dropdown-radio-item.vue';
import BoDropdownTrigger from '#/components/bo-dropdown/bo-dropdown-trigger.vue';
import { dropdownContextKey } from '#/components/bo-dropdown/keys.js';
import { getMenuItems } from '#/composables/internal/menu.js';
import { useDismiss } from '#/composables/internal/use-dismiss.js';

const props = withDefaults(defineProps<BoDropdownProps>(), {
	id: () => generateComponentId('dropdown'),
	dataTestId: () => generateDataTestId('dropdown'),
});
const slots = defineSlots<{
	/** The menu items, or a `BoDropdownTrigger` and a `BoDropdownContent`. */
	default?: () => VNode[];
	/** The content of the trigger button. */
	trigger?: () => VNode[];
}>();
const open = defineModel<boolean>('open', { default: false });
const rootRef = useTemplateRef<HTMLElement>('rootRef');
const triggerRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const uid = useId();

/**
 * Returns `true` if the default slot brings its own trigger and content. The root then renders the
 * slot as it is, so that the menu has one trigger and one surface.
 */
function hasOwnParts(): boolean {
	function isPart(node: VNode): boolean {
		if (node.type === Fragment && Array.isArray(node.children)) {
			return (node.children as VNode[]).some(isPart);
		}
		return node.type === BoDropdownTrigger || node.type === BoDropdownContent;
	}
	return slots.default?.().some(isPart) ?? false;
}

/** The radio group that the trigger shows: its selected label, and the labels of all its items. */
interface DropdownSelection {
	label: string | undefined;
	labels: string[];
}

/** Returns the VNodes of the default slot of a component VNode. */
function slotNodes(node: VNode): VNodeArrayChildren {
	const children = node.children as { default?: () => VNodeArrayChildren } | null;
	return typeof children?.default === 'function' ? children.default() : [];
}

/** Returns the text of VNodes, so that the trigger can show the text of an item without its icons. */
function textOf(child: VNodeChild): string {
	if (child === null || child === undefined || typeof child === 'boolean') {
		return '';
	}
	if (typeof child === 'string' || typeof child === 'number') {
		return String(child);
	}
	if (Array.isArray(child)) {
		return child.map((item) => textOf(item as VNodeChild)).join('');
	}
	if (child.type === Comment) {
		return '';
	}
	if (typeof child.children === 'string') {
		return child.children;
	}
	if (Array.isArray(child.children)) {
		return textOf(child.children);
	}
	return textOf(slotNodes(child));
}

/** Calls `visit` for each VNode, and for the children of fragments, which `v-for` and `v-if` make. */
function eachNode(nodes: VNodeArrayChildren, visit: (node: VNode) => boolean): boolean {
	return nodes.some((node) => {
		if (node === null || typeof node !== 'object' || Array.isArray(node)) {
			return Array.isArray(node) ? eachNode(node, visit) : false;
		}
		if (node.type === Fragment && Array.isArray(node.children)) {
			return eachNode(node.children, visit);
		}
		return visit(node);
	});
}

/**
 * Reads the first radio group of the menu, outside submenus, from the default slot. The menu isn't
 * rendered while it is closed, so the root reads the items from the slot instead of the page. It
 * runs while the root renders, so the trigger follows the value of the group and its items.
 */
function readSelection(): DropdownSelection | undefined {
	if (props.hideSelection) {
		return undefined;
	}
	let selection: DropdownSelection | undefined;
	eachNode(slots.default?.() ?? [], (group) => {
		if (group.type !== BoDropdownRadioGroup) {
			return false;
		}
		const value: unknown = group.props?.['value'];
		const items: { value: unknown; label: string }[] = [];
		eachNode(slotNodes(group), (item) => {
			if (item.type === BoDropdownRadioItem) {
				items.push({
					value: item.props?.['value'],
					label: textOf(slotNodes(item)).replace(/\s+/g, ' ').trim(),
				});
			}
			return false;
		});
		selection = {
			label: items.find((item) => item.value === value)?.label,
			labels: items.map((item) => item.label),
		};
		return true;
	});
	return selection;
}

function focusItem(position: 'first' | 'last'): void {
	void nextTick(() => {
		getMenuItems(contentRef.value)
			.at(position === 'first' ? 0 : -1)
			?.focus();
	});
}

function openAndFocus(position: 'first' | 'last'): void {
	if (props.disabled) {
		return;
	}
	open.value = true;
	focusItem(position);
}

function toggle(event?: MouseEvent): void {
	if (props.disabled) {
		return;
	}
	open.value = !open.value;
	// A click without a pointer comes from the keyboard.
	if (open.value && event?.detail === 0) {
		focusItem('first');
	}
}

function close(): void {
	open.value = false;
	triggerRef.value?.focus();
}

provide(dropdownContextKey, {
	open,
	disabled: computed(() => props.disabled),
	triggerId: `${uid}-trigger`,
	contentId: `${uid}-content`,
	triggerRef,
	contentRef,
	openAndFocus,
	toggle,
	close,
});
useDismiss({
	open,
	inside: () => [rootRef.value],
	closeOnEscape: false,
	onDismiss: () => {
		open.value = false;
	},
});
</script>
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
