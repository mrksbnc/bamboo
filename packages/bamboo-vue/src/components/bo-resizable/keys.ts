import type { BoResizableDirection } from '@workspace/bamboo-core';
import type { ComputedRef, InjectionKey, Ref } from 'vue';

/** The size of a panel, in percent of the group. */
export interface ResizablePanelState {
	size: Ref<number>;
	minSize: ComputedRef<number>;
}

export const resizableDirectionKey = Symbol('resizable-direction') as InjectionKey<
	Ref<BoResizableDirection>
>;
/** The state of each panel of the group, by its element. */
export const resizablePanelsKey = Symbol('resizable-panels') as InjectionKey<
	Map<Element, ResizablePanelState>
>;
