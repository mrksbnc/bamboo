---
title: Field
description: Lay out a control with its label, description, and errors.
category: form
tags:
  - field
  - form
  - label
  - fieldset
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCheckbox, BoField, BoFieldGroup, BoFieldSeparator, BoFieldSet, BoInput, BoSwitch } from '@mrksbnc/bamboo-vue';

const name = ref('');
const digest = ref(true);
const terms = ref(false);
const street = ref('');
const errors = ['Use at least 8 characters.', 'Use at least one number.'];

const basicExample = `<bo-field
  v-slot="field"
  label="Display name"
  description="Other members see this name."
>
  <bo-input v-bind="field" v-model="name" full-width />
</bo-field>`;

const errorExample = `<bo-field
  v-slot="field"
  label="Password"
  :error="['Use at least 8 characters.', 'Use at least one number.']"
>
  <bo-input v-bind="field" type="password" full-width />
</bo-field>`;

const horizontalExample = `<bo-field-group>
  <bo-field
    v-slot="field"
    orientation="horizontal"
    label="Weekly digest"
    description="One email each Monday."
  >
    <bo-switch v-bind="field" v-model="digest" />
  </bo-field>
  <bo-field
    v-slot="field"
    orientation="horizontal"
    control-position="start"
    label="Accept the terms"
  >
    <bo-checkbox v-bind="field" v-model="terms" />
  </bo-field>
</bo-field-group>`;

const setExample = `<bo-field-set
  legend="Delivery address"
  description="Where the order goes."
>
  <bo-field-group>
    <bo-field v-slot="field" label="Street">
      <bo-input v-bind="field" v-model="street" full-width />
    </bo-field>
    <bo-field-separator label="Or pick up" />
    <bo-field v-slot="field" label="Store">
      <bo-input v-bind="field" full-width />
    </bo-field>
  </bo-field-group>
</bo-field-set>`;
</script>

# Field

Use `bo-field` to lay out a control with its label, description, and errors. Combine fields with `bo-field-group`, `bo-field-set`, and `bo-field-separator`.

[`bo-form-field`](./form) is the short form for a stack of vertical fields. Use `bo-field` for horizontal and responsive layouts, several errors, and groups with a legend.

## Basic usage

The default slot receives `id`, `ariaDescribedBy`, `ariaInvalid`, and `disabled`. Bind them to the control with `v-bind`, so that the label points at it and assistive technology announces its description and errors.

<ExampleFrame :code="basicExample">
  <bo-field v-slot="field" class="max-w-sm" label="Display name" description="Other members see this name.">
    <bo-input v-bind="field" v-model="name" full-width />
  </bo-field>
</ExampleFrame>

## Errors

Set `error` to a message or to a list of messages. Several messages render as a list. Empty messages and duplicates are ignored.

<ExampleFrame :code="errorExample">
  <bo-field v-slot="field" class="max-w-sm" label="Password" :error="errors">
    <bo-input v-bind="field" type="password" full-width />
  </bo-field>
</ExampleFrame>

## Orientation

Set `orientation="horizontal"` to put the control next to its label, and `control-position="start"` to put it in front. With `orientation="responsive"`, the control moves next to the label when the enclosing `bo-field-group` is at least 28rem wide.

<ExampleFrame :code="horizontalExample">
  <bo-field-group class="max-w-sm">
    <bo-field v-slot="field" orientation="horizontal" label="Weekly digest" description="One email each Monday.">
      <bo-switch v-bind="field" v-model="digest" />
    </bo-field>
    <bo-field v-slot="field" orientation="horizontal" control-position="start" label="Accept the terms">
      <bo-checkbox v-bind="field" v-model="terms" />
    </bo-field>
  </bo-field-group>
</ExampleFrame>

## Field set

Use `bo-field-set` for controls that belong together, such as an address or a list of checkboxes. Its legend names the group. For a small group, set `legend-variant="label"`.

<ExampleFrame :code="setExample">
  <bo-field-set class="max-w-sm" legend="Delivery address" description="Where the order goes.">
    <bo-field-group>
      <bo-field v-slot="field" label="Street">
        <bo-input v-bind="field" v-model="street" full-width />
      </bo-field>
      <bo-field-separator label="Or pick up" />
      <bo-field v-slot="field" label="Store">
        <bo-input v-bind="field" full-width />
      </bo-field>
    </bo-field-group>
  </bo-field-set>
</ExampleFrame>

## Accessibility

- The label points at the control with `for`, and the control gets the id `<id>-control`.
- The description and the errors are in the document before the control, and describe it through `aria-describedby`.
- Errors have the role `alert`, so assistive technology announces an error that appears.
- `bo-field-set` renders a `fieldset` with a `legend`. Set `disabled` on it to disable every control inside.
- `disabled` on `bo-field` dims the label and reaches the control through the slot props. It doesn't disable a control that doesn't bind them.

## API reference

### `bo-field` props

| Prop              | Type                                         | Default       | Description                                    |
| ----------------- | -------------------------------------------- | ------------- | ---------------------------------------------- |
| `id`              | `string`                                     | Autogenerated | Field id. The control id is `<id>-control`.    |
| `dataTestId`      | `string`                                     | Autogenerated | Test id attribute.                             |
| `label`           | `string`                                     | -             | Visible label.                                 |
| `description`     | `string`                                     | -             | Supporting text.                               |
| `error`           | `string \| string[]`                         | -             | Error message or messages.                     |
| `required`        | `boolean`                                    | `false`       | Shows a required marker.                       |
| `disabled`        | `boolean`                                    | `false`       | Dims the label and disables the bound control. |
| `orientation`     | `'vertical' \| 'horizontal' \| 'responsive'` | `vertical`    | Where the control is.                          |
| `controlPosition` | `'start' \| 'end'`                           | `end`         | Side of a control next to its label.           |

### `bo-field` slots

| Slot      | Props                                              | Description  |
| --------- | -------------------------------------------------- | ------------ |
| `default` | `id`, `ariaDescribedBy`, `ariaInvalid`, `disabled` | The control. |

### `bo-field-group` props

`id` and `dataTestId`. The default slot holds the fields.

### `bo-field-set` props

| Prop            | Type                           | Default       | Description                            |
| --------------- | ------------------------------ | ------------- | -------------------------------------- |
| `id`            | `string`                       | Autogenerated | Element id.                            |
| `dataTestId`    | `string`                       | Autogenerated | Test id attribute.                     |
| `legend`        | `string`                       | -             | Accessible name of the group.          |
| `legendVariant` | `'legend' \| 'label'`          | `legend`      | Size of the legend.                    |
| `description`   | `string`                       | -             | Text below the legend.                 |
| `disabled`      | `boolean`                      | `false`       | Disables every control in the set.     |
| `ariaLabel`     | `HTMLAttributes['aria-label']` | -             | Accessible name, if there's no legend. |

### `bo-field-separator` props

| Prop         | Type     | Default       | Description                     |
| ------------ | -------- | ------------- | ------------------------------- |
| `id`         | `string` | Autogenerated | Element id.                     |
| `dataTestId` | `string` | Autogenerated | Test id attribute.              |
| `label`      | `string` | -             | Text in the middle of the line. |
