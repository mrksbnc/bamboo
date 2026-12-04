import { nextTick, onScopeDispose, ref, toValue, type MaybeRefOrGetter, type Ref } from 'vue';
import { getLayoutSize } from '#/composables/internal/floating.js';
import { getMenuItems, moveMenuFocus } from '#/composables/internal/menu.js';

/** How long in milliseconds the pointer rests on the trigger before the submenu opens. */
const OPEN_DELAY = 100;

/** How long in milliseconds the submenu stays open after the pointer leaves it. */
const CLOSE_DELAY = 200;

/** The options of {@link useSubmenu}. */
export interface UseSubmenuOptions {
	/** If `true`, the submenu is open. The composable writes to it. */
	open: Ref<boolean>;
	/** If `true`, the submenu can't open. */
	disabled: MaybeRefOrGetter<boolean | undefined>;
	/** The item that opens the submenu. */
	trigger: MaybeRefOrGetter<HTMLElement | null | undefined>;
	/** The element with the `menu` role. */
	content: MaybeRefOrGetter<HTMLElement | null | undefined>;
}

export interface UseSubmenuReturn {
	/** The side that the submenu opens to, in writing direction. */
	side: Ref<'start' | 'end'>;
	onTriggerClick: () => void;
	onTriggerKeydown: (event: KeyboardEvent) => void;
	onContentKeydown: (event: KeyboardEvent) => void;
	onPointerenter: (event: PointerEvent) => void;
	onPointerleave: (event: PointerEvent) => void;
}

/**
 * Opens and closes a submenu with the pointer and the keyboard. The submenu opens to the other side
 * if it doesn't fit in the viewport and the other side has room for it.
 */
export function useSubmenu(options: UseSubmenuOptions): UseSubmenuReturn {
	const side = ref<'start' | 'end'>('end');
	let timer: ReturnType<typeof setTimeout> | undefined;

	function isRtl(): boolean {
		const trigger = toValue(options.trigger);
		return !!trigger && getComputedStyle(trigger).direction === 'rtl';
	}

	function updateSide(): void {
		const trigger = toValue(options.trigger);
		const content = toValue(options.content);
		if (!trigger || !content) {
			return;
		}
		const box = trigger.getBoundingClientRect();
		const { width } = getLayoutSize(content);
		const fitsRight = box.right + width <= window.innerWidth;
		const fitsLeft = box.left - width >= 0;
		const [fitsEnd, fitsStart] = isRtl() ? [fitsLeft, fitsRight] : [fitsRight, fitsLeft];
		side.value = !fitsEnd && fitsStart ? 'start' : 'end';
	}

	async function open(focusFirst: boolean): Promise<void> {
		if (toValue(options.disabled)) {
			return;
		}
		options.open.value = true;
		await nextTick();
		updateSide();
		if (focusFirst) {
			getMenuItems(toValue(options.content))[0]?.focus();
		}
	}

	function closeAndFocus(): void {
		options.open.value = false;
		toValue(options.trigger)?.focus();
	}

	function onTriggerClick(): void {
		clearTimeout(timer);
		void open(true);
	}

	function onTriggerKeydown(event: KeyboardEvent): void {
		const openKey = isRtl() ? 'ArrowLeft' : 'ArrowRight';
		const closeKey = isRtl() ? 'ArrowRight' : 'ArrowLeft';
		if (['Enter', ' ', openKey].includes(event.key)) {
			event.preventDefault();
			event.stopPropagation();
			onTriggerClick();
		} else if (options.open.value && [closeKey, 'Escape'].includes(event.key)) {
			event.preventDefault();
			event.stopPropagation();
			closeAndFocus();
		}
	}

	function onContentKeydown(event: KeyboardEvent): void {
		const closeKey = isRtl() ? 'ArrowRight' : 'ArrowLeft';
		if (event.key === 'Escape' || event.key === closeKey) {
			event.preventDefault();
			event.stopPropagation();
			closeAndFocus();
		} else if (moveMenuFocus(event, toValue(options.content))) {
			event.stopPropagation();
		}
	}

	function onPointerenter(event: PointerEvent): void {
		// Touch has no hover. A tap clicks the trigger.
		if (event.pointerType !== 'mouse') {
			return;
		}
		clearTimeout(timer);
		if (!options.open.value) {
			timer = setTimeout(() => void open(false), OPEN_DELAY);
		}
	}

	function onPointerleave(event: PointerEvent): void {
		if (event.pointerType !== 'mouse') {
			return;
		}
		clearTimeout(timer);
		timer = setTimeout(() => {
			const hadFocus = toValue(options.content)?.contains(document.activeElement);
			if (hadFocus) {
				closeAndFocus();
			} else {
				options.open.value = false;
			}
		}, CLOSE_DELAY);
	}

	onScopeDispose(() => clearTimeout(timer));

	return {
		side,
		onTriggerClick,
		onTriggerKeydown,
		onContentKeydown,
		onPointerenter,
		onPointerleave,
	};
}
