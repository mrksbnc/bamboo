<template>
	<Teleport to="body">
		<Transition name="bo-hover-card" @before-leave="markClosed">
			<div
				v-if="context.open.value"
				v-bind="$attrs"
				:id="id"
				:data-testid="dataTestId"
				:role="role"
				data-state="open"
				:class="contentClasses"
				:style="contentStyle"
				ref="contentRef"
				@mouseenter="context.scheduleOpen"
				@mouseleave="context.scheduleClose"
			>
				<slot />
			</div>
		</Transition>
	</Teleport>
</template>

<script setup lang="ts">
import {
	HOVER_CARD_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoHoverCardProps,
} from '@workspace/bamboo-core';
import { computed, inject, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { getFloatingPosition } from '../../composables/internal/floating';
import { hoverCardContextKey } from './keys';

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<BoHoverCardProps>(), {
	id: () => generateComponentId('hover-card-content'),
	dataTestId: () => generateDataTestId('hover-card-content'),
	role: () => HOVER_CARD_MANIFEST.defaults.role,
});
const context = inject(hoverCardContextKey);
if (!context) {
	throw new Error('BoHoverCardContent must be used inside BoHoverCard');
}
const hoverContext = context;

const contentRef = ref<HTMLElement>();
const contentStyle = ref<Record<string, string>>({});
const placement = computed(() => props.placement ?? hoverContext.placement.value);
const contentClasses = computed(() =>
	mergeTwClasses(
		HOVER_CARD_MANIFEST.styles.content,
		HOVER_CARD_MANIFEST.styles.placement[placement.value],
	),
);

function updatePosition(): void {
	const trigger = hoverContext.triggerRef.value;
	const content = contentRef.value;
	if (!trigger || !content) {
		return;
	}
	const point = getFloatingPosition(
		trigger.getBoundingClientRect(),
		content,
		placement.value,
		props.offset ?? hoverContext.offset.value,
	);
	contentStyle.value = { top: `${point.top}px`, left: `${point.left}px` };
}

function markClosed(element: Element): void {
	(element as HTMLElement).dataset['state'] = 'closed';
}

watch(
	() => hoverContext.open.value,
	(isOpen) => {
		if (isOpen) {
			void nextTick(updatePosition);
		}
	},
	{ immediate: true },
);
watch(
	contentRef,
	(element) => {
		hoverContext.contentRef.value = element;
	},
	{ immediate: true },
);
onMounted(() => {
	window.addEventListener('resize', updatePosition);
	window.addEventListener('scroll', updatePosition, true);
});
onUnmounted(() => {
	window.removeEventListener('resize', updatePosition);
	window.removeEventListener('scroll', updatePosition, true);
});
</script>
