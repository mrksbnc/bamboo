import { describe, expect, it } from 'vitest';
import { createModalState } from '#/composables/use-modal.js';

describe('createModalState', () => {
	it('opens modals on top of each other and returns their ids', () => {
		const state = createModalState();
		const first = state.show({ title: 'First' });
		const second = state.show({ title: 'Second', size: 'lg' });
		expect(first).not.toBe(second);
		expect(state.modals.value.map((modal) => modal.props.title)).toEqual(['First', 'Second']);
		expect(state.modals.value[1]?.props.size).toBe('lg');
	});

	it('keeps the content component and its props apart from the modal props', () => {
		const state = createModalState();
		const content = { render: () => null };
		state.show({ title: 'Edit', content, contentProps: { projectId: 7 } });
		const [modal] = state.modals.value;
		expect(modal?.content).toBe(content);
		expect(modal?.contentProps).toEqual({ projectId: 7 });
		expect(modal?.props).toEqual({ title: 'Edit' });
	});

	it('dismisses one modal by id and clears every modal', () => {
		const state = createModalState();
		const first = state.show({ title: 'First' });
		state.show({ title: 'Second' });
		state.show({ title: 'Third' });
		state.dismiss(first);
		expect(state.modals.value.map((modal) => modal.props.title)).toEqual(['Second', 'Third']);
		state.clear();
		expect(state.modals.value).toHaveLength(0);
	});
});
