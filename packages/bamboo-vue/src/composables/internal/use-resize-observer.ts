import { onScopeDispose, type Ref, watch } from 'vue';

/**
 * Calls a function when the size of an element changes, until the scope is disposed.
 *
 * @param target - The element to observe. A new element replaces the observed one.
 * @param callback - The function to call.
 */
export function useResizeObserver(
	target: Readonly<Ref<Element | null | undefined>>,
	callback: () => void,
): void {
	let observer: ResizeObserver | undefined;

	function disconnect(): void {
		observer?.disconnect();
		observer = undefined;
	}

	watch(
		target,
		(element) => {
			disconnect();
			if (!element || typeof ResizeObserver === 'undefined') return;
			observer = new ResizeObserver(() => callback());
			observer.observe(element);
		},
		{ immediate: true, flush: 'post' },
	);
	onScopeDispose(disconnect);
}
