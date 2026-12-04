<template>
	<Teleport to="body">
		<Transition name="bo-popover" @before-leave="markClosed">
			<div
				v-if="context.open.value"
				v-bind="restAttrs"
				:id="id || popoverContext.contentId.value"
				:data-testid="dataTestId"
				:role="role"
				:aria-labelledby="labelledBy"
				data-state="open"
				:data-placement="placement"
				:data-slot="'popover-content'"
				:class="contentClasses"
				:style="[attrs.style as StyleValue, contentStyle]"
				ref="contentRef"
				tabindex="-1"
				@keydown.escape="onEscape"
			>
				<slot />
				<div :class="POPOVER_MANIFEST.styles.arrow" aria-hidden="true" />
			</div>
		</Transition>
	</Teleport>
</template>

<script setup lang="ts">
import type { BoPopoverProps } from '@workspace/bamboo-core';
import { POPOVER_MANIFEST } from '@workspace/bamboo-core';
import { generateDataTestId, mergeTwClasses } from '@workspace/bamboo-core';
import { computed, inject, ref, useAttrs, watch, type StyleValue } from 'vue';
import { popoverContextKey } from '#/components/bo-popover/keys.js';
import { useFloatingFocus } from '#/composables/internal/use-floating-focus.js';
import { useFloating } from '#/composables/internal/use-floating.js';
import { getTabbableElements } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<BoPopoverProps>(), {
	dataTestId: () => generateDataTestId('popover-content'),
	role: () => POPOVER_MANIFEST.defaults.role,
});
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
const context = inject(popoverContextKey);
if (!context) {
	throw new Error('BoPopoverContent must be used inside BoPopover');
}
const popoverContext = context;

const contentRef = ref<HTMLElement | null>(null);
const placement = computed(() => {
	return props.placement ?? popoverContext.placement.value;
});
watch(
	() => props.id,
	(value) => {
		if (value) {
			popoverContext.contentId.value = value;
		}
	},
	{ immediate: true },
);
const contentClasses = computed(() => {
	return mergeTwClasses(
		POPOVER_MANIFEST.styles.content,
		POPOVER_MANIFEST.styles.placement[placement.value],
		(attrs.class as string | undefined) ?? '',
	);
});

const restAttrs = computed(() => {
	const { class: _class, style: _style, ...rest } = attrs;
	return rest;
});
const labelledBy = computed(() => {
	return attrs['aria-label'] || attrs['aria-labelledby']
		? (attrs['aria-labelledby'] as string | undefined)
		: popoverContext.triggerId.value;
});

const { floatingStyle: contentStyle } = useFloating({
	open: popoverContext.open,
	trigger: popoverContext.triggerRef,
	content: contentRef,
	placement,
	offset: () => props.offset ?? popoverContext.offset.value,
	strategy: 'absolute',
});
useFloatingFocus({
	open: popoverContext.open,
	content: contentRef,
	initialFocus: (content) => getTabbableElements(content)[0],
	returnFocus: () => popoverContext.triggerRef.value,
});

function onEscape(event: KeyboardEvent): void {
	if (popoverContext.closeOnEscape.value) {
		event.preventDefault();
		event.stopPropagation();
		popoverContext.close();
	}
}

function markClosed(element: Element): void {
	(element as HTMLElement).dataset['state'] = 'closed';
}

watch(
	contentRef,
	(element) => {
		popoverContext.contentRef.value = element;
	},
	{ immediate: true },
);
</script>
