<template>
	<div
		ref="triggerRef"
		:class="TOOLTIP_MANIFEST.styles.triggerWrapper"
		@mouseenter="onPointerEnter"
		@mouseleave="onPointerLeave"
		@focusin="onFocusIn"
		@focusout="onFocusOut"
		@click="onClick"
	>
		<slot />
		<Teleport to="body">
			<div
				v-if="isVisible"
				ref="tooltipRef"
				:id="id"
				:data-testid="dataTestId"
				:role="role"
				:class="tooltipClasses"
				:style="tooltipStyle"
				@mouseenter="onPointerEnter"
				@mouseleave="onPointerLeave"
				@click.stop
			>
				{{ content }}
				<slot name="content" />
				<div v-if="arrow" :class="arrowClasses"></div>
			</div>
		</Teleport>
	</div>
</template>

<script setup lang="ts">
import {
	TOOLTIP_MANIFEST,
	generateDataTestId,
	mergeTwClasses,
	type BoTooltipProps,
} from '@workspace/bamboo-core';
import { computed, nextTick, onMounted, onUnmounted, ref, useId, useTemplateRef, watch } from 'vue';
import { useDismiss } from '../../composables/internal/use-dismiss';
import { useFloating } from '../../composables/internal/use-floating';

const props = withDefaults(defineProps<BoTooltipProps>(), {
	placement: () => TOOLTIP_MANIFEST.defaults.placement,
	trigger: () => TOOLTIP_MANIFEST.defaults.trigger,
	showDelay: () => TOOLTIP_MANIFEST.defaults.showDelay,
	hideDelay: () => TOOLTIP_MANIFEST.defaults.hideDelay,
	offset: () => TOOLTIP_MANIFEST.defaults.offset,
	arrow: () => TOOLTIP_MANIFEST.defaults.arrow,
	role: () => TOOLTIP_MANIFEST.defaults.role,
});

const emit = defineEmits<{
	(event: 'show'): void;
	(event: 'hide'): void;
}>();

const triggerRef = useTemplateRef<HTMLElement>('triggerRef');
const tooltipRef = useTemplateRef<HTMLElement>('tooltipRef');

const isVisible = ref(false);
const uid = useId();
const id = computed(() => props.id ?? `tooltip-${uid}`);
const dataTestId = computed(() => props.dataTestId ?? generateDataTestId('BoTooltip'));

const tooltipClasses = computed(() => {
	return mergeTwClasses(
		TOOLTIP_MANIFEST.styles.base,
		TOOLTIP_MANIFEST.styles.placement[props.placement!],
	);
});

const arrowClasses = computed(() => {
	return mergeTwClasses(
		TOOLTIP_MANIFEST.styles.arrow,
		TOOLTIP_MANIFEST.styles.arrowPlacement[props.placement!],
	);
});

let showTimer: ReturnType<typeof setTimeout> | undefined;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
/** The element that the tooltip describes while it's visible. */
let described: HTMLElement | undefined;

function clearTimers(): void {
	clearTimeout(showTimer);
	clearTimeout(hideTimer);
}

/** Adds the tooltip id to the description of the trigger, and keeps ids that are already there. */
function addDescription(): void {
	described =
		triggerRef.value?.querySelector<HTMLElement>(
			'button, a, input, select, textarea, [tabindex]',
		) ?? undefined;
	const ids = described?.getAttribute('aria-describedby')?.split(/\s+/).filter(Boolean) ?? [];
	described?.setAttribute('aria-describedby', [...new Set([...ids, id.value])].join(' '));
}

function removeDescription(): void {
	const ids = described?.getAttribute('aria-describedby')?.split(/\s+/) ?? [];
	const rest = ids.filter((value) => value && value !== id.value);
	if (rest.length) {
		described?.setAttribute('aria-describedby', rest.join(' '));
	} else {
		described?.removeAttribute('aria-describedby');
	}
	described = undefined;
}

const { floatingStyle: tooltipStyle, updatePosition } = useFloating({
	open: isVisible,
	trigger: triggerRef,
	content: tooltipRef,
	placement: () => props.placement!,
	offset: () => props.offset!,
});

function show(): void {
	if (props.disabled) {
		return;
	}
	clearTimers();
	if (isVisible.value) {
		return;
	}
	showTimer = setTimeout(() => {
		isVisible.value = true;
		addDescription();
		void nextTick(() => {
			updatePosition();
			emit('show');
		});
	}, props.showDelay);
}

function hideNow(): void {
	clearTimers();
	if (!isVisible.value) {
		return;
	}
	isVisible.value = false;
	removeDescription();
	emit('hide');
}

function hide(): void {
	clearTimers();
	hideTimer = setTimeout(hideNow, props.hideDelay);
}

function onPointerEnter(): void {
	if (props.trigger === 'hover') {
		show();
	}
}

function onPointerLeave(): void {
	if (props.trigger === 'hover') {
		hide();
	}
}

function onFocusIn(): void {
	if (props.trigger === 'hover' || props.trigger === 'focus') {
		show();
	}
}

function onFocusOut(event: FocusEvent): void {
	if (triggerRef.value?.contains(event.relatedTarget as Node | null)) {
		return;
	}
	if (props.trigger === 'hover' || props.trigger === 'focus') {
		hide();
	}
}

function onClick(): void {
	if (props.trigger !== 'click') {
		return;
	}
	if (isVisible.value) {
		hide();
	} else {
		show();
	}
}

useDismiss({
	open: isVisible,
	closeOnEscape: () => props.trigger !== 'manual',
	consumeEscape: false,
	onDismiss: hideNow,
});
watch(
	() => props.visible,
	(visible) => {
		if (props.trigger !== 'manual') {
			return;
		}
		if (visible) {
			show();
		} else {
			hide();
		}
	},
);
watch(
	() => props.disabled,
	(disabled) => {
		if (disabled) {
			hideNow();
		}
	},
);

onMounted(() => {
	if (props.trigger === 'manual' && props.visible) {
		show();
	}
});
onUnmounted(() => {
	clearTimers();
	removeDescription();
});
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/tooltip.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
