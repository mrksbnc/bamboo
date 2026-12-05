import { nextTick, ref, toValue, watch, type MaybeRefOrGetter, type Ref } from 'vue';
import { isRtl } from '#/composables/internal/direction.js';
import { getLayoutSize } from '#/composables/internal/floating.js';

export interface UseFlipOptions {
	/** If `true`, the content is visible. */
	open: MaybeRefOrGetter<boolean | undefined>;
	/** The element that the content opens from. */
	trigger: MaybeRefOrGetter<HTMLElement | null | undefined>;
	/** The content, which CSS places next to the trigger. */
	content: MaybeRefOrGetter<HTMLElement | null | undefined>;
	/**
	 * The edge of the trigger that the content lines up with, unless the content doesn't fit.
	 * @default 'start'
	 */
	align?: 'start' | 'end';
}

export interface UseFlipReturn {
	/** The side that the content opens to. */
	side: Ref<'top' | 'bottom'>;
	/** The edge of the trigger that the content lines up with. */
	align: Ref<'start' | 'end'>;
}

/**
 * Picks the side and the alignment of content that CSS places above or below its trigger. The content
 * opens to the other side if it doesn't fit in the viewport and the other side has room for it.
 */
export function useFlip(options: UseFlipOptions): UseFlipReturn {
	const preferredAlign = options.align ?? 'start';
	const side = ref<'top' | 'bottom'>('bottom');
	const align = ref<'start' | 'end'>(preferredAlign);

	function update(): void {
		const trigger = toValue(options.trigger);
		const content = toValue(options.content);
		if (!trigger || !content) {
			return;
		}
		const box = trigger.getBoundingClientRect();
		const { width, height } = getLayoutSize(content);
		const fitsBelow = box.bottom + height <= window.innerHeight;
		side.value = !fitsBelow && box.top - height >= 0 ? 'top' : 'bottom';

		const rtl = isRtl(trigger);
		const fitsFromLeft = box.left + width <= window.innerWidth;
		const fitsFromRight = box.right - width >= 0;
		const fits = {
			start: rtl ? fitsFromRight : fitsFromLeft,
			end: rtl ? fitsFromLeft : fitsFromRight,
		};
		const other = preferredAlign === 'start' ? 'end' : 'start';
		align.value = !fits[preferredAlign] && fits[other] ? other : preferredAlign;
	}

	watch(
		() => !!toValue(options.open),
		(isOpen) => {
			if (isOpen && typeof window !== 'undefined') {
				void nextTick(update);
			}
		},
		{ immediate: true },
	);

	return { side, align };
}
