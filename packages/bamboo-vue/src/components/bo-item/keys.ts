import type { InjectionKey } from 'vue';

/** `true` inside a `BoItemGroup`. */
export const itemGroupKey: InjectionKey<boolean> = Symbol('bo-item-group');
