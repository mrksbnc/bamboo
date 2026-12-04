import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { BoButton } from '#/components/bo-button/index.js';
import BoDialog from '#/components/bo-dialog/bo-dialog.vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoText } from '#/components/bo-text/index.js';

describe('BoDialog', () => {
	it('renders its accessible content when open', () => {
		const wrapper = mount(BoDialog, {
			props: { open: true, title: 'Settings', description: 'Update your preferences.' },
			global: { components: { BoButton, BoIcon, BoText } },
		});

		const dialog = document.body.querySelector('[role="dialog"]');
		expect(dialog?.textContent).toContain('Settings');
		expect(dialog?.textContent).toContain('Update your preferences.');
		wrapper.unmount();
	});

	it('closes from Escape when enabled', async () => {
		const wrapper = mount(BoDialog, {
			props: { open: true },
			global: { components: { BoButton, BoIcon, BoText } },
		});

		document.body
			.querySelector('[role="dialog"]')
			?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		await nextTick();

		expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
		wrapper.unmount();
	});

	it.each(['info', 'warning', 'destructive'] as const)('applies the %s variant', (variant) => {
		const wrapper = mount(BoDialog, {
			props: { open: true, title: 'Dialog variant', variant },
			global: { components: { BoButton, BoIcon, BoText } },
		});

		expect(
			document.body
				.querySelector('[role="dialog"]')
				?.classList.contains(`bo-dialog-panel--variant-${variant}`),
		).toBe(true);
		wrapper.unmount();
	});

	it('renders a semantic icon for non-default variants', () => {
		const wrapper = mount(BoDialog, {
			props: { open: true, title: 'Warning', variant: 'warning' },
			global: { components: { BoButton, BoIcon, BoText } },
		});

		expect(document.body.querySelector('.bo-dialog-icon')).toBeTruthy();
		expect(document.body.querySelector('.bamboo-alert-triangle')).toBeTruthy();
		wrapper.unmount();
	});

	it('renders the description in the header and the close button last', () => {
		const wrapper = mount(BoDialog, {
			props: { open: true, title: 'Edit', description: 'Details' },
			slots: { default: 'Body' },
			global: { components: { BoButton, BoIcon, BoText } },
		});

		const header = document.body.querySelector('[data-slot="dialog-header"]');
		expect(header?.querySelector('h2')?.textContent?.trim()).toBe('Edit');
		expect(header?.querySelector('[data-slot="dialog-description"]')?.textContent?.trim()).toBe(
			'Details',
		);
		const panel = document.body.querySelector('[data-slot="dialog-content"]');
		expect(panel?.lastElementChild?.getAttribute('data-slot')).toBe('dialog-close');
		expect(panel?.lastElementChild?.getAttribute('type')).toBe('button');
		wrapper.unmount();
	});

	it('locks the page scroll when it mounts open and releases it when it closes', async () => {
		const wrapper = mount(BoDialog, {
			props: { open: true, title: 'Locked' },
			global: { components: { BoButton, BoIcon, BoText } },
		});
		expect(document.body.style.overflow).toBe('hidden');

		await wrapper.setProps({ open: false });
		expect(document.body.style.overflow).toBe('');
		wrapper.unmount();
	});

	it('keeps Escape open when closeOnEscape is false', async () => {
		const wrapper = mount(BoDialog, {
			props: { open: true, closeOnEscape: false },
			global: { components: { BoButton, BoIcon, BoText } },
		});

		document.body
			.querySelector('[role="dialog"]')
			?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		await nextTick();

		expect(wrapper.emitted('update:open')).toBeUndefined();
		wrapper.unmount();
	});
});
