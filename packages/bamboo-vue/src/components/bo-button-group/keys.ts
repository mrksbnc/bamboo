import type {
	BoButtonGroupOrientation,
	BoButtonSize,
	BoButtonVariant,
} from '@workspace/bamboo-core';
import type { ComputedRef, InjectionKey } from 'vue';

/** The state that `BoButtonGroup` shares with its `BoButtonGroupItem` and `BoButton` children. */
export interface ButtonGroupContext {
	/** Returns `true` if the item with this value is selected. */
	selected: (value: string | number) => boolean;
	/** Selects or clears the item with this value. */
	select: (value: string | number) => void;
	/** `true` if the whole group is disabled. */
	disabled: ComputedRef<boolean>;
	/** The size set on the group, or `undefined` if the group doesn't set one. */
	size: ComputedRef<BoButtonSize | undefined>;
	/** The variant set on the group, or `undefined` if the group doesn't set one. */
	variant: ComputedRef<BoButtonVariant | undefined>;
	/** The orientation of the group. */
	orientation: ComputedRef<BoButtonGroupOrientation>;
}

/**
 * The injection key of the button group context. It's the only key that the button group
 * provides, and both `BoButtonGroupItem` and `BoButton` inject it.
 */
export const buttonGroupContextKey: InjectionKey<ButtonGroupContext> = Symbol('bo-button-group');
