import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoCard from '#/components/bo-card/bo-card.vue';

describe('BoCard', () => {
	it('renders title, description and slots with semantics', () => {
		const w = mount(BoCard, {
			props: { title: 'Title', description: 'Description', role: 'article', ariaLabel: 'Card' },
			slots: { default: 'Body', footer: 'Footer' },
		});
		expect(w.attributes('role')).toBe('article');
		expect(w.attributes('aria-label')).toBe('Card');
		expect(w.text()).toContain('Title');
		expect(w.text()).toContain('Description');
		expect(w.text()).toContain('Body');
		expect(w.text()).toContain('Footer');
	});

	it('renders the action in the header, also without a title', () => {
		const wrapper = mount(BoCard, { slots: { action: '<button>Edit</button>' } });
		expect(wrapper.get('.bo-card__header > .bo-card__action').text()).toBe('Edit');
	});
});
