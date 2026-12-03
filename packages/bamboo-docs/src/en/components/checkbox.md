---
title: Checkbox
description: A binary form control with checked, unchecked and indeterminate states.
category: form
tags: [checkbox, form, input, validation]
---

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { BoCheckbox } from '@mrksbnc/bamboo-vue';

const accepted = ref(false);
const items = reactive([
	{ label: 'Inbox', checked: true },
	{ label: 'Drafts', checked: false },
]);
const allChecked = computed(() => items.every((item) => item.checked));
const someChecked = computed(() => !allChecked.value && items.some((item) => item.checked));

function checkAll(value: boolean): void {
	items.forEach((item) => {
		item.checked = value;
	});
}

const basicExample = `<bo-checkbox v-model="accepted" label="Accept the terms" />`;

const indeterminateExample = `<bo-checkbox
  :model-value="allChecked"
  :indeterminate="someChecked"
  label="Select all"
  @update:model-value="checkAll"
/>
<bo-checkbox v-for="item in items" :key="item.label" v-model="item.checked" :label="item.label" />`;

const statesExample = `<bo-checkbox label="Accept the terms" required />
<bo-checkbox label="Subscribe" hint="We send at most one email a week." />
<bo-checkbox label="Accept the terms" required error="You must accept the terms." />
<bo-checkbox label="Disabled" disabled />`;

const sizesExample = `<bo-checkbox size="sm" :model-value="true" label="Small" />
<bo-checkbox :model-value="true" label="Default" />
<bo-checkbox size="lg" :model-value="true" label="Large" />`;
</script>

# Checkbox

`bo-checkbox` wraps a native checkbox input with a label, helper text, a required marker and an indeterminate state.

## Usage

Bind the checked state with `v-model`. The model is `false` by default.

<ExampleFrame :code="basicExample">
  <bo-checkbox v-model="accepted" label="Accept the terms" />
</ExampleFrame>

## Indeterminate state

If you set `indeterminate`, the checkbox shows a minus sign, and the native input reports the mixed state to assistive technology. The mixed state wins over the checked state, and it stays in sync when the model changes. A click clears it and emits `update:indeterminate`, so you can also bind it with `v-model:indeterminate`.

A common use is a checkbox that selects every item in a list:

<ExampleFrame :code="indeterminateExample">
  <div class="grid gap-3">
    <bo-checkbox
      :model-value="allChecked"
      :indeterminate="someChecked"
      label="Select all"
      @update:model-value="checkAll"
    />
    <bo-checkbox v-for="item in items" :key="item.label" v-model="item.checked" :label="item.label" />
  </div>
</ExampleFrame>

## Validation and states

If you set `required`, the native input is required and the label shows a red asterisk. If you set `error`, the box gets a destructive border, the input gets `aria-invalid="true"`, and the message replaces `hint`. If you set `disabled`, the box and the label are dimmed.

<ExampleFrame :code="statesExample">
  <div class="grid gap-4">
    <bo-checkbox label="Accept the terms" required />
    <bo-checkbox label="Subscribe" hint="We send at most one email a week." />
    <bo-checkbox label="Accept the terms" required error="You must accept the terms." />
    <bo-checkbox label="Disabled" disabled />
  </div>
</ExampleFrame>

## Sizes

The box is 1rem by default. Set `size` to `sm` for 0.875rem or `lg` for 1.25rem.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-checkbox size="sm" :model-value="true" label="Small" />
    <bo-checkbox :model-value="true" label="Default" />
    <bo-checkbox size="lg" :model-value="true" label="Large" />
  </div>
</ExampleFrame>

If `label` isn't enough, put your own label content in the default slot.

## Accessibility

- The control is a native checkbox inside a `label`, so clicking the label toggles it.
- If there's no visible label, set `aria-label`. Bamboo puts it on the input only.
- The hint or the error is linked to the input through `aria-describedby`, together with any ids you pass in `ariaDescribedBy`.
- The required marker is hidden from assistive technology, because the native `required` attribute already announces it.

## API reference

### Props

| Prop              | Type                        | Default     | Description                                                                          |
| ----------------- | --------------------------- | ----------- | ------------------------------------------------------------------------------------ |
| `id`              | `string`                    | Generated   | The id of the native input.                                                          |
| `dataTestId`      | `string`                    | Generated   | The test id of the native input.                                                     |
| `modelValue`      | `boolean`                   | `false`     | The checked state. Bind it with `v-model`.                                           |
| `indeterminate`   | `boolean`                   | `false`     | If `true`, the checkbox shows the mixed state. Bind it with `v-model:indeterminate`. |
| `label`           | `string`                    | -           | The visible label text.                                                              |
| `size`            | `'sm' \| 'default' \| 'lg'` | `'default'` | The size of the box.                                                                 |
| `required`        | `boolean`                   | `false`     | If `true`, the checkbox is required and the label shows a required marker.           |
| `hint`            | `string`                    | -           | The helper text below the checkbox. It's hidden while `error` is set.                |
| `error`           | `string`                    | -           | The error text below the checkbox. If it's set, the checkbox is marked as invalid.   |
| `disabled`        | `boolean`                   | `false`     | If `true`, the checkbox can't be focused or changed.                                 |
| `name`            | `string`                    | -           | The name that the checkbox submits with its form.                                    |
| `value`           | `string`                    | -           | The value that the checkbox submits with its form when it's checked.                 |
| `role`            | `string`                    | -           | The ARIA role of the native input.                                                   |
| `ariaLabel`       | `string`                    | -           | The accessible name of the checkbox. Use it when there's no visible label.           |
| `ariaDescribedBy` | `string`                    | -           | The ids of extra elements that describe the checkbox.                                |
| `ariaInvalid`     | `boolean \| string`         | -           | Marks the checkbox invalid without an error message.                                 |

### Events

| Event                  | Payload   | Description                                                             |
| ---------------------- | --------- | ----------------------------------------------------------------------- |
| `update:modelValue`    | `boolean` | The checkbox emits it when the checked state changes.                   |
| `update:indeterminate` | `boolean` | The checkbox emits it with `false` when a click clears the mixed state. |

### Slots

| Name      | Description                                        |
| --------- | -------------------------------------------------- |
| `default` | The custom content next to the box, below `label`. |
