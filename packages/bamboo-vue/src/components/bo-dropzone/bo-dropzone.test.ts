import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoDropzone from '#/components/bo-dropzone/bo-dropzone.vue';

describe('BoDropzone', () => {
	it('renders and accepts files through its input', async () => {
		const wrapper = mount(BoDropzone);
		const file = new File(['content'], 'document.txt', { type: 'text/plain' });
		const input = wrapper.find('input[type="file"]');
		Object.defineProperty(input.element, 'files', { value: [file] });
		await input.trigger('change');
		expect(wrapper.emitted('change')?.[0]).toEqual([[file]]);
		expect(wrapper.text()).toContain('document.txt');
	});

	it('tracks drag state, accepts drops, and removes files', async () => {
		const wrapper = mount(BoDropzone, { props: { label: 'Upload' } });
		const root = wrapper.find('[data-testid]');
		await root.trigger('dragenter');
		expect(root.classes()).toContain('bo-dropzone--dragging');
		await root.trigger('dragleave');
		expect(root.classes()).not.toContain('bo-dropzone--dragging');

		const file = new File(['content'], 'dropped.txt', { type: 'text/plain' });
		await root.trigger('drop', { dataTransfer: { files: [file] } });
		expect(wrapper.emitted('change')?.at(-1)).toEqual([[file]]);
		expect(wrapper.text()).toContain('dropped.txt');
		await wrapper.find('button').trigger('click');
		expect(wrapper.emitted('change')?.at(-1)).toEqual([[]]);
	});

	it('keeps invalid drops and emits a useful error', async () => {
		const wrapper = mount(BoDropzone, { props: { accept: 'image/*' } });
		const file = new File(['content'], 'document.txt', { type: 'text/plain' });
		await wrapper.find('[data-testid]').trigger('drop', { dataTransfer: { files: [file] } });
		expect(wrapper.emitted('error')?.[0]).toEqual(['One or more files are not an accepted type.']);
		expect(wrapper.text()).toContain('not an accepted type');
	});

	it('shows files preset through v-model', async () => {
		const report = new File(['report'], 'report.pdf', { type: 'application/pdf' });
		const logo = new File(['logo'], 'logo.png', { type: 'image/png' });
		const wrapper = mount(BoDropzone, { props: { multiple: true, modelValue: [report, logo] } });
		expect(wrapper.findAll('li').map((item) => item.text())).toEqual(['report.pdf', 'logo.png']);

		await wrapper.setProps({ modelValue: null });
		expect(wrapper.find('ul').exists()).toBe(false);
	});

	it('renders the hint and links it to the input', () => {
		const wrapper = mount(BoDropzone, {
			props: { id: 'uploads', hint: 'PNG or JPG, up to 5 MB', description: 'Images only' },
		});
		expect(wrapper.find('.bo-dropzone__hint').text()).toBe('PNG or JPG, up to 5 MB');
		expect(wrapper.find('input').attributes('aria-describedby')).toBe(
			'uploads-description uploads-help',
		);
	});

	it('replaces the hint with the error and marks the drop area invalid', () => {
		const wrapper = mount(BoDropzone, {
			props: { hint: 'Any file', error: 'A file is required.' },
		});
		expect(wrapper.find('.bo-dropzone__hint').exists()).toBe(false);
		expect(wrapper.find('.bo-dropzone__error').text()).toBe('A file is required.');
		expect(wrapper.find('[data-testid]').classes()).toContain('bo-dropzone--invalid');
		expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');
	});

	it('shows the required marker next to the label', () => {
		const wrapper = mount(BoDropzone, { props: { label: 'Images', required: true } });
		expect(wrapper.find('.bo-dropzone__label').text()).toBe('Images*');
		expect(wrapper.find('.bo-dropzone__required').exists()).toBe(true);
	});
});
