---
title: Toggle Group
description: Coordinate related pressed-state controls.
category: form
tags: [toggle-group, toggle, selection]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoToggleGroup, BoToggleGroupItem } from '@mrksbnc/bamboo-vue';

const format = ref('list');
const filters = ref<string[]>(['open']);

const singleExample = `<div class="grid w-48 justify-items-start gap-2">
  <bo-toggle-group v-model="format" variant="outline" aria-label="View format">
    <bo-toggle-group-item value="list">List</bo-toggle-group-item>
    <bo-toggle-group-item value="grid">Grid</bo-toggle-group-item>
  </bo-toggle-group>
  <span class="min-h-5 text-sm text-bo-muted-foreground">{{ format || 'No format selected' }}</span>
</div>`;

const multipleExample = `<div class="grid w-48 justify-items-start gap-2">
  <bo-toggle-group v-model="filters" multiple aria-label="Filters">
    <bo-toggle-group-item value="open">Open</bo-toggle-group-item>
    <bo-toggle-group-item value="assigned">Assigned</bo-toggle-group-item>
  </bo-toggle-group>
  <span class="min-h-5 text-sm text-bo-muted-foreground">{{ filters.join(', ') }}</span>
</div>`;

const iconExample = `<bo-toggle-group size="sm" variant="outline" default-value="center" aria-label="Text alignment">
  <bo-toggle-group-item value="left" aria-label="Align left">
    <bo-icon icon="align_left" aria-hidden="true" />
  </bo-toggle-group-item>
  <bo-toggle-group-item value="center" aria-label="Align center">
    <bo-icon icon="align_center" aria-hidden="true" />
  </bo-toggle-group-item>
  <bo-toggle-group-item value="right" aria-label="Align right">
    <bo-icon icon="align_right" aria-hidden="true" />
  </bo-toggle-group-item>
</bo-toggle-group>`;

const verticalExample = `<bo-toggle-group orientation="vertical" variant="outline" default-value="light" aria-label="Theme">
  <bo-toggle-group-item value="light">Light</bo-toggle-group-item>
  <bo-toggle-group-item value="dark">Dark</bo-toggle-group-item>
  <bo-toggle-group-item value="system">System preference</bo-toggle-group-item>
</bo-toggle-group>`;
</script>

# Toggle Group

Use `bo-toggle-group` when related toggles share one selection. Use a `bo-toggle-group-item` for each option. The items are joined: they share borders, and only the outer corners are rounded.

## Usage

Use `v-model` to bind the selected value. If you pass `modelValue`, with `v-model` or a one-way `:model-value` binding, the parent owns the selection. Otherwise, use `defaultValue` to set the initial selection.

<ExampleFrame :code="singleExample">
  <div class="grid w-48 justify-items-start gap-2">
    <bo-toggle-group v-model="format" variant="outline" aria-label="View format">
      <bo-toggle-group-item value="list">List</bo-toggle-group-item>
      <bo-toggle-group-item value="grid">Grid</bo-toggle-group-item>
    </bo-toggle-group>
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ format || 'No format selected' }}</span>
  </div>
</ExampleFrame>

## Multiple selection

If you set `multiple`, `v-model` holds a `string[]`.

<ExampleFrame :code="multipleExample">
  <div class="grid w-48 justify-items-start gap-2">
    <bo-toggle-group v-model="filters" multiple aria-label="Filters">
      <bo-toggle-group-item value="open">Open</bo-toggle-group-item>
      <bo-toggle-group-item value="assigned">Assigned</bo-toggle-group-item>
    </bo-toggle-group>
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ filters.join(', ') }}</span>
  </div>
</ExampleFrame>

## Icon items

An item can hold only an icon. Give each one an accessible name with `ariaLabel`.

<ExampleFrame :code="iconExample">
  <bo-toggle-group size="sm" variant="outline" default-value="center" aria-label="Text alignment">
    <bo-toggle-group-item value="left" aria-label="Align left">
      <bo-icon icon="align_left" aria-hidden="true" />
    </bo-toggle-group-item>
    <bo-toggle-group-item value="center" aria-label="Align center">
      <bo-icon icon="align_center" aria-hidden="true" />
    </bo-toggle-group-item>
    <bo-toggle-group-item value="right" aria-label="Align right">
      <bo-icon icon="align_right" aria-hidden="true" />
    </bo-toggle-group-item>
  </bo-toggle-group>
</ExampleFrame>

## Vertical orientation

In a vertical group, every item has the width of the widest item, and the content is aligned to the start. The arrow keys follow the orientation.

<ExampleFrame :code="verticalExample">
  <bo-toggle-group orientation="vertical" variant="outline" default-value="light" aria-label="Theme">
    <bo-toggle-group-item value="light">Light</bo-toggle-group-item>
    <bo-toggle-group-item value="dark">Dark</bo-toggle-group-item>
    <bo-toggle-group-item value="system">System preference</bo-toggle-group-item>
  </bo-toggle-group>
</ExampleFrame>

## API reference

### `BoToggleGroup` props

| Prop                | Type                         | Default       | Description                                                         |
| ------------------- | ---------------------------- | ------------- | ------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`                     | Autogenerated | The id and test id of the group.                                    |
| `modelValue`        | `string \| string[]`         | -             | The selected value or values. If you pass it, the parent owns them. |
| `defaultValue`      | `string \| string[]`         | -             | The initial selection when you don't pass `modelValue`.             |
| `multiple`          | `boolean`                    | `false`       | If `true`, several items can be selected.                           |
| `disabled`          | `boolean`                    | `false`       | If `true`, no item can be selected.                                 |
| `variant`           | `BoToggleVariant`            | `default`     | The surface of the items: `default` or `outline`.                   |
| `size`              | `BoToggleSize`               | `default`     | The size of the items: `sm`, `default`, or `lg`.                    |
| `orientation`       | `'horizontal' \| 'vertical'` | `horizontal`  | The direction of the items and of arrow key navigation.             |
| `role`              | `string`                     | `group`       | The ARIA role of the group.                                         |
| `ariaLabel`         | `string`                     | -             | The accessible name of the group.                                   |
| `ariaLabelledBy`    | `string`                     | -             | The id of the element that labels the group.                        |

### `BoToggleGroupItem` props

| Prop                | Type      | Default       | Description                                                  |
| ------------------- | --------- | ------------- | ------------------------------------------------------------ |
| `id` / `dataTestId` | `string`  | Autogenerated | The id and test id of the item.                              |
| `value`             | `string`  | Required      | The value that the item represents.                          |
| `disabled`          | `boolean` | `false`       | If `true`, the item can't be selected.                       |
| `ariaLabel`         | `string`  | -             | The accessible name. Set it on items that only hold an icon. |

### Events and slots

| Name                | Description                                        |
| ------------------- | -------------------------------------------------- |
| `update:modelValue` | Emitted when the selection changes.                |
| `default`           | The items of the group, or the content of an item. |
