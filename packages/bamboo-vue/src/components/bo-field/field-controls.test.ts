import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h, type Component } from 'vue';
import { BoCheckbox } from '#/components/bo-checkbox/index.js';
import { BoField } from '#/components/bo-field/index.js';
import { BoInput } from '#/components/bo-input/index.js';
import { BoNativeSelect } from '#/components/bo-native-select/index.js';
import { BoNumberField } from '#/components/bo-number-field/index.js';
import { BoRadioGroup } from '#/components/bo-radio-group/index.js';
import { BoSelect } from '#/components/bo-select/index.js';
import { BoSwitch } from '#/components/bo-switch/index.js';
import { BoTextarea } from '#/components/bo-textarea/index.js';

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
