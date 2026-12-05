---
title: Select
description: Choose one value from a list of options.
category: form
tags: [select, combobox, listbox, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoSelect, BoSelectOption } from '@mrksbnc/bamboo-vue';

const fruits = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'blueberry', label: 'Blueberry' },
	{ value: 'grapes', label: 'Grapes', disabled: true },
];
const fruit = ref('banana');
const plan = ref('pro');
const open = ref(false);
const empty = ref();

const basicExample = `<bo-select v-model="fruit" :options="fruits" label="Fruit" />`;

const slotExample = `<bo-select v-model="plan" label="Plan" placeholder="Choose a plan">
  <bo-select-option value="free" label="Free" />
  <bo-select-option value="pro" label="Pro" description="Unlimited projects" />
  <bo-select-option value="team" label="Team" description="Shared workspaces" disabled />
</bo-select>`;

const openExample = `<bo-select v-model="fruit" v-model:open="open" class="w-45" :options="fruits" aria-label="Fruit" />
<bo-button kind="outline" @click="open = !open">Toggle list</bo-button>`;

const statesExample = `<bo-select v-model="empty" :options="fruits" label="Fruit" required error="Choose a fruit." />
<bo-select v-model="fruit" :options="fruits" label="Fruit" hint="You can change this later." />
<bo-select v-model="fruit" :options="fruits" label="Fruit" disabled />`;

const sizesExample = `<bo-select v-model="fruit" :options="fruits" size="sm" aria-label="Small" />
<bo-select v-model="fruit" :options="fruits" aria-label="Default" />
<bo-select v-model="fruit" :options="fruits" size="lg" aria-label="Large" />`;
</script>

# Select

`bo-select` shows a trigger that looks like an input. When you open it, it lists options, and you choose one value. Use it when there are more options than fit in a radio group.

## Usage

Pass the options as an array to `options` and bind the selected value with `v-model`. While nothing is selected, the trigger shows `placeholder`.

<ExampleFrame :code="basicExample">
  <bo-select v-model="fruit" :options="fruits" label="Fruit" />
</ExampleFrame>

## Options in the default slot

If you don't set `options`, the select renders the `bo-select-option` components in its default slot. The trigger shows the label of the selected option even while the list is closed.

<ExampleFrame :code="slotExample">
  <bo-select v-model="plan" label="Plan" placeholder="Choose a plan">
    <bo-select-option value="free" label="Free" />
    <bo-select-option value="pro" label="Pro" description="Unlimited projects" />
    <bo-select-option value="team" label="Team" description="Shared workspaces" disabled />
  </bo-select>
</ExampleFrame>

## Open state

Bind `v-model:open` to open or close the list from your own code, or to react when it opens. If you don't bind it, the select manages the open state itself.

<ExampleFrame :code="openExample">
  <div class="flex h-56 items-start gap-3">
    <bo-select v-model="fruit" v-model:open="open" class="w-45" :options="fruits" aria-label="Fruit" />
    <bo-button kind="outline" @click="open = !open">Toggle list</bo-button>
  </div>
</ExampleFrame>

## Validation and states

If you set `error`, the trigger gets a destructive border and `aria-invalid="true"`, and the message replaces `hint`. If you set `required`, the label shows a required marker. If you set `disabled`, the select can't be focused or opened.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-start gap-6">
    <bo-select v-model="empty" :options="fruits" label="Fruit" required error="Choose a fruit." />
    <bo-select v-model="fruit" :options="fruits" label="Fruit" hint="You can change this later." />
    <bo-select v-model="fruit" :options="fruits" label="Fruit" disabled />
  </div>
</ExampleFrame>

## Sizes

The trigger is 2.25rem tall by default, like an input. Set `size` to `sm` for 2rem or `lg` for 2.5rem. If you set `full-width`, the trigger fills its container.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-select v-model="fruit" :options="fruits" size="sm" aria-label="Small" />
    <bo-select v-model="fruit" :options="fruits" aria-label="Default" />
    <bo-select v-model="fruit" :options="fruits" size="lg" aria-label="Large" />
  </div>
</ExampleFrame>

## Accessibility

- The trigger is a button with the `combobox` role. It sets `aria-expanded`, `aria-controls` and, while the list is open, `aria-activedescendant` on the highlighted option.
- The list has the `listbox` role, and each option has the `option` role with `aria-selected`.
- Focus stays on the trigger. Press Enter, Space, Down Arrow or Up Arrow to open the list, Up Arrow and Down Arrow to move, Home and End to jump to the first or last option, Enter or Space to choose, and Escape or Tab to close.
- If there's no visible `label`, set `aria-label` or `aria-labelledby`.
- If you set `name`, a hidden input submits the selected value with its form.

## API reference

### BoSelect props

| Prop              | Type                        | Default              | Description                                                                     |
| ----------------- | --------------------------- | -------------------- | ------------------------------------------------------------------------------- |
| `id`              | `string`                    | Autogenerated        | The id of the trigger, so that a `label` can point at it.                       |
| `dataTestId`      | `string`                    | Autogenerated        | The test id of the root element.                                                |
| `modelValue`      | `string \| number`          | -                    | The selected value. Bind it with `v-model`.                                     |
| `open`            | `boolean`                   | `false`              | If `true`, the list is open. Bind it with `v-model:open`.                       |
| `options`         | `BoSelectOptionItem[]`      | -                    | The options. If you don't set it, the select renders its default slot.          |
| `placeholder`     | `string`                    | `'Select an option'` | The text that the trigger shows while nothing is selected.                      |
| `label`           | `string`                    | -                    | The visible label above the trigger.                                            |
| `description`     | `string`                    | -                    | The supporting text between the label and the trigger.                          |
| `hint`            | `string`                    | -                    | The helper text below the trigger. It's hidden while `error` is set.            |
| `error`           | `string`                    | -                    | The error text below the trigger. If it's set, the select is marked as invalid. |
| `required`        | `boolean`                   | `false`              | If `true`, the select is required and the label shows a required marker.        |
| `disabled`        | `boolean`                   | `false`              | If `true`, the select can't be focused or opened.                               |
| `name`            | `string`                    | -                    | The name of the hidden input that submits the selected value.                   |
| `size`            | `'sm' \| 'default' \| 'lg'` | `'default'`          | The height of the trigger.                                                      |
| `fullWidth`       | `boolean`                   | `false`              | If `true`, the trigger fills the width of its container.                        |
| `role`            | `string`                    | `'combobox'`         | The ARIA role of the trigger.                                                   |
| `ariaLabel`       | `string`                    | -                    | The accessible name of the select. Use it when there's no visible label.        |
| `ariaLabelledBy`  | `string`                    | -                    | The ids of the elements that label the select.                                  |
| `ariaDescribedBy` | `string`                    | -                    | The ids of extra elements that describe the select.                             |
| `ariaInvalid`     | `boolean \| string`         | -                    | Marks the select invalid without an error message.                              |

### BoSelectOption props

`BoSelectOptionItem`, the type of each entry in `options`, has the same fields.

| Prop          | Type               | Default       | Description                                                 |
| ------------- | ------------------ | ------------- | ----------------------------------------------------------- |
| `value`       | `string \| number` | Required      | The value that the model takes when you choose the option.  |
| `label`       | `string`           | Required      | The visible text. The trigger shows it while it's selected. |
| `description` | `string`           | -             | The supporting text below the label.                        |
| `disabled`    | `boolean`          | `false`       | If `true`, the option can't be highlighted or chosen.       |
| `id`          | `string`           | Autogenerated | The id of the option element.                               |
| `dataTestId`  | `string`           | Autogenerated | The test id of the option element.                          |

### Events

| Event               | Payload            | Description                                        |
| ------------------- | ------------------ | -------------------------------------------------- |
| `update:modelValue` | `string \| number` | The select emits it when you choose an option.     |
| `update:open`       | `boolean`          | The select emits it when the list opens or closes. |

### Slots

| Name      | Description                                                            |
| --------- | ---------------------------------------------------------------------- |
| `default` | The `bo-select-option` components. It's used when `options` isn't set. |
