import { HTMLAttributes } from 'vue';
import {
	BoToggleGroupOrientation,
	BoToggleSize,
	BoToggleVariant,
} from '#/definitions/bo-toggle.js';
import { ComponentManifest } from '#/manifests/types.js';

export interface BoToggleGroupProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	modelValue?: string | string[];
	defaultValue?: string | string[];
	multiple?: boolean;
	disabled?: boolean;
	variant?: BoToggleVariant;
	size?: BoToggleSize;
	orientation?: BoToggleGroupOrientation;
	role?: HTMLAttributes['role'];
	ariaLabel?: HTMLAttributes['aria-label'];
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
}

type BoToggleGroupManifestDefaults = Pick<
	BoToggleGroupProps,
	'variant' | 'size' | 'orientation' | 'role'
>;

export interface BoToggleGroupStyleManifest {
	base: string;
	orientation: Record<BoToggleGroupOrientation, string>;
	item: string;
	variant: Record<BoToggleVariant, string>;
	size: Record<BoToggleSize, string>;
	selected: string;
}

export type ToggleGroupManifest = ComponentManifest<
	BoToggleGroupStyleManifest,
	BoToggleGroupManifestDefaults
>;

export interface BoToggleGroupItemProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	value: string;
	disabled?: boolean;
	ariaLabel?: HTMLAttributes['aria-label'];
}
