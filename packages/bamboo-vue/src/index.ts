/** Force vite to bundle the base css with the component styles */
import '#/lib.css';

export * from '#/components/index.js';
export * from '#/composables/index.js';
export { BambooVue } from '#/plugin.js';

/** Prop, variant and manifest types of every component. */
export type * from '@workspace/bamboo-core';
