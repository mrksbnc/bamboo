import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h, type Component } from 'vue';
import { BoCheckbox } from '../bo-checkbox';
import { BoInput } from '../bo-input';
import { BoNativeSelect } from '../bo-native-select';
import { BoNumberField } from '../bo-number-field';
import { BoRadioGroup } from '../bo-radio-group';
import { BoSelect } from '../bo-select';
import { BoSwitch } from '../bo-switch';
import { BoTextarea } from '../bo-textarea';
import { BoField } from './index.js';

const controls: [string, Component][] = [
	['input', BoInput],
	['textarea', BoTextarea],
	['checkbox', BoCheckbox],
	['switch', BoSwitch],
	['select', BoSelect],
	['native select', BoNativeSelect],
	['number field', BoNumberField],
	['radio group', BoRadioGroup],
];

describe('BoField with a control', () => {
	it.each(controls)('marks the %s invalid and describes it', (_name, control) => {
		const wrapper = mount(BoField, {
			props: { id: 'field', label: 'Label', error: 'Not valid.' },
			slots: { default: (field: Record<string, unknown>) => h(control, { options: [], ...field }) },
		});
		const element = wrapper.get('#field-control');
		expect(element.attributes('aria-invalid')).toBe('true');
		expect(element.attributes('aria-describedby')).toContain('field-error');
	});

	it.each(controls)('leaves the %s valid without an error', (_name, control) => {
		const wrapper = mount(BoField, {
			props: { id: 'field', label: 'Label' },
			slots: { default: (field: Record<string, unknown>) => h(control, { options: [], ...field }) },
		});
		expect(wrapper.get('#field-control').attributes('aria-invalid')).toBeUndefined();
	});
});
