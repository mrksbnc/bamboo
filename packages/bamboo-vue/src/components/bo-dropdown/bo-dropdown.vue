<template>
	<div ref="rootRef" :id="id" :data-testid="dataTestId" :class="DROPDOWN_MANIFEST.styles.base">
		<slot v-if="hasOwnParts()" />
		<template v-else>
			<bo-dropdown-trigger :aria-label="ariaLabel">
				<slot name="trigger">Options</slot>
			</bo-dropdown-trigger>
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
	computed,
	Fragment,
	nextTick,
	onBeforeUnmount,
	onMounted,
	provide,
	ref,
	useId,
	useTemplateRef,
	type VNode,
} from 'vue';
import { getMenuItems } from '../../composables/internal/menu';
import BoDropdownContent from './bo-dropdown-content.vue';
import BoDropdownTrigger from './bo-dropdown-trigger.vue';
import { dropdownContextKey } from './keys';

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

function onPointerdown(event: PointerEvent): void {
	if (open.value && !rootRef.value?.contains(event.target as Node)) {
		open.value = false;
	}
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
onMounted(() => document.addEventListener('pointerdown', onPointerdown));
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerdown));
</script>
<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/dropdown.manifest.css';
</style>
