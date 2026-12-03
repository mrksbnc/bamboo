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
import {
	computed,
	inject,
	nextTick,
	onMounted,
	onUnmounted,
	ref,
	useAttrs,
	watch,
	type StyleValue,
} from 'vue';
import { getFloatingPosition } from '../../composables/internal/floating';
import { getTabbableElements } from '../../composables/internal/use-overlay';
import { popoverContextKey } from './keys';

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
const contentStyle = ref<Record<string, string>>({});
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

function updatePosition(): void {
	const trigger = popoverContext.triggerRef.value;
	const content = contentRef.value;
	if (!trigger || !content) {
		return;
	}
	const point = getFloatingPosition(
		trigger.getBoundingClientRect(),
		content,
		placement.value,
		props.offset ?? popoverContext.offset.value,
	);
	const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
	const scrollLeft = window.scrollX || document.documentElement.scrollLeft || 0;
	contentStyle.value = {
		top: `${point.top + scrollTop}px`,
		left: `${point.left + scrollLeft}px`,
	};
}

function updateAfterOpen(isOpen: boolean): void {
	if (isOpen) {
		void nextTick(() => {
			updatePosition();
			if (typeof requestAnimationFrame === 'function') {
				requestAnimationFrame(updatePosition);
			}
		});
	}
}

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

watch(() => popoverContext.open.value, updateAfterOpen, { immediate: true });
watch(
	() => popoverContext.open.value,
	(isOpen) => {
		if (isOpen) {
			void nextTick(() => {
				const content = contentRef.value;
				const target = content && (getTabbableElements(content)[0] ?? content);
				target?.focus({ preventScroll: true });
			});
		} else if (contentRef.value?.contains(document.activeElement)) {
			popoverContext.triggerRef.value?.focus({ preventScroll: true });
		}
	},
);
onMounted(() => {
	window.addEventListener('resize', updatePosition);
	window.addEventListener('scroll', updatePosition, true);
});
onUnmounted(() => {
	window.removeEventListener('resize', updatePosition);
	window.removeEventListener('scroll', updatePosition, true);
});
watch(
	contentRef,
	(element) => {
		popoverContext.contentRef.value = element;
	},
	{ immediate: true },
);
</script>
