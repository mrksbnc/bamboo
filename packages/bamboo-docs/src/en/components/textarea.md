---
title: Textarea
description: Collect multi-line text with form states.
category: form
tags: [textarea, form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTextarea } from '@mrksbnc/bamboo-vue';

const message = ref('');
const notes = ref('');
const bio = ref('I build design systems for product teams.');
const summary = ref('Too short');
const basicExample = `<div class="w-full max-w-md">
  <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
</div>`;
const stateExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Description" description="Keep it short." />
  <bo-textarea label="Comment" error="Comment is required." required />
</div>`;
const sizingExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Two rows" :rows="2" resizable />
  <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
</div>`;

const variantsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Default" placeholder="A transparent surface." />
  <bo-textarea variant="filled" label="Filled" placeholder="A muted surface." />
</div>`;
const validationExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea v-model="bio" label="Bio" state="valid" hint="Looks good." />
  <bo-textarea v-model="summary" label="Summary" state="invalid" error="Write at least 20 characters." />
</div>`;
const iconsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Note" prefix-icon="edit_2" placeholder="Add a note." />
  <bo-textarea label="Reply" suffix-icon="send" placeholder="Write a reply." />
</div>`;
const disabledExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Disabled" model-value="You can't change or copy this text." disabled />
  <bo-textarea label="Read-only" model-value="You can select and copy this text." read-only />
</div>`;
</script>

# Textarea

Use `bo-textarea` for multi-line values. It is at least 64px tall, with 12px horizontal and 8px vertical padding, an 8px radius, and a 2px focus outline.

## Usage

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-md">
    <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
  </div>
</ExampleFrame>

## Variants

The `default` variant has a transparent background in the light theme and a light tint of the input color in the dark theme. The `filled` variant has the muted background in both themes. Both variants have a border and a small shadow.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Default" placeholder="A transparent surface." />
    <bo-textarea variant="filled" label="Filled" placeholder="A muted surface." />
  </div>
</ExampleFrame>

## Messages and validation

The `description`, `error`, and `hint` text appears below the textarea. If you set `error`, the textarea renders the invalid border and sets `aria-invalid="true"`, even when `state` isn't `invalid`.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Description" description="Keep it short." />
    <bo-textarea label="Comment" error="Comment is required." required />
  </div>
</ExampleFrame>

## Validation states

Set `state` to `valid` to show a success border, for example after a server check. Set it to `invalid`, or set `error`, to show the destructive border. The focus outline takes the color of the state.

<ExampleFrame :code="validationExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea v-model="bio" label="Bio" state="valid" hint="Looks good." />
    <bo-textarea v-model="summary" label="Summary" state="invalid" error="Write at least 20 characters." />
  </div>
</ExampleFrame>

## Sizing

If you set `rows`, the textarea is exactly that many lines tall; otherwise it's at least 64px tall. If you set `auto-resize`, it grows with its content instead. Use `resizable` to let the user drag the height, and `height`, `max-height`, or `expand` for fixed layouts.

<ExampleFrame :code="sizingExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Two rows" :rows="2" resizable />
    <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
  </div>
</ExampleFrame>

## Icons

Set `prefixIcon` or `suffixIcon` to show a 16px icon in the top start or top end corner. The textarea adds padding on that side, so the text never runs under the icon. The icons are decorative: describe the purpose of the textarea in its label.

<ExampleFrame :code="iconsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Note" prefix-icon="edit_2" placeholder="Add a note." />
    <bo-textarea label="Reply" suffix-icon="send" placeholder="Write a reply." />
  </div>
</ExampleFrame>

## Disabled and read-only

A read-only textarea looks like an enabled one: people can focus it, select the text, and copy it, but they can't change it. A disabled textarea is dimmed to 50% opacity, can't receive focus, and isn't submitted with its form.

<ExampleFrame :code="disabledExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Disabled" model-value="You can't change or copy this text." disabled />
    <bo-textarea label="Read-only" model-value="You can select and copy this text." read-only />
  </div>
</ExampleFrame>

## API

### Props

| Prop                                     | Type                          | Default       | Description                                                                                |
| ---------------------------------------- | ----------------------------- | ------------- | ------------------------------------------------------------------------------------------ |
| `id` / `dataTestId`                      | `string`                      | Autogenerated | The id and test id of the native textarea.                                                 |
| `modelValue`                             | `string`                      | `''`          | The text bound with `v-model`.                                                             |
| `label`                                  | `string`                      | -             | The visible label.                                                                         |
| `description` / `hint`                   | `string`                      | -             | The supporting text below the textarea.                                                    |
| `error`                                  | `string`                      | -             | The error message. If you set it, the textarea is invalid and the message replaces `hint`. |
| `state`                                  | `default \| valid \| invalid` | `'default'`   | The validation appearance.                                                                 |
| `variant`                                | `default \| filled`           | `'default'`   | The surface: transparent or a muted fill.                                                  |
| `placeholder` / `name`                   | `string`                      | -             | The native placeholder and form name.                                                      |
| `rows`                                   | `number`                      | -             | The number of visible lines. If you leave it unset, the textarea is at least 64px tall.    |
| `maxLength`                              | `number`                      | -             | The maximum number of characters.                                                          |
| `autoResize`                             | `boolean`                     | `false`       | If `true`, the textarea grows with its content.                                            |
| `resizable`                              | `boolean`                     | `false`       | If `true`, the user can drag the height.                                                   |
| `expand`                                 | `boolean`                     | `false`       | If `true`, the textarea grows to fill its container.                                       |
| `height` / `maxHeight`                   | `number \| string`            | -             | The CSS height and maximum height. Numbers are pixels.                                     |
| `required`                               | `boolean`                     | `false`       | If `true`, the textarea is required and the label shows a marker.                          |
| `disabled` / `readOnly`                  | `boolean`                     | `false`       | If `true`, the textarea is disabled or read-only.                                          |
| `autofocus`                              | `boolean`                     | `false`       | If `true`, the textarea receives focus on mount.                                           |
| `prefixIcon` / `suffixIcon`              | `Icon`                        | -             | The icons in the top corners.                                                              |
| `role` / `ariaLabel` / `ariaDescribedBy` | `string`                      | -             | The ARIA role, accessible name, and description.                                           |
| `ariaInvalid`                            | `boolean \| string`           | -             | The invalid state. If it's `true` or `'true'`, the textarea renders the invalid border.    |

### Events and methods

| Name                        | Kind           | Description                            |
| --------------------------- | -------------- | -------------------------------------- |
| `update:modelValue`         | event          | The text changed.                      |
| `focus` / `blur` / `change` | event          | The native textarea emitted the event. |
| `focus`                     | exposed method | Moves focus to the native textarea.    |
