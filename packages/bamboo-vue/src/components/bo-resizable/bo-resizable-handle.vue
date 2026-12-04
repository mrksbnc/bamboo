<template>
	<div
		:id="id"
		ref="handleRef"
		:data-testid="dataTestId"
		data-slot="resizable-handle"
		role="separator"
		:aria-orientation="direction === 'horizontal' ? 'vertical' : 'horizontal'"
		:aria-valuenow="previous ? Math.round(previous.size.value) : undefined"
		:aria-valuemin="previous?.minSize.value"
		:aria-valuemax="previous ? Math.round(getMaxSize()) : undefined"
		tabindex="0"
		:class="RESIZABLE_MANIFEST.styles.handle[direction]"
		@pointerdown="onPointerDown"
		@keydown="onKeydown"
	>
		<div v-if="withHandle" :class="RESIZABLE_MANIFEST.styles.grip" aria-hidden="true">
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<circle v-for="[cx, cy] in GRIP_DOTS" :key="`${cx}-${cy}`" :cx="cx" :cy="cy" r="1" />
			</svg>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { BoResizableDirection, BoResizableHandleProps } from '@workspace/bamboo-core';
import { RESIZABLE_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import { computed, inject, onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue';
import {
	resizableDirectionKey,
	resizablePanelsKey,
	type ResizablePanelState,
} from '#/components/bo-resizable/keys.js';

const KEYBOARD_STEP = 5;
const GRIP_DOTS = [9, 15].flatMap((x) => [5, 12, 19].map((y) => [x, y] as const));

interface DragState {
	startPosition: number;
	startSize: number;
	groupSize: number;
	sign: 1 | -1;
}

withDefaults(defineProps<BoResizableHandleProps>(), {
	id: () => generateComponentId('resizable-handle'),
	dataTestId: () => generateDataTestId('resizable-handle'),
});

const injectedDirection = inject(resizableDirectionKey);
const panels = inject(resizablePanelsKey, undefined);
const handleRef = useTemplateRef<HTMLElement>('handleRef');
const previous = shallowRef<ResizablePanelState>();
const next = shallowRef<ResizablePanelState>();
let drag: DragState | undefined;

const direction = computed<BoResizableDirection>(() => {
	return injectedDirection?.value || 'horizontal';
});

function findPanel(side: 'previous' | 'next'): ResizablePanelState | undefined {
	const step = side === 'previous' ? 'previousElementSibling' : 'nextElementSibling';
	let element = handleRef.value?.[step] ?? null;
	while (element) {
		const panel = panels?.get(element);
		if (panel) {
			return panel;
		}
		element = element[step];
	}
	return undefined;
}

/** Finds the panels on both sides of the handle. Returns `false` if one is missing. */
function updatePanels(): boolean {
	previous.value = findPanel('previous');
	next.value = findPanel('next');
	return Boolean(previous.value && next.value);
}

function getMaxSize(): number {
	if (!previous.value || !next.value) {
		return 100;
	}
	return previous.value.size.value + next.value.size.value - next.value.minSize.value;
}

/** Sets the size of the previous panel. The next panel takes the rest of the space of both. */
function resize(size: number): void {
	if (!previous.value || !next.value) {
		return;
	}
	const total = previous.value.size.value + next.value.size.value;
	const value = Math.max(Math.min(size, getMaxSize()), previous.value.minSize.value);
	previous.value.size.value = value;
	next.value.size.value = total - value;
}

function isRtl(): boolean {
	return (
		direction.value === 'horizontal' &&
		handleRef.value !== null &&
		getComputedStyle(handleRef.value).direction === 'rtl'
	);
}

function getPosition(event: PointerEvent): number {
	return direction.value === 'horizontal' ? event.clientX : event.clientY;
}

function onPointerDown(event: PointerEvent): void {
	event.preventDefault();
	const group = handleRef.value?.parentElement?.getBoundingClientRect();
	if (!group || !updatePanels() || !previous.value) {
		return;
	}
	handleRef.value?.focus();
	drag = {
		startPosition: getPosition(event),
		startSize: previous.value.size.value,
		groupSize: Math.max(direction.value === 'horizontal' ? group.width : group.height, 1),
		sign: isRtl() ? -1 : 1,
	};
}

function onPointerMove(event: PointerEvent): void {
	if (!drag) {
		return;
	}
	const distance = (getPosition(event) - drag.startPosition) * drag.sign;
	resize(drag.startSize + (distance / drag.groupSize) * 100);
}

function onPointerUp(): void {
	drag = undefined;
}

onMounted(() => {
	window.addEventListener('pointermove', onPointerMove);
	window.addEventListener('pointerup', onPointerUp);
	window.addEventListener('pointercancel', onPointerUp);
});

onBeforeUnmount(() => {
	window.removeEventListener('pointermove', onPointerMove);
	window.removeEventListener('pointerup', onPointerUp);
	window.removeEventListener('pointercancel', onPointerUp);
});

function onKeydown(event: KeyboardEvent): void {
	const horizontal = direction.value === 'horizontal';
	const decreaseKey = horizontal ? (isRtl() ? 'ArrowRight' : 'ArrowLeft') : 'ArrowUp';
	const increaseKey = horizontal ? (isRtl() ? 'ArrowLeft' : 'ArrowRight') : 'ArrowDown';
	if (!['Home', 'End', decreaseKey, increaseKey].includes(event.key)) {
		return;
	}
	event.preventDefault();
	if (!updatePanels() || !previous.value) {
		return;
	}
	const current = previous.value.size.value;
	if (event.key === 'Home') {
		resize(previous.value.minSize.value);
	} else if (event.key === 'End') {
		resize(getMaxSize());
	} else {
		resize(current + (event.key === decreaseKey ? -KEYBOARD_STEP : KEYBOARD_STEP));
	}
}

onMounted(updatePanels);
</script>
