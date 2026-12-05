---
title: Toggle
description: Represent one pressed or unpressed action.
category: form
tags:
  - toggle
  - pressed
  - keyboard
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoToggle } from '@mrksbnc/bamboo-vue';

const pressed = ref(false);
const keyboardPressed = ref(false);

const basicExample = `<div class="grid justify-items-start gap-2">
  <bo-toggle v-model="pressed">Notifications</bo-toggle>
  <span class="text-sm text-bo-muted-foreground">{{ pressed ? 'Pressed' : 'Not pressed' }}</span>
</div>`;

const variantsExample = `<div class="flex flex-wrap gap-2">
  <bo-toggle variant="default">Default</bo-toggle>
  <bo-toggle variant="outline">Outline</bo-toggle>
</div>`;

const sizesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-toggle size="sm" variant="outline" aria-label="Bold (small)">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
  <bo-toggle size="default" variant="outline" aria-label="Bold">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
  <bo-toggle size="lg" variant="outline" aria-label="Bold (large)">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
</div>`;

const statesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-toggle disabled>Disabled</bo-toggle>
  <bo-toggle default-value>Initially pressed</bo-toggle>
  <bo-toggle :model-value="true">Pressed by the parent</bo-toggle>
</div>`;

const labelExample = `<div class="flex flex-wrap gap-2">
  <bo-toggle label="Label prop" />
  <bo-toggle>Default slot content</bo-toggle>
</div>`;

const keyboardExample = `<div class="grid justify-items-start gap-2">
  <bo-toggle v-model="keyboardPressed">Keyboard toggle</bo-toggle>
  <span class="text-sm text-bo-muted-foreground">{{ keyboardPressed ? 'On' : 'Off' }}</span>
</div>`;
</script>

# Toggle

Use `bo-toggle` for one reversible action with an on and off state, such as a formatting option or a display mode. Use [Toggle Group](./toggle-group) when several toggles share one selection.

## Basic usage

Use `v-model` to bind the pressed state. The toggle emits `update:modelValue` when the user activates it.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-start gap-2">
    <bo-toggle v-model="pressed">Notifications</bo-toggle>
    <span class="text-sm text-bo-muted-foreground">{{ pressed ? 'Pressed' : 'Not pressed' }}</span>
  </div>
</ExampleFrame>

## Variants

The `default` variant has no border. The `outline` variant has a border and a small shadow. Both use the accent background when pressed.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-2">
    <bo-toggle variant="default">Default</bo-toggle>
    <bo-toggle variant="outline">Outline</bo-toggle>
  </div>
</ExampleFrame>

## Sizes

The sizes are `sm` (32px), `default` (36px), and `lg` (40px). A toggle that only holds an icon is square.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-toggle size="sm" variant="outline" aria-label="Bold (small)">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
    <bo-toggle size="default" variant="outline" aria-label="Bold">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
    <bo-toggle size="lg" variant="outline" aria-label="Bold (large)">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
  </div>
</ExampleFrame>

## States

Use `disabled` to prevent activation. Use `defaultValue` to start an uncontrolled toggle as pressed. If you pass `modelValue`, with `v-model` or a one-way `:model-value` binding, the parent owns the state and the toggle only emits `update:modelValue`.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-toggle disabled>Disabled</bo-toggle>
    <bo-toggle default-value>Initially pressed</bo-toggle>
    <bo-toggle :model-value="true">Pressed by the parent</bo-toggle>
  </div>
</ExampleFrame>

## Label and default slot

Use `label` for plain text. If you leave out the default slot, the toggle shows `label`.

<ExampleFrame :code="labelExample">
  <div class="flex flex-wrap gap-2">
    <bo-toggle label="Label prop" />
    <bo-toggle>Default slot content</bo-toggle>
  </div>
</ExampleFrame>

## Keyboard behavior

The toggle renders `aria-pressed="true"` or `aria-pressed="false"` and `data-state="on"` or `data-state="off"`. A click, <kbd>Enter</kbd>, and <kbd>Space</kbd> switch the state. A disabled toggle ignores all three.

<ExampleFrame :code="keyboardExample">
  <div class="grid justify-items-start gap-2">
    <bo-toggle v-model="keyboardPressed">Keyboard toggle</bo-toggle>
    <span class="text-sm text-bo-muted-foreground">{{ keyboardPressed ? 'On' : 'Off' }}</span>
  </div>
</ExampleFrame>

## Accessibility

The default role is `button`. If you don't set `ariaLabel`, the toggle uses `label` as its accessible name. If the toggle only holds an icon, set `ariaLabel` or `ariaLabelledBy`.

## Usage guidance

- Use a toggle only when the action has a lasting on and off state.
- Make the label name the setting, not the implementation.
- Use `v-model` when the state affects other parts of the interface.
- Don't use a toggle for mutually exclusive choices. Use a toggle group or a button group.

## API reference

### Props

| Prop             | Type                                | Default       | Description                                                   |
| ---------------- | ----------------------------------- | ------------- | ------------------------------------------------------------- |
| `id`             | `string`                            | Autogenerated | The id of the toggle.                                         |
| `dataTestId`     | `string`                            | Autogenerated | The test id of the toggle.                                    |
| `modelValue`     | `boolean`                           | -             | The pressed state. If you pass it, the parent owns the state. |
| `defaultValue`   | `boolean`                           | `false`       | The initial pressed state when you don't pass `modelValue`.   |
| `disabled`       | `boolean`                           | `false`       | If `true`, the toggle ignores clicks and keys.                |
| `variant`        | `BoToggleVariant`                   | `default`     | The surface: `default` or `outline`.                          |
| `size`           | `BoToggleSize`                      | `default`     | The size: `sm`, `default`, or `lg`.                           |
| `label`          | `string`                            | -             | The text shown when you leave out the default slot.           |
| `ariaLabel`      | `HTMLAttributes['aria-label']`      | -             | The accessible name. It overrides `label`.                    |
| `ariaLabelledBy` | `HTMLAttributes['aria-labelledby']` | -             | The id of the element that labels the toggle.                 |
| `role`           | `HTMLAttributes['role']`            | `button`      | The ARIA role.                                                |

### Events

| Event               | Payload   | Description                             |
| ------------------- | --------- | --------------------------------------- |
| `update:modelValue` | `boolean` | Emitted when the pressed state changes. |

You can also listen to native button events such as `click`, `focus`, `blur`, and `keydown`.

### Slots

| Name      | Description                                     |
| --------- | ----------------------------------------------- |
| `default` | The content of the toggle. It replaces `label`. |
