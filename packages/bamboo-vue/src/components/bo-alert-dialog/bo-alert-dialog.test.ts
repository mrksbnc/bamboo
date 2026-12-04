import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoAlertDialog from '#/components/bo-alert-dialog/bo-alert-dialog.vue';
import { BoButton } from '#/components/bo-button/index.js';
import { BoText } from '#/components/bo-text/index.js';

describe('BoAlertDialog', () => {
	it('renders confirmation actions', () => {
		const wrapper = mount(BoAlertDialog, {
			props: { open: true, title: 'Delete item', description: 'This cannot be undone.' },
			global: { components: { BoButton, BoText } },
		});

		expect(document.body.textContent).toContain('Delete item');
		expect(document.body.textContent).toContain('Continue');
		expect(document.body.textContent).toContain('Cancel');
		wrapper.unmount();
	});

	it('emits confirm and closes', async () => {
		const wrapper = mount(BoAlertDialog, {
			props: { open: true },
			global: { components: { BoButton, BoText } },
		});

		const confirmButton = Array.from(document.body.querySelectorAll('button')).find(
			(button) => button.textContent === 'Continue',
		);
		confirmButton?.click();

		expect(wrapper.emitted('confirm')).toHaveLength(1);
		expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
		wrapper.unmount();
	});

	it('hides the close button unless showClose is true', async () => {
		const wrapper = mount(BoAlertDialog, {
			props: { open: true, title: 'Delete item' },
			global: { components: { BoButton, BoText } },
		});
		expect(document.body.querySelector('[data-slot="alert-dialog-close"]')).toBeNull();

		await wrapper.setProps({ showClose: true });
		(document.body.querySelector('[data-slot="alert-dialog-close"]') as HTMLElement).click();
		expect(wrapper.emitted('cancel')).toHaveLength(1);
		wrapper.unmount();
	});

	it('applies the size of the panel', () => {
		const wrapper = mount(BoAlertDialog, { props: { open: true, title: 'Connect?', size: 'sm' } });
		const panel = document.body.querySelector('[data-slot="alert-dialog-content"]');

		expect(panel?.classList.contains('bo-alert-dialog--size-sm')).toBe(true);
		wrapper.unmount();
	});

	it('renders the media in the header', () => {
		const wrapper = mount(BoAlertDialog, {
			props: { open: true, title: 'Share?' },
			slots: { media: '<i class="media" />' },
			global: { stubs: { teleport: true } },
		});
		expect(wrapper.find('.bo-alert-dialog-header > .bo-alert-dialog-media .media').exists()).toBe(
			true,
		);
	});
});
