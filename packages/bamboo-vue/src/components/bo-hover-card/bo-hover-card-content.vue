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
import { computed, inject, ref, watch } from 'vue';
import { hoverCardContextKey } from '#/components/bo-hover-card/keys.js';
import { useFloating } from '#/composables/internal/use-floating.js';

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
const placement = computed(() => props.placement ?? hoverContext.placement.value);
const contentClasses = computed(() =>
	mergeTwClasses(
		HOVER_CARD_MANIFEST.styles.content,
		HOVER_CARD_MANIFEST.styles.placement[placement.value],
	),
);

const { floatingStyle: contentStyle } = useFloating({
	open: hoverContext.open,
	trigger: hoverContext.triggerRef,
	content: contentRef,
	placement,
	offset: () => props.offset ?? hoverContext.offset.value,
});

function markClosed(element: Element): void {
	(element as HTMLElement).dataset['state'] = 'closed';
}

watch(
	contentRef,
	(element) => {
		hoverContext.contentRef.value = element;
	},
	{ immediate: true },
);
</script>
