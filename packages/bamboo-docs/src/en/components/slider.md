---
title: Slider
description: Pick a number from a range by dragging a thumb along a track.
category: form
tags: [slider, range, input, accessibility]
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoSlider } from '@mrksbnc/bamboo-vue';

const volume = ref(50);
const reserved = ref(35);
const level = ref(60);

const example = `<label for="volume" class="text-sm font-medium">Volume {{ volume }}%</label>
<bo-slider id="volume" v-model="volume" :step="5" />`;

const disabledExample = `<bo-slider v-model="reserved" disabled aria-label="Reserved capacity" />`;

const verticalExample = `<div class="h-48">
  <bo-slider v-model="level" orientation="vertical" aria-label="Level" />
</div>`;
</script>

# Slider

`bo-slider` wraps a native range input. It draws a track with a filled range from the minimum up to the thumb.

## Usage

Bind the value with `v-model`, and set `min`, `max` and `step` to describe the range. The `id` goes on the native input, so a `label` with a matching `for` names the slider.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-lg gap-3">
    <label for="volume" class="text-sm font-medium">Volume {{ volume }}%</label>
    <bo-slider id="volume" v-model="volume" :step="5" />
  </div>
</ExampleFrame>

## Disabled

If you set `disabled`, the slider is dimmed and can't be focused or changed. It still shows its value.

<ExampleFrame :code="disabledExample">
  <div class="w-full max-w-lg">
    <bo-slider v-model="reserved" disabled aria-label="Reserved capacity" />
  </div>
</ExampleFrame>

## Vertical

If you set `orientation="vertical"`, the slider fills the height of its container, with a minimum of 11rem. The minimum is at the bottom.

<ExampleFrame :code="verticalExample">
  <div class="h-48">
    <bo-slider v-model="level" orientation="vertical" aria-label="Level" />
  </div>
</ExampleFrame>

## Accessibility

- The native input has the `slider` role. Arrow keys change the value by one step, and Home and End jump to the bounds.
- Name the slider with a visible `label`, `aria-labelledby` or `aria-label`.
- If the exact value matters, show it as text or pair the slider with a number field, so that people don't have to drag to reach it.

## API reference

### Props

| Prop              | Type                         | Default        | Description                                                              |
| ----------------- | ---------------------------- | -------------- | ------------------------------------------------------------------------ |
| `id`              | `string`                     | Generated      | The id of the native range input.                                        |
| `dataTestId`      | `string`                     | Generated      | The test id of the root element.                                         |
| `modelValue`      | `number`                     | `0`            | The current value. Bind it with `v-model`.                               |
| `min`             | `number`                     | `0`            | The lowest value.                                                        |
| `max`             | `number`                     | `100`          | The highest value.                                                       |
| `step`            | `number`                     | `1`            | The amount that the value changes by with each step.                     |
| `disabled`        | `boolean`                    | `false`        | If `true`, the slider can't be focused or changed.                       |
| `orientation`     | `'horizontal' \| 'vertical'` | `'horizontal'` | The direction of the track.                                              |
| `name`            | `string`                     | -              | The name that the slider submits with its form.                          |
| `ariaLabel`       | `string`                     | -              | The accessible name of the slider. Use it when there's no visible label. |
| `ariaLabelledBy`  | `string`                     | -              | The ids of the elements that label the slider.                           |
| `ariaDescribedBy` | `string`                     | -              | The ids of the elements that describe the slider.                        |
| `inputMode`       | `string`                     | -              | The `inputmode` attribute of the native input.                           |

### Events

| Event               | Payload  | Description                                      |
| ------------------- | -------- | ------------------------------------------------ |
| `update:modelValue` | `number` | The slider emits it each time the value changes. |
