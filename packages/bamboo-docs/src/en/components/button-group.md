---
title: Button Group
description: Group related buttons with shared styling and selection.
category: form
tags:
  - button-group
  - buttons
  - selection
  - toolbar
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoButtonGroup, BoButtonGroupItem, BoIcon } from '@mrksbnc/bamboo-vue';

const alignment = ref<string | number>('left');
const filters = ref<(string | number)[]>(['open']);
const view = ref<string | number>('list');
const status = ref<string | number>('published');

const basicExample = `<bo-button-group>
  <bo-button kind="outline" variant="secondary">Archive</bo-button>
  <bo-button kind="outline" variant="secondary">Report</bo-button>
  <bo-button
    kind="outline"
    variant="secondary"
    prefix-icon="chevron_down"
    aria-label="More actions"
  />
</bo-button-group>`;

const singleExample = `<div class="grid gap-2">
  <bo-button-group v-model="alignment">
    <bo-button-group-item value="left">Left</bo-button-group-item>
    <bo-button-group-item value="center">Center</bo-button-group-item>
    <bo-button-group-item value="right">Right</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">Selected: {{ alignment }}</span>
</div>`;

const multipleExample = `<div class="grid gap-2">
  <bo-button-group v-model="filters" multiple>
    <bo-button-group-item value="open">Open</bo-button-group-item>
    <bo-button-group-item value="assigned">Assigned</bo-button-group-item>
    <bo-button-group-item value="review">Review</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">
    {{ filters.length ? filters.join(', ') : 'Nothing selected' }}
  </span>
</div>`;

const layoutExample = `<div class="grid w-full max-w-sm gap-4">
  <bo-button-group :attached="false">
    <bo-button-group-item value="list">List</bo-button-group-item>
    <bo-button-group-item value="board">Board</bo-button-group-item>
  </bo-button-group>
  <bo-button-group orientation="vertical" full-width>
    <bo-button-group-item value="overview">Overview</bo-button-group-item>
    <bo-button-group-item value="activity">Activity</bo-button-group-item>
  </bo-button-group>
</div>`;

const variantsExample = `<div class="flex flex-wrap gap-3">
  <bo-button-group v-model="status" variant="primary">
    <bo-button-group-item value="draft">Draft</bo-button-group-item>
    <bo-button-group-item value="published">Published</bo-button-group-item>
  </bo-button-group>
  <bo-button-group v-model="status" variant="secondary">
    <bo-button-group-item value="draft">Draft</bo-button-group-item>
    <bo-button-group-item value="published">Published</bo-button-group-item>
  </bo-button-group>
</div>`;

const sizesExample = `<div class="grid gap-3">
  <bo-button-group size="sm">
    <bo-button-group-item value="sm">Small</bo-button-group-item>
    <bo-button-group-item value="sm-2">Small</bo-button-group-item>
  </bo-button-group>
  <bo-button-group size="default">
    <bo-button-group-item value="default">Default</bo-button-group-item>
    <bo-button-group-item value="default-2">Default</bo-button-group-item>
  </bo-button-group>
  <bo-button-group size="lg">
    <bo-button-group-item value="lg">Large</bo-button-group-item>
    <bo-button-group-item value="lg-2">Large</bo-button-group-item>
  </bo-button-group>
</div>`;

const itemExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button-group v-model="view">
    <bo-button-group-item value="list" aria-label="List view">
      <bo-icon icon="list" aria-hidden="true" />
    </bo-button-group-item>
    <bo-button-group-item value="board" aria-label="Board view">
      <bo-icon icon="grid" aria-hidden="true" />
    </bo-button-group-item>
    <bo-button-group-item value="disabled" disabled>Unavailable</bo-button-group-item>
  </bo-button-group>
  <span class="w-12 text-sm text-bo-muted-foreground">{{ view }}</span>
</div>`;
</script>

# Button Group

Use `bo-button-group` to join related buttons into one control, like a toolbar or a split button, or to build a compact selection control from `bo-button-group-item` children.

## Basic usage

Put `bo-button` children in a group to join them: they share borders and only the outer corners are rounded. The buttons use the group's `size` and `variant` unless you set their own.

<ExampleFrame :code="basicExample">
  <bo-button-group>
    <bo-button kind="outline" variant="secondary">Archive</bo-button>
    <bo-button kind="outline" variant="secondary">Report</bo-button>
    <bo-button kind="outline" variant="secondary" prefix-icon="chevron_down" aria-label="More actions" />
  </bo-button-group>
</ExampleFrame>

## Single selection

Use `bo-button-group-item` children and `v-model` for a selection control. By default, `v-model` holds one selected string or number. If you select the current item again, the selection is cleared, unless you set `required`.

<ExampleFrame :code="singleExample">
  <div class="grid gap-2">
    <bo-button-group v-model="alignment">
      <bo-button-group-item value="left">Left</bo-button-group-item>
      <bo-button-group-item value="center">Center</bo-button-group-item>
      <bo-button-group-item value="right">Right</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">Selected: {{ alignment }}</span>
  </div>
</ExampleFrame>

## Multiple selection

If you set `multiple`, `v-model` holds an array. Set `required` when at least one item must stay selected.

<ExampleFrame :code="multipleExample">
  <div class="grid gap-2">
    <bo-button-group v-model="filters" multiple>
      <bo-button-group-item value="open">Open</bo-button-group-item>
      <bo-button-group-item value="assigned">Assigned</bo-button-group-item>
      <bo-button-group-item value="review">Review</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">{{ filters.length ? filters.join(', ') : 'Nothing selected' }}</span>
  </div>
</ExampleFrame>

## Layout and attachment

Attached groups share borders and keep only the outer corners rounded. Set `:attached="false"` for separate buttons with a gap. Use `orientation="vertical"` and `fullWidth` for stacked controls.

<ExampleFrame :code="layoutExample">
  <div class="grid w-full max-w-sm gap-4">
    <bo-button-group :attached="false">
      <bo-button-group-item value="list">List</bo-button-group-item>
      <bo-button-group-item value="board">Board</bo-button-group-item>
    </bo-button-group>
    <bo-button-group orientation="vertical" full-width>
      <bo-button-group-item value="overview">Overview</bo-button-group-item>
      <bo-button-group-item value="activity">Activity</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Variants

Items look like neutral outline buttons. The `variant` sets the color of the selected item. The default is `secondary`, a neutral fill. An item can set its own `variant`.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-3">
    <bo-button-group v-model="status" variant="primary">
      <bo-button-group-item value="draft">Draft</bo-button-group-item>
      <bo-button-group-item value="published">Published</bo-button-group-item>
    </bo-button-group>
    <bo-button-group v-model="status" variant="secondary">
      <bo-button-group-item value="draft">Draft</bo-button-group-item>
      <bo-button-group-item value="published">Published</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Sizes

Every item uses the group size unless it sets its own `size`. The sizes match the [Button](./button) sizes.

<ExampleFrame :code="sizesExample">
  <div class="grid gap-3">
    <bo-button-group size="sm">
      <bo-button-group-item value="sm">Small</bo-button-group-item>
      <bo-button-group-item value="sm-2">Small</bo-button-group-item>
    </bo-button-group>
    <bo-button-group size="default">
      <bo-button-group-item value="default">Default</bo-button-group-item>
      <bo-button-group-item value="default-2">Default</bo-button-group-item>
    </bo-button-group>
    <bo-button-group size="lg">
      <bo-button-group-item value="lg">Large</bo-button-group-item>
      <bo-button-group-item value="lg-2">Large</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Icons and disabled items

An item that holds only an icon is square. Give it an accessible name with `ariaLabel`. Disabled items can't be focused and can't change the model.

<ExampleFrame :code="itemExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button-group v-model="view">
      <bo-button-group-item value="list" aria-label="List view">
        <bo-icon icon="list" aria-hidden="true" />
      </bo-button-group-item>
      <bo-button-group-item value="board" aria-label="Board view">
        <bo-icon icon="grid" aria-hidden="true" />
      </bo-button-group-item>
      <bo-button-group-item value="disabled" disabled>Unavailable</bo-button-group-item>
    </bo-button-group>
    <span class="w-12 text-sm text-bo-muted-foreground">{{ view }}</span>
  </div>
</ExampleFrame>

## API reference

### `BoButtonGroup` props

| Prop                | Type                                       | Default       | Description                                                                              |
| ------------------- | ------------------------------------------ | ------------- | ---------------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`                                   | Autogenerated | The id and test id of the group.                                                         |
| `modelValue`        | `string \| number \| (string \| number)[]` | -             | The selected value, or the selected values if `multiple` is `true`.                      |
| `orientation`       | `'horizontal' \| 'vertical'`               | `horizontal`  | The direction of the items.                                                              |
| `size`              | `BoButtonSize`                             | `default`     | The size of the items and `bo-button` children that don't set their own.                 |
| `variant`           | `BoButtonVariant`                          | `secondary`   | The color of selected items, and the variant of `bo-button` children that don't set one. |
| `fullWidth`         | `boolean`                                  | `false`       | If `true`, the group and its items take the full width.                                  |
| `attached`          | `boolean`                                  | `true`        | If `true`, the items share borders and only the outer corners are rounded.               |
| `multiple`          | `boolean`                                  | `false`       | If `true`, several items can be selected.                                                |
| `required`          | `boolean`                                  | `false`       | If `true`, the last selected item can't be cleared.                                      |
| `role`              | `string`                                   | `group`       | The ARIA role of the group.                                                              |

### `BoButtonGroupItem` props

| Prop                | Type               | Default       | Description                                                  |
| ------------------- | ------------------ | ------------- | ------------------------------------------------------------ |
| `id` / `dataTestId` | `string`           | Autogenerated | The id and test id of the item.                              |
| `value`             | `string \| number` | Required      | The value that the item represents.                          |
| `disabled`          | `boolean`          | `false`       | If `true`, the item can't be focused or selected.            |
| `variant`           | `BoButtonVariant`  | Inherited     | The color of the item when it's selected.                    |
| `size`              | `BoButtonSize`     | Inherited     | The size of the item.                                        |
| `ariaLabel`         | `string`           | -             | The accessible name. Set it on items that only hold an icon. |

### Events and slots

| Name                | Description                                                   |
| ------------------- | ------------------------------------------------------------- |
| `update:modelValue` | Emitted when the selection changes.                           |
| `default`           | The items or buttons of the group, or the content of an item. |
