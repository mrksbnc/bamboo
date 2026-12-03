import type { ComponentManifest } from '../manifests/types.js';

export interface BoKbdProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
}

export interface BoKbdGroupProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
}

export interface BoKbdStyleManifest {
	readonly base: 'bo-kbd';
	readonly group: 'bo-kbd-group';
}

export type KbdManifest = ComponentManifest<BoKbdStyleManifest, Record<string, never>, 'Kbd'>;
