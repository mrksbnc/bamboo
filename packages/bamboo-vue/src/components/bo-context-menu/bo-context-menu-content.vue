<template>
	<Teleport to="body">
		<Transition name="bo-context-menu" @before-leave="markClosed">
			<div
				v-if="context.open.value"
				v-bind="$attrs"
				:id="id"
				:data-testid="dataTestId"
				:role="role"
				data-state="open"
				:class="CONTEXT_MENU_MANIFEST.styles.content"
				:style="contentStyle"
				ref="contentRef"
				tabindex="-1"
				@keydown="onKeydown"
			>
				<slot />
			</div>
		</Transition>
	</Teleport>
</template>

<script setup lang="ts">
import {
	CONTEXT_MENU_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoContextMenuProps,
} from '@workspace/bamboo-core';
import { inject, nextTick, ref, useTemplateRef, watch } from 'vue';
import { clampToViewport, getLayoutSize } from '../../composables/internal/floating';
import { moveMenuFocus } from '../../composables/internal/menu';
import { contextMenuContextKey } from './keys';

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<BoContextMenuProps>(), {
	id: () => generateComponentId('context-menu-content'),
	dataTestId: () => generateDataTestId('context-menu-content'),
	role: () => CONTEXT_MENU_MANIFEST.defaults.role,
});
const context = inject(contextMenuContextKey);
if (!context) {
	throw new Error('BoContextMenuContent must be used inside BoContextMenu');
}
const menuContext = context;

const contentRef = useTemplateRef<HTMLElement>('contentRef');
const contentStyle = ref<Record<string, string>>({});

function onKeydown(event: KeyboardEvent): void {
	// Tab leaves neither the menu nor its items, as in a native context menu.
	if (event.key === 'Tab') {
		event.preventDefault();
		return;
	}
	moveMenuFocus(event, contentRef.value);
}

function updatePosition(): void {
	const { x, y } = menuContext.position.value;
	if (!contentRef.value) {
		return;
	}
	const point = clampToViewport({ top: y, left: x }, getLayoutSize(contentRef.value));
	contentStyle.value = { top: `${point.top}px`, left: `${point.left}px` };
}

function markClosed(element: Element): void {
	(element as HTMLElement).dataset['state'] = 'closed';
}

let previousFocus: HTMLElement | null = null;

watch(
	() => menuContext.open.value,
	(isOpen) => {
		if (isOpen) {
			previousFocus = document.activeElement as HTMLElement | null;
			void nextTick(() => contentRef.value?.focus({ preventScroll: true }));
		} else if (contentRef.value?.contains(document.activeElement)) {
			previousFocus?.focus({ preventScroll: true });
		}
	},
);
watch(
	[() => menuContext.open.value, () => menuContext.position.value],
	([isOpen]) => {
		if (isOpen) {
			void nextTick(updatePosition);
		}
	},
	{ immediate: true },
);
watch(
	contentRef,
	(element) => {
		menuContext.contentRef.value = element;
	},
	{ immediate: true },
);
</script>
