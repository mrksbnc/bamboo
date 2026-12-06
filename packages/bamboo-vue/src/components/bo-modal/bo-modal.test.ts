import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { defineComponent, h, nextTick } from 'vue';
import BoModalViewport from '#/components/bo-modal/bo-modal-viewport.vue';
import BoModal from '#/components/bo-modal/bo-modal.vue';
import { useModal } from '#/composables/use-modal.js';

function panel(): HTMLElement | null {
	return document.body.querySelector('[data-slot="modal-content"]');
}

describe('BoModal', () => {
	afterEach(() => {
		useModal().clear();
		document.body.innerHTML = '';
	});

	it('renders a modal panel and emits close for the close button and Escape', async () => {
		const wrapper = mount(BoModal, {
			props: { open: true, title: 'Confirm', closeOnEscape: true },
			slots: { default: 'Body' },
		});
		expect(panel()?.getAttribute('role')).toBe('dialog');
		expect(panel()?.getAttribute('aria-modal')).toBe('true');
		expect(document.body.textContent).toContain('Body');
		(document.body.querySelector('[data-slot="modal-close"]') as HTMLElement).click();
		panel()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		expect(wrapper.emitted('close')).toHaveLength(2);
		wrapper.unmount();
	});

	it('emits update:open so that v-model:open works', () => {
		const wrapper = mount(BoModal, { props: { open: true, title: 'Confirm' } });
		(document.body.querySelector('[data-slot="modal-close"]') as HTMLElement).click();
		expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
		wrapper.unmount();
	});

	it('labels the panel with its title and adds a description only on request', async () => {
		const wrapper = mount(BoModal, { props: { open: true, id: 'settings', title: 'Settings' } });
		expect(panel()?.getAttribute('aria-labelledby')).toBe('settings-title');
		expect(document.getElementById('settings-title')?.textContent?.trim()).toBe('Settings');
		expect(panel()?.hasAttribute('aria-describedby')).toBe(false);
		await wrapper.setProps({ ariaDescribedBy: 'settings-hint' });
		expect(panel()?.getAttribute('aria-describedby')).toBe('settings-hint');
		wrapper.unmount();
	});

	it('closes from the backdrop unless closeOnBackdrop is false', async () => {
		const wrapper = mount(BoModal, { props: { open: true, title: 'Settings' } });
		const wrapperElement = () =>
			document.body.querySelector('[data-slot="modal-wrapper"]') as HTMLElement;
		wrapperElement().click();
		expect(wrapper.emitted('close')).toHaveLength(1);
		await wrapper.setProps({ closeOnBackdrop: false });
		wrapperElement().click();
		expect(wrapper.emitted('close')).toHaveLength(1);
		wrapper.unmount();
	});

	it('applies the size class to the panel', () => {
		const wrapper = mount(BoModal, { props: { open: true, title: 'Wide', size: 'xl' } });
		expect(panel()?.classList.contains('bo-modal-panel--xl')).toBe(true);
		wrapper.unmount();
	});

	it('renders shared modals from the viewport and dismisses them on close', async () => {
		const viewport = mount(BoModalViewport, { attachTo: document.body });
		const state = useModal();
		state.show({ title: 'Shared modal', content: h('p', 'Content') });
		await nextTick();
		expect(panel()?.textContent).toContain('Shared modal');
		expect(panel()?.textContent).toContain('Content');
		(document.body.querySelector('[data-slot="modal-close"]') as HTMLElement).click();
		await nextTick();
		expect(state.modals.value).toHaveLength(0);
		viewport.unmount();
	});

	it('passes contentProps to the content and dismisses the modal when the content emits close', async () => {
		const Content = defineComponent({
			props: { name: { type: String, required: true } },
			emits: ['close'],
			setup(props, { emit }) {
				return () => h('button', { type: 'button', onClick: () => emit('close') }, props.name);
			},
		});
		const viewport = mount(BoModalViewport, { attachTo: document.body });
		const state = useModal();
		state.show({ title: 'Rename', content: Content, contentProps: { name: 'Bamboo' } });
		await nextTick();
		const button = panel()?.querySelector('[data-slot="modal-body"] button') as HTMLElement;
		expect(button.textContent).toBe('Bamboo');
		button.click();
		await nextTick();
		expect(state.modals.value).toHaveLength(0);
		viewport.unmount();
	});
});
