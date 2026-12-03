---
title: Radio Group
description: Choose exactly one option from a short list.
category: form
tags: [radio-group, radio, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoRadioGroup, BoRadioGroupItem } from '@mrksbnc/bamboo-vue';

const plan = ref('standard');
const theme = ref('light');

const basicExample = `<bo-radio-group v-model="plan" aria-label="Plan">
  <bo-radio-group-item value="standard" label="Standard" description="For personal projects." />
  <bo-radio-group-item value="team" label="Team" description="For small teams." />
  <bo-radio-group-item value="enterprise" label="Enterprise" disabled />
</bo-radio-group>`;

const horizontalExample = `<bo-radio-group v-model="theme" orientation="horizontal" aria-label="Theme">
  <bo-radio-group-item value="light" label="Light" />
  <bo-radio-group-item value="dark" label="Dark" />
  <bo-radio-group-item value="system" label="System" />
</bo-radio-group>`;
</script>

# Radio group

`bo-radio-group` holds one selected value for its `bo-radio-group-item` children. Each item is a native radio input with a label and an optional description.

## Usage

Bind the selected value with `v-model` on the group, and give each item a `value`. If you set `description`, it's shown below the label and linked to the input.

<ExampleFrame :code="basicExample">
  <bo-radio-group v-model="plan" aria-label="Plan">
    <bo-radio-group-item value="standard" label="Standard" description="For personal projects." />
    <bo-radio-group-item value="team" label="Team" description="For small teams." />
    <bo-radio-group-item value="enterprise" label="Enterprise" disabled />
  </bo-radio-group>
</ExampleFrame>

## Orientation and states

Set `orientation="horizontal"` to put the items in a row. If you set `disabled` on the group, every item is disabled; you can also disable a single item.

<ExampleFrame :code="horizontalExample">
  <bo-radio-group v-model="theme" orientation="horizontal" aria-label="Theme">
    <bo-radio-group-item value="light" label="Light" />
    <bo-radio-group-item value="dark" label="Dark" />
    <bo-radio-group-item value="system" label="System" />
  </bo-radio-group>
</ExampleFrame>

## Accessibility

- The group has the `radiogroup` role. Name it with `aria-label` or `aria-labelledby`.
- The items share one `name`, so Tab moves into the group once and the arrow keys move the selection.
- If an item has no visible label, set `aria-label` on it.

## API reference

### BoRadioGroup props

| Prop              | Type                         | Default      | Description                                              |
| ----------------- | ---------------------------- | ------------ | -------------------------------------------------------- |
| `id`              | `string`                     | Generated    | The id of the group.                                     |
| `dataTestId`      | `string`                     | Generated    | The test id of the group.                                |
| `modelValue`      | `string \| number`           | -            | The selected value. Bind it with `v-model`.              |
| `orientation`     | `'horizontal' \| 'vertical'` | `'vertical'` | The direction of the items.                              |
| `disabled`        | `boolean`                    | `false`      | If `true`, every item is disabled.                       |
| `required`        | `boolean`                    | `false`      | If `true`, the group is marked as requiring a selection. |
| `name`            | `string`                     | The group id | The name that the radio inputs share.                    |
| `role`            | `string`                     | `radiogroup` | The ARIA role of the group.                              |
| `ariaLabel`       | `string`                     | -            | The accessible name of the group.                        |
| `ariaLabelledBy`  | `string`                     | -            | The ids of the elements that label the group.            |
| `ariaDescribedBy` | `string`                     | -            | The ids of the elements that describe the group.         |
| `ariaInvalid`     | `boolean \| string`          | -            | Marks the group invalid.                                 |

### BoRadioGroupItem props

| Prop              | Type               | Default   | Description                                                            |
| ----------------- | ------------------ | --------- | ---------------------------------------------------------------------- |
| `id`              | `string`           | Generated | The id of the radio input.                                             |
| `dataTestId`      | `string`           | Generated | The test id of the radio input.                                        |
| `value`           | `string \| number` | Required  | The value that the group takes when you select the item.               |
| `label`           | `string`           | -         | The visible label.                                                     |
| `description`     | `string`           | -         | The supporting text below the label. It describes the input.           |
| `disabled`        | `boolean`          | `false`   | If `true`, the item can't be selected.                                 |
| `role`            | `string`           | -         | The ARIA role of the radio input.                                      |
| `ariaLabel`       | `string`           | -         | The accessible name of the item. Use it when there's no visible label. |
| `ariaDescribedBy` | `string`           | -         | The ids of extra elements that describe the item.                      |

### Events

| Event               | Payload            | Description                                    |
| ------------------- | ------------------ | ---------------------------------------------- |
| `update:modelValue` | `string \| number` | The group emits it when the selection changes. |

### Slots

| Component          | Slot      | Description                                        |
| ------------------ | --------- | -------------------------------------------------- |
| `BoRadioGroup`     | `default` | The `bo-radio-group-item` components.              |
| `BoRadioGroupItem` | `default` | The extra content below the label and description. |
