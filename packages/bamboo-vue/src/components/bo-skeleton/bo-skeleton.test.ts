import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoSkeleton from '#/components/bo-skeleton/bo-skeleton.vue';

describe('BoSkeleton', () => {
	it('announces loading state', () => {
		const w = mount(BoSkeleton, { props: { ariaLabel: 'Loading profile' } });
		expect(w.attributes('aria-label')).toBe('Loading profile');
		expect(w.attributes('aria-busy')).toBe('true');
		expect(w.attributes('role')).toBe('status');
	});

	it('is hidden from assistive technology without a label', () => {
		const w = mount(BoSkeleton);
		expect(w.attributes('aria-hidden')).toBe('true');
		expect(w.attributes('role')).toBeUndefined();
	});
});
