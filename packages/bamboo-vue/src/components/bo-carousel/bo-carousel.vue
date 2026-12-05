<template>
	<section
		:id="id"
		:data-testid="dataTestId"
		:aria-label="ariaLabel"
		aria-roledescription="carousel"
		:data-orientation="orientation"
		:class="CAROUSEL_MANIFEST.styles.base"
		@mouseenter="onHover(true)"
		@mouseleave="onHover(false)"
		@focusin="onFocusin"
		@focusout="onFocusout"
		@keydown="onKeydown"
	>
		<div ref="viewportRef" :class="CAROUSEL_MANIFEST.styles.viewport">
			<div
				v-if="getItemCount()"
				:class="CAROUSEL_MANIFEST.styles.content"
				:style="getContentStyle()"
			>
				<div
					v-for="(_, index) in getItemCount()"
					:key="index"
					role="group"
					aria-roledescription="slide"
					:inert="index !== current || undefined"
					:class="CAROUSEL_MANIFEST.styles.item"
					:style="getItemStyle(index)"
				>
					<slot :name="`item-${index}`" :index="index" />
				</div>
			</div>
			<slot v-else />
		</div>
		<div v-if="getItemCount() > 1" :class="CAROUSEL_MANIFEST.styles.controls">
			<button
				type="button"
				:class="CAROUSEL_MANIFEST.styles.button"
				:disabled="!loop && current === 0"
				aria-label="Previous slide"
				@click="previous"
			>
				<bo-icon icon="arrow_left" size="sm" aria-hidden="true" />
			</button>
			<button
				v-for="index in getItemCount()"
				:key="index"
				type="button"
				:class="[
					CAROUSEL_MANIFEST.styles.indicator,
					index - 1 === current ? CAROUSEL_MANIFEST.styles.indicatorActive : '',
				]"
				:aria-label="`Go to slide ${index}`"
				:aria-current="index - 1 === current ? 'true' : undefined"
				@click="goTo(index - 1)"
			/>
			<button
				type="button"
				:class="CAROUSEL_MANIFEST.styles.button"
				:disabled="!loop && current === getItemCount() - 1"
				aria-label="Next slide"
				@click="next"
			>
				<bo-icon icon="arrow_right" size="sm" aria-hidden="true" />
			</button>
		</div>
	</section>
</template>

<script setup lang="ts">
import {
	CAROUSEL_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCarouselProps,
} from '@workspace/bamboo-core';
import {
	computed,
	onMounted,
	onUnmounted,
	useSlots,
	useTemplateRef,
	watch,
	type StyleValue,
} from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { getArrowKeys } from '#/composables/internal/direction.js';

const props = withDefaults(defineProps<BoCarouselProps>(), {
	id: () => generateComponentId('carousel'),
	dataTestId: () => generateDataTestId('carousel'),
	loop: () => CAROUSEL_MANIFEST.defaults.loop,
	autoplay: () => CAROUSEL_MANIFEST.defaults.autoplay,
	interval: () => CAROUSEL_MANIFEST.defaults.interval,
	orientation: () => CAROUSEL_MANIFEST.defaults.orientation,
});
const viewportRef = useTemplateRef<HTMLElement>('viewportRef');
const slots = useSlots();
const model = defineModel<number>({ default: 0 });
const current = computed(() => {
	return model.value;
});
let hovered = false;
let focused = false;
let timer: ReturnType<typeof setInterval> | undefined;

/** Counts the slides. `slots` isn't reactive, so the count can't be a computed value. */
function getItemCount(): number {
	return Object.keys(slots).filter((name) => /^item-\d+$/.test(name)).length;
}

/** The stylesheet moves horizontal slides by this index, in the direction of the text. */
function getContentStyle(): StyleValue {
	return props.orientation === 'vertical' ? undefined : { '--bo-carousel-index': current.value };
}

/** Vertical slides share one grid cell, so each one moves on its own by its height and the gap. */
function getItemStyle(index: number): StyleValue {
	return props.orientation === 'vertical'
		? { transform: `translateY(calc((100% + 1rem) * ${index - current.value}))` }
		: undefined;
}

function goTo(index: number): void {
	model.value = Math.max(0, Math.min(index, getItemCount() - 1));
}
function next(): void {
	const count = getItemCount();
	if (current.value < count - 1) {
		goTo(current.value + 1);
	} else if (count && props.loop) {
		goTo(0);
	}
}

function previous(): void {
	const count = getItemCount();
	if (current.value > 0) {
		goTo(current.value - 1);
	} else if (count && props.loop) {
		goTo(count - 1);
	}
}

function pause(): void {
	clearInterval(timer);
	timer = undefined;
}

function resume(): void {
	pause();
	if (props.autoplay) {
		timer = setInterval(next, props.interval);
	}
}

function updateAutoplay(): void {
	if (hovered || focused) {
		pause();
	} else {
		resume();
	}
}

function onHover(value: boolean): void {
	hovered = value;
	updateAutoplay();
}

function onFocusin(): void {
	focused = true;
	updateAutoplay();
}

function onFocusout(event: FocusEvent): void {
	const root = event.currentTarget as HTMLElement;
	focused = root.contains(event.relatedTarget as Node | null);
	updateAutoplay();
}

function onKeydown(event: KeyboardEvent): void {
	const target = event.target as HTMLElement;
	if (
		event.defaultPrevented ||
		target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')
	) {
		return;
	}
	const keys = getArrowKeys(target, props.orientation);
	if (event.key === keys.previous) {
		event.preventDefault();
		previous();
	} else if (event.key === keys.next) {
		event.preventDefault();
		next();
	}
}

watch(() => [props.autoplay, props.interval], updateAutoplay);
onMounted(resume);
onUnmounted(pause);
defineExpose({ next, previous, goTo, pause, resume, viewportRef });
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/carousel.manifest.css';
</style>
