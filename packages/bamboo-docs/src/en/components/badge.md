---
title: Badge
description: A small label used to indicate status, category, or metadata on an element.
category: display
tags:
  - badge
  - status
  - tag
outline: deep
---

<script setup lang="ts">
import { BoBadge } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-badge label="Badge" />`;

const slotExample = `<bo-badge>apple</bo-badge>`;

const kindsExample = `<div class="flex items-center gap-4">
  <bo-badge label="Default" kind="default" />
  <bo-badge label="Outline" kind="outline" variant="secondary" />
  <bo-badge label="Ghost" kind="ghost" variant="secondary" />
  <bo-badge label="Link" kind="link" />
</div>`;

const filledVariantsExample = `<div class="flex flex-wrap items-center gap-4">
  <bo-badge label="Primary" variant="primary" />
  <bo-badge label="Secondary" variant="secondary" />
  <bo-badge label="Success" variant="success" />
  <bo-badge label="Warning" variant="warning" />
  <bo-badge label="Destructive" variant="destructive" />
  <bo-badge label="Light" variant="light" />
  <bo-badge label="Black" variant="black" />
</div>`;

const outlineVariantsExample = `<div class="flex flex-wrap items-center gap-4">
  <bo-badge label="Primary" kind="outline" variant="primary" />
  <bo-badge label="Secondary" kind="outline" variant="secondary" />
  <bo-badge label="Success" kind="outline" variant="success" />
  <bo-badge label="Warning" kind="outline" variant="warning" />
  <bo-badge label="Destructive" kind="outline" variant="destructive" />
  <bo-badge label="Light" kind="outline" variant="light" />
  <bo-badge label="Black" kind="outline" variant="black" />
</div>`;

const sizesExample = `<div class="flex items-center gap-4">
  <bo-badge label="Small" size="sm" />
  <bo-badge label="Default" size="default" />
  <bo-badge label="Large" size="lg" />
</div>`;

const shapesExample = `<div class="flex items-center gap-4">
  <bo-badge label="Default" shape="default" />
  <bo-badge label="Pill" shape="pill" />
  <bo-badge label="Flat" shape="flat" />
  <bo-badge prefix-icon="x_octagon" shape="circle" aria-label="Blocked" />
  <bo-badge prefix-icon="x_octagon" shape="circle" kind="outline" aria-label="Blocked" />
</div>`;

const iconsExample = `<div class="flex items-center gap-4">
  <bo-badge label="Verified" prefix-icon="check" variant="success" />
  <bo-badge label="Remove" suffix-icon="x" variant="secondary" />
  <bo-badge suffix-icon="zap" variant="warning" aria-label="Fast" />
</div>`;

const customColorsExample = `<div class="flex items-center gap-4">
  <bo-badge label="CB" custom-color="#880808" />
  <bo-badge label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
  <bo-badge label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
  <bo-badge label="CB" kind="outline" custom-color="oklch(59.6% 0.145 163.225)" />
</div>`;

const cursorExample = `<div class="flex flex-wrap gap-4">
  <bo-badge label="cursor-auto" cursor="cursor-auto" />
  <bo-badge label="cursor-pointer" cursor="cursor-pointer" />
  <bo-badge label="cursor-not-allowed" cursor="cursor-not-allowed" />
</div>`;
</script>

# Badge

A badge is a small label that shows status, a category, or other metadata.

## Basic usage

<ExampleFrame :code="basicExample">
  <bo-badge label="Badge" />
</ExampleFrame>

You can also put the content in the default slot:

<ExampleFrame :code="slotExample">
  <bo-badge>apple</bo-badge>
</ExampleFrame>

## Kinds

Badges come in four kinds. The default is `default`.

- `default`: A filled background.
- `outline`: A transparent background with a border. With `variant="secondary"`, the outline badge is neutral.
- `ghost`: No background and no border. Inside a link, it gets a background on hover.
- `link`: Text in the color of the variant. Inside a link, it's underlined on hover.

<ExampleFrame :code="kindsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Default" kind="default" />
    <bo-badge label="Outline" kind="outline" variant="secondary" />
    <bo-badge label="Ghost" kind="ghost" variant="secondary" />
    <bo-badge label="Link" kind="link" />
  </div>
</ExampleFrame>

## Variants

### Filled

The `light` and `black` variants keep the same colors in both themes.

<ExampleFrame :code="filledVariantsExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-badge label="Primary" variant="primary" />
    <bo-badge label="Secondary" variant="secondary" />
    <bo-badge label="Success" variant="success" />
    <bo-badge label="Warning" variant="warning" />
    <bo-badge label="Destructive" variant="destructive" />
    <bo-badge label="Light" variant="light" />
    <bo-badge label="Black" variant="black" />
  </div>
</ExampleFrame>

### Outline

<ExampleFrame :code="outlineVariantsExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-badge label="Primary" kind="outline" variant="primary" />
    <bo-badge label="Secondary" kind="outline" variant="secondary" />
    <bo-badge label="Success" kind="outline" variant="success" />
    <bo-badge label="Warning" kind="outline" variant="warning" />
    <bo-badge label="Destructive" kind="outline" variant="destructive" />
    <bo-badge label="Light" kind="outline" variant="light" />
    <bo-badge label="Black" kind="outline" variant="black" />
  </div>
</ExampleFrame>

## Sizes

The `default` size uses 12px text. The `lg` size uses 14px text.

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Small" size="sm" />
    <bo-badge label="Default" size="default" />
    <bo-badge label="Large" size="lg" />
  </div>
</ExampleFrame>

## Shapes

The available shapes are `default`, `pill`, `flat`, and `circle`.

:::warning
To render a circle badge, set `shape="circle"`, set a `prefixIcon` or `suffixIcon`, and leave out `label`. If you set both icons, the circle shows the prefix icon.
:::

<ExampleFrame :code="shapesExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Default" shape="default" />
    <bo-badge label="Pill" shape="pill" />
    <bo-badge label="Flat" shape="flat" />
    <bo-badge prefix-icon="x_octagon" shape="circle" aria-label="Blocked" />
    <bo-badge prefix-icon="x_octagon" shape="circle" kind="outline" aria-label="Blocked" />
  </div>
</ExampleFrame>

## Icons

Use `prefixIcon` and `suffixIcon` to show icons before or after the label. Icons are 12px, and 14px in `lg` badges. A badge without a label shows whichever icon you set. Give it an accessible name with `ariaLabel`.

<ExampleFrame :code="iconsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Verified" prefix-icon="check" variant="success" />
    <bo-badge label="Remove" suffix-icon="x" variant="secondary" />
    <bo-badge suffix-icon="zap" variant="warning" aria-label="Fast" />
  </div>
</ExampleFrame>

## Custom colors

Use `customColor` and `customTextColor` to set any color. They accept hex, RGB, RGBA, OKLCH, and CSS variables.

<ExampleFrame :code="customColorsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="CB" custom-color="#880808" />
    <bo-badge label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
    <bo-badge label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
    <bo-badge label="CB" kind="outline" custom-color="oklch(59.6% 0.145 163.225)" />
  </div>
</ExampleFrame>

## Cursor

<ExampleFrame :code="cursorExample">
  <div class="flex flex-wrap gap-4">
    <bo-badge label="cursor-auto" cursor="cursor-auto" />
    <bo-badge label="cursor-pointer" cursor="cursor-pointer" />
    <bo-badge label="cursor-not-allowed" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## API reference

### Props

| Prop              | Type                           | Default       | Description                                                                                                    |
| ----------------- | ------------------------------ | ------------- | -------------------------------------------------------------------------------------------------------------- |
| `id`              | `string`                       | Autogenerated | The id of the element.                                                                                         |
| `dataTestId`      | `string`                       | Autogenerated | The test id of the element.                                                                                    |
| `label`           | `string`                       | -             | The text of the badge.                                                                                         |
| `kind`            | `BoBadgeKind`                  | `default`     | The kind of the badge: `default` (filled), `outline`, `ghost`, or `link`.                                      |
| `size`            | `BoBadgeSize`                  | `default`     | The size of the badge: `sm`, `default`, or `lg`.                                                               |
| `shape`           | `BoBadgeShape`                 | `default`     | The shape of the badge: `default`, `pill`, `flat`, or `circle`.                                                |
| `variant`         | `BoBadgeVariant`               | `primary`     | The color variant of the badge.                                                                                |
| `cursor`          | `BoCursor`                     | `cursor-auto` | The cursor of the badge.                                                                                       |
| `customColor`     | `string`                       | -             | The custom background color, the border color of an outline badge, or the text color of a ghost or link badge. |
| `customTextColor` | `string`                       | -             | The custom text color.                                                                                         |
| `prefixIcon`      | `Icon`                         | -             | The icon before the label.                                                                                     |
| `suffixIcon`      | `Icon`                         | -             | The icon after the label.                                                                                      |
| `role`            | `HTMLAttributes['role']`       | `status`      | The ARIA role of the element.                                                                                  |
| `ariaLabel`       | `HTMLAttributes['aria-label']` | -             | The accessible name. Set it on badges that only show an icon.                                                  |

### Slots

| Name      | Description                                                                               |
| --------- | ----------------------------------------------------------------------------------------- |
| `default` | The content of the badge. It replaces `label`; `prefixIcon` and `suffixIcon` still apply. |
