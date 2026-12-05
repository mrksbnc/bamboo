<template>
	<div
		:id="id"
		ref="panelRef"
		:data-testid="dataTestId"
		data-resizable-panel
		:data-size="size"
		:style="panelStyle"
		:class="RESIZABLE_MANIFEST.styles.panel"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import type { BoResizablePanelProps } from '@workspace/bamboo-core';
import { RESIZABLE_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import {
	computed,
	inject,
	onBeforeUnmount,
	onMounted,
	ref,
	useTemplateRef,
	type StyleValue,
} from 'vue';
import { resizableDirectionKey, resizablePanelsKey } from '#/components/bo-resizable/keys.js';

const props = withDefaults(defineProps<BoResizablePanelProps>(), {
	id: () => generateComponentId('resizable-panel'),
	dataTestId: () => generateDataTestId('resizable-panel'),
	defaultSize: 50,
	minSize: 10,
});

const direction = inject(resizableDirectionKey);
const panels = inject(resizablePanelsKey, undefined);
const panelRef = useTemplateRef<HTMLElement>('panelRef');
const size = ref(props.defaultSize);
const minSize = computed(() => {
	return props.minSize;
});
const panelStyle = computed<StyleValue>(() => {
	return {
		// The size grows the panel from zero, so the panels keep their ratio in a group whose
		// height is only a minimum, which a percentage basis would ignore.
		flex: `${size.value} 1 0%`,
		minWidth: direction?.value === 'vertical' ? undefined : `${props.minSize}%`,
		minHeight: direction?.value === 'vertical' ? `${props.minSize}%` : undefined,
	};
});

onMounted(() => {
	if (panelRef.value) {
		panels?.set(panelRef.value, { size, minSize });
	}
});

onBeforeUnmount(() => {
	if (panelRef.value) {
		panels?.delete(panelRef.value);
	}
});
</script>
