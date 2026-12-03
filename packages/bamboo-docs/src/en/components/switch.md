---
title: Switch
description: Turn one setting on or off.
category: form
tags: [switch, form, input]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoSwitch } from '@mrksbnc/bamboo-vue';

const enabled = ref(true);
const locked = true;

const example = `<bo-switch
  v-model="enabled"
  label="Email notifications"
  description="Receive project updates by email."
/>`;

const controlledExample = `<bo-switch :model-value="locked" label="Required by your organisation" />
<bo-switch :default-value="true" label="Starts on, then manages itself" />`;

const sizesExample = `<bo-switch v-model="enabled" size="sm" label="Small" />
<bo-switch v-model="enabled" label="Default" />`;

const statesExample = `<bo-switch v-model="enabled" label="Vertical" orientation="vertical" />
<bo-switch label="Unavailable" disabled />
<bo-switch v-model="enabled" custom-color="#16a34a" label="Custom colour" />`;
</script>

# Switch

Use `bo-switch` for a setting that takes effect right away, with an optional label and description.

## Usage

Bind the state with `v-model`. Clicking the label toggles the switch.

<ExampleFrame :code="example">
  <bo-switch
    v-model="enabled"
    label="Email notifications"
    description="Receive project updates by email."
  />
</ExampleFrame>

## Controlled and uncontrolled

If you pass `modelValue`, through `v-model` or one way with `:model-value`, the parent controls the switch: a click emits `update:modelValue`, and the switch shows the new state only when the parent passes it back. If you don't pass `modelValue`, the switch keeps its own state and starts from `defaultValue`.

<ExampleFrame :code="controlledExample">
  <div class="grid gap-3">
    <bo-switch :model-value="locked" label="Required by your organisation" />
    <bo-switch :default-value="true" label="Starts on, then manages itself" />
  </div>
</ExampleFrame>

## Sizes

Set `size="sm"` for dense layouts, such as a settings list inside a popover.

<ExampleFrame :code="sizesExample">
  <div class="grid gap-3">
    <bo-switch v-model="enabled" size="sm" label="Small" />
    <bo-switch v-model="enabled" label="Default" />
  </div>
</ExampleFrame>

## Orientation and states

Set `orientation="vertical"` to put the label below the control. If you set `disabled`, the control and its label are dimmed. Set `custom-color` to a colour to replace the checked track colour, or to an object to set colours per part and state.

<ExampleFrame :code="statesExample">
  <div class="grid gap-4">
    <bo-switch v-model="enabled" label="Vertical" orientation="vertical" />
    <bo-switch label="Unavailable" disabled />
    <bo-switch v-model="enabled" custom-color="#16a34a" label="Custom colour" />
  </div>
</ExampleFrame>

## Accessibility

- The control is a button with the `switch` role and `aria-checked`. Space and Enter toggle it.
- `label` is a native `label` element for the button, and `description` is linked through `aria-describedby`.
- If there's no visible label, set `aria-label`.

## API reference

### Props

| Prop               | Type                             | Default        | Description                                                              |
| ------------------ | -------------------------------- | -------------- | ------------------------------------------------------------------------ |
| `id`               | `string`                         | Generated      | The id of the switch button.                                             |
| `dataTestId`       | `string`                         | Generated      | The test id of the root element.                                         |
| `modelValue`       | `boolean`                        | -              | The checked state. If you pass it, the parent controls the switch.       |
| `defaultValue`     | `boolean`                        | `false`        | The initial state when you don't pass `modelValue`.                      |
| `orientation`      | `'horizontal' \| 'vertical'`     | `'horizontal'` | The direction of the control and its label.                              |
| `size`             | `'sm' \| 'default'`              | `'default'`    | The size of the track and the thumb.                                     |
| `label`            | `string`                         | -              | The visible label. Clicking it toggles the switch.                       |
| `description`      | `string`                         | -              | The supporting text below the label.                                     |
| `disabled`         | `boolean`                        | `false`        | If `true`, the switch can't be focused or toggled.                       |
| `required`         | `boolean`                        | `false`        | If `true`, the switch is marked as required.                             |
| `name`             | `string`                         | -              | The name attribute of the switch button.                                 |
| `value`            | `string`                         | -              | The value attribute of the switch button.                                |
| `customColor`      | `string \| BoSwitchCustomColors` | -              | The custom colour of the checked track, or colours per part and state.   |
| `customThumbColor` | `string`                         | -              | The thumb colour in both states.                                         |
| `role`             | `string`                         | `'switch'`     | The ARIA role of the button.                                             |
| `ariaLabel`        | `string`                         | -              | The accessible name of the switch. Use it when there's no visible label. |
| `ariaLabelledBy`   | `string`                         | -              | The ids of the elements that label the switch.                           |
| `ariaDescribedBy`  | `string`                         | -              | The ids of extra elements that describe the switch.                      |
| `ariaInvalid`      | `boolean \| string`              | -              | Marks the switch invalid without an error message.                       |

`BoSwitchCustomColors` has the optional fields `background`, `checkedBackground`, `border`, `thumb`, `checkedThumb` and `text`.

### Events

| Event               | Payload   | Description                             |
| ------------------- | --------- | --------------------------------------- |
| `update:modelValue` | `boolean` | The switch emits it when you toggle it. |

### Slots

| Name      | Description                                        |
| --------- | -------------------------------------------------- |
| `default` | The extra content below the label and description. |
