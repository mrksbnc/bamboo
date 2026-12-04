import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoLoadingRing from '#/components/bo-loading-ring/bo-loading-ring.vue';
import { BoText } from '#/components/bo-text/index.js';

describe('BoLoadingRing', () => {
	it('renders intersecting SVG rings with loader text', () => {
		const wrapper = mount(BoLoadingRing, {
			props: { loaderText: 'Loading...' },
			global: { components: { BoText } },
		});

		expect(wrapper.find('svg').exists()).toBe(true);
		expect(wrapper.findAll('circle')).toHaveLength(2);
		expect(wrapper.text()).toContain('Loading...');
	});
});
