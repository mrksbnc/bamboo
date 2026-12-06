import type { BoPopoverPlacement } from '@workspace/bamboo-core';
import {
	nextTick,
	onScopeDispose,
	ref,
	toValue,
	watch,
	type MaybeRefOrGetter,
	type Ref,
} from 'vue';
import { isRtl } from '#/composables/internal/direction.js';
import { getArrowOffset, getFloatingPosition } from '#/composables/internal/floating.js';

export interface UseFloatingOptions {
	/** If `true`, the content is visible and follows its trigger. */
	open: MaybeRefOrGetter<boolean>;
	/** The element that the content is placed next to. */
	trigger: MaybeRefOrGetter<HTMLElement | null | undefined>;
	/** The floating content. */
	content: MaybeRefOrGetter<HTMLElement | null | undefined>;
	/** The side and the alignment relative to the trigger. */
	placement: MaybeRefOrGetter<BoPopoverPlacement>;
	/** The gap in pixels between the trigger and the content. */
	offset: MaybeRefOrGetter<number>;
	/**
	 * How the content is positioned in CSS. `fixed` uses viewport coordinates, and `absolute`
	 * uses document coordinates.
	 * @default 'fixed'
	 */
	strategy?: 'fixed' | 'absolute';
}

export interface UseFloatingReturn {
	/**
	 * The inline style that places the content. It also sets `--bo-floating-arrow-x` and
	 * `--bo-floating-arrow-y`, where the middle of the trigger falls on the content, for an arrow.
	 */
	floatingStyle: Ref<Record<string, string>>;
	/** Measures the trigger and the content, and places the content again. */
	updatePosition: () => void;
}

/**
 * Places floating content next to its trigger. While the content is open, it follows the trigger
 * when someone resizes the window or scrolls.
 */
export function useFloating(options: UseFloatingOptions): UseFloatingReturn {
	const floatingStyle = ref<Record<string, string>>({});

	function updatePosition(): void {
		const trigger = toValue(options.trigger);
		const content = toValue(options.content);
		if (!trigger || !content) {
			return;
		}
		const box = trigger.getBoundingClientRect();
		const point = getFloatingPosition(
			box,
			content,
			toValue(options.placement),
			toValue(options.offset),
			isRtl(trigger),
		);
		const isAbsolute = options.strategy === 'absolute';
		const scrollTop = isAbsolute ? window.scrollY || document.documentElement.scrollTop || 0 : 0;
		const scrollLeft = isAbsolute ? window.scrollX || document.documentElement.scrollLeft || 0 : 0;
		const arrow = getArrowOffset(box, content, point);
		floatingStyle.value = {
			top: `${point.top + scrollTop}px`,
			left: `${point.left + scrollLeft}px`,
			'--bo-floating-arrow-x': `${arrow.x}px`,
			'--bo-floating-arrow-y': `${arrow.y}px`,
		};
	}

	function removeListeners(): void {
		if (typeof window === 'undefined') {
			return;
		}
		window.removeEventListener('resize', updatePosition);
		window.removeEventListener('scroll', updatePosition, true);
	}

	watch(
		() => toValue(options.open),
		(isOpen) => {
			if (typeof window === 'undefined') {
				return;
			}
			if (!isOpen) {
				removeListeners();
				return;
			}
			window.addEventListener('resize', updatePosition);
			window.addEventListener('scroll', updatePosition, true);
			void nextTick(() => {
				updatePosition();
				// Fonts and images can change the size of the content until the first frame.
				if (typeof requestAnimationFrame === 'function') {
					requestAnimationFrame(updatePosition);
				}
			});
		},
		{ immediate: true },
	);
	watch([() => toValue(options.placement), () => toValue(options.offset)], updatePosition, {
		flush: 'post',
	});
	onScopeDispose(removeListeners);

	return { floatingStyle, updatePosition };
}
