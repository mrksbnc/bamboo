import type { BoTabsActivationMode, BoTabsOrientation, BoTabsValue } from '@workspace/bamboo-core';
import type { ComputedRef, InjectionKey, Ref } from 'vue';

export interface TabsItem {
	value: BoTabsValue;
	id: string;
	disabled: boolean;
}

/** Returns the part of an element id that identifies the tab with this value. */
export function tabsValueKey(value: BoTabsValue): string {
	return String(value).replace(/[^a-zA-Z0-9_-]+/g, '-');
}

/** The id of the tab group. Trigger and panel ids start with it, so that groups don't collide. */
export const tabsIdKey: InjectionKey<ComputedRef<string | undefined>> = Symbol('tabsId');
export const tabsActiveValueKey: InjectionKey<ComputedRef<BoTabsValue | undefined>> =
	Symbol('tabsActiveValue');
export const tabsSelectKey: InjectionKey<(value: BoTabsValue) => void> = Symbol('tabsSelect');
export const tabsItemsKey: InjectionKey<Ref<TabsItem[]>> = Symbol('tabsItems');
export const tabsRegisterKey: InjectionKey<(item: TabsItem) => void> = Symbol('tabsRegister');
export const tabsUnregisterKey: InjectionKey<(value: BoTabsValue) => void> =
	Symbol('tabsUnregister');
export const tabsOrientationKey: InjectionKey<ComputedRef<BoTabsOrientation>> =
	Symbol('tabsOrientation');
export const tabsActivationModeKey: InjectionKey<ComputedRef<BoTabsActivationMode>> =
	Symbol('tabsActivationMode');
export const tabsDisabledKey: InjectionKey<ComputedRef<boolean | undefined>> =
	Symbol('tabsDisabled');
