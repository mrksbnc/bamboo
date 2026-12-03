import { onScopeDispose, toValue, watch, type MaybeRefOrGetter } from 'vue';

/** Why a layer closes: a press outside of it, or the Escape key. */
export type DismissReason = 'outside' | 'escape';

/** The options of {@link useDismiss}. */
export interface UseDismissOptions {
	/** If `true`, the layer is open and listens for a press or a key that closes it. */
	open: MaybeRefOrGetter<boolean | undefined>;
	/** The elements that count as inside the layer, for example the trigger and the content. */
	inside?: () => (HTMLElement | null | undefined)[];
	/**
	 * If `true`, a press outside of the layer closes it.
	 * @default true
	 */
	closeOnOutside?: MaybeRefOrGetter<boolean | undefined>;
	/**
	 * If `true`, the Escape key closes the layer.
	 * @default true
	 */
	closeOnEscape?: MaybeRefOrGetter<boolean | undefined>;
	/**
	 * If `true`, the layer consumes the Escape key, so that the browser doesn't act on it too.
	 * @default true
	 */
	consumeEscape?: boolean;
	/** The function that closes the layer. */
	onDismiss: (reason: DismissReason) => void;
}

/**
 * Closes a layer that doesn't trap focus, such as a menu or a popover, when someone presses outside
 * of it or presses Escape. The composable listens only while the layer is open.
 */
export function useDismiss(options: UseDismissOptions): void {
	function onPointerdown(event: PointerEvent): void {
		if (toValue(options.closeOnOutside) === false) {
			return;
		}
		const target = event.target as Node;
		if (!options.inside?.().some((element) => element?.contains(target))) {
			options.onDismiss('outside');
		}
	}

	function onKeydown(event: KeyboardEvent): void {
		if (event.key !== 'Escape' || toValue(options.closeOnEscape) === false) {
			return;
		}
		if (options.consumeEscape !== false) {
			event.preventDefault();
			event.stopPropagation();
		}
		options.onDismiss('escape');
	}

	function removeListeners(): void {
		if (typeof document === 'undefined') {
			return;
		}
		document.removeEventListener('pointerdown', onPointerdown);
		document.removeEventListener('keydown', onKeydown);
	}

	watch(
		() => !!toValue(options.open),
		(isOpen) => {
			if (typeof document === 'undefined') {
				return;
			}
			removeListeners();
			if (isOpen) {
				if (options.inside) {
					document.addEventListener('pointerdown', onPointerdown);
				}
				document.addEventListener('keydown', onKeydown);
			}
		},
		{ immediate: true, flush: 'sync' },
	);
	onScopeDispose(removeListeners);
}
