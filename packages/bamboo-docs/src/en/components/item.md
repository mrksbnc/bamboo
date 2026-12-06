---
title: Item
description: Show a title, a description, media, and actions in one row.
category: display
tags:
  - item
  - list
  - row
outline: deep
---

<script setup lang="ts">
import { BoAvatar, BoButton, BoIcon, BoItem, BoItemGroup, BoSeparator } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-item
  variant="outline"
  title="Two-factor authentication"
  description="Confirm each sign-in with your phone."
>
  <template #actions>
    <bo-button size="sm" kind="outline">Enable</bo-button>
  </template>
</bo-item>`;

const mediaExample = `<bo-item
  variant="outline"
  media-variant="icon"
  title="Security alert"
  description="New sign-in from an unknown device."
>
  <template #media><bo-icon icon="shield" /></template>
</bo-item>`;

const linkExample = `<bo-item
  variant="outline"
  size="sm"
  title="Visit the documentation"
  href="#link"
>
  <template #actions>
    <bo-icon icon="chevron_right" size="sm" />
  </template>
</bo-item>`;

const groupExample = `<bo-item-group aria-label="Members">
  <bo-item title="Ada" description="Owner">
    <template #media><bo-avatar label="AD" /></template>
  </bo-item>
  <bo-separator decorative />
  <bo-item title="Grace" description="Editor">
    <template #media><bo-avatar label="GR" /></template>
  </bo-item>
</bo-item-group>`;


const variantsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-item title="Default" description="No border and no background." />
  <bo-item variant="outline" title="Outline" description="A border around the item." />
  <bo-item variant="muted" title="Muted" description="A muted background." />
</div>`;

const sizesExample = `<div class="grid w-full max-w-md gap-3">
  <bo-item variant="outline" title="Default size" description="16px of padding on every side.">
    <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
  </bo-item>
  <bo-item variant="outline" size="sm" title="Small size" description="12px of padding above and below.">
    <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
  </bo-item>
</div>`;
</script>

# Item

Use `bo-item` for a row of a list, a setting, or a notification. For a block of content with a header and a body, use [`bo-card`](./card).

## Basic usage

<ExampleFrame :code="basicExample">
  <bo-item
    class="max-w-md"
    variant="outline"
    title="Two-factor authentication"
    description="Confirm each sign-in with your phone."
  >
    <template #actions><bo-button size="sm" kind="outline">Enable</bo-button></template>
  </bo-item>
</ExampleFrame>

## Variants

The `default` variant has no border and no background, so the item blends into its container. Use it in a group or a card that already draws a surface. The `outline` variant adds a border, and the `muted` variant adds a muted background.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-item title="Default" description="No border and no background." />
    <bo-item variant="outline" title="Outline" description="A border around the item." />
    <bo-item variant="muted" title="Muted" description="A muted background." />
  </div>
</ExampleFrame>

## Sizes

The `default` size has 16px of padding and a 16px gap between the media, the text, and the actions. The `sm` size has 12px of vertical padding and a 10px gap, for a denser list.

<ExampleFrame :code="sizesExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-item variant="outline" title="Default size" description="16px of padding on every side.">
      <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
    </bo-item>
    <bo-item variant="outline" size="sm" title="Small size" description="12px of padding above and below.">
      <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
    </bo-item>
  </div>
</ExampleFrame>

## Media

Set `media-variant="icon"` to draw a square around an icon, or `media-variant="image"` to crop an image to a square. An avatar needs no media variant.

<ExampleFrame :code="mediaExample">
  <bo-item
    class="max-w-md"
    variant="outline"
    media-variant="icon"
    title="Security alert"
    description="New sign-in from an unknown device."
  >
    <template #media><bo-icon icon="shield" /></template>
  </bo-item>
</ExampleFrame>

## Link

Set `href` to make the whole item a link. The title is the link text, so `href` needs a title. Buttons in the `actions` slot stay separate from the link.

<ExampleFrame :code="linkExample">
  <bo-item class="max-w-md" variant="outline" size="sm" title="Visit the documentation" href="#link">
    <template #actions><bo-icon icon="chevron_right" size="sm" /></template>
  </bo-item>
</ExampleFrame>

## Group

Wrap items in `bo-item-group` to make them a list.

<ExampleFrame :code="groupExample">
  <bo-item-group class="max-w-md" aria-label="Members">
    <bo-item title="Ada" description="Owner">
      <template #media><bo-avatar label="AD" /></template>
    </bo-item>
    <bo-separator decorative />
    <bo-item title="Grace" description="Editor">
      <template #media><bo-avatar label="GR" /></template>
    </bo-item>
  </bo-item-group>
</ExampleFrame>

## Accessibility

- `bo-item-group` has the role `list`, and each item in it has the role `listitem`. Set `aria-label` to name the list.
- The title renders as text, not as a heading. Use the `title` slot when the page outline needs a heading.
- Set `decorative` on a separator between two items, so that the list contains only list items.
- Give a button in the `actions` slot a name that identifies the item, such as "Edit Ada".

## API reference

### `bo-item` props

| Prop           | Type                                | Default       | Description                                                |
| -------------- | ----------------------------------- | ------------- | ---------------------------------------------------------- |
| `id`           | `string`                            | Autogenerated | Element id.                                                |
| `dataTestId`   | `string`                            | Autogenerated | Test id attribute.                                         |
| `title`        | `string`                            | -             | Title of the item.                                         |
| `description`  | `string`                            | -             | Text below the title. It's cut off after two lines.        |
| `href`         | `string`                            | -             | Address the item links to. Needs a title.                  |
| `variant`      | `'default' \| 'outline' \| 'muted'` | `default`     | Surface of the item.                                       |
| `size`         | `'default' \| 'sm'`                 | `default`     | Density of the item.                                       |
| `mediaVariant` | `'default' \| 'icon' \| 'image'`    | `default`     | Frame of the `media` slot.                                 |
| `role`         | `HTMLAttributes['role']`            | -             | Role of the element. The default in a group is `listitem`. |
| `ariaLabel`    | `HTMLAttributes['aria-label']`      | -             | Accessible name of the element.                            |

### `bo-item` slots

| Slot      | Description                                 |
| --------- | ------------------------------------------- |
| `header`  | Content above the row, over the full width. |
| `media`   | Icon, avatar, or image.                     |
| `title`   | Replaces the text of the title.             |
| `default` | Replaces the description.                   |
| `actions` | Buttons or icons at the end of the row.     |
| `footer`  | Content below the row, over the full width. |

### `bo-item-group`

| Prop / slot  | Type                           | Default       | Description                  |
| ------------ | ------------------------------ | ------------- | ---------------------------- |
| `id`         | `string`                       | Autogenerated | Element id.                  |
| `dataTestId` | `string`                       | Autogenerated | Test id attribute.           |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -             | Accessible name of the list. |
| `default`    | slot                           | -             | The items.                   |
