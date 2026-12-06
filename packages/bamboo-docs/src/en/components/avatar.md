---
title: Avatar
description: A graphical representation of a user or entity, rendered from an image, initials, or a fallback.
category: display
tags:
  - avatar
  - profile
  - user
  - image
  - initials
outline: deep
---

<script setup lang="ts">
import { BoAvatar, BoAvatarGroup, BoAvatarGroupCount } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-avatar label="Avatar" />
<bo-avatar src="../../assets/avatar.jpeg" />
<bo-avatar />`;

const variantsExample = `<bo-avatar label="Primary" variant="primary" />
<bo-avatar label="Secondary" variant="secondary" />
<bo-avatar label="Destructive" variant="destructive" />
<bo-avatar label="Warning" variant="warning" />
<bo-avatar label="Success" variant="success" />
<bo-avatar label="Dark" variant="dark" />`;

const sizesExample = `<bo-avatar label="XS" size="xs" />
<bo-avatar label="SM" size="sm" />
<bo-avatar label="Default" size="default" />
<bo-avatar label="LG" size="lg" />
<bo-avatar label="XL" size="xl" />`;

const shapesExample = `<bo-avatar label="Default" kind="default" />
<bo-avatar label="Flat" kind="flat" />
<bo-avatar label="Circle" kind="circle" />
<bo-avatar label="Outline" kind="outline" />
<bo-avatar label="Outline Flat" kind="outline-flat" />
<bo-avatar label="Outline Circle" kind="outline-circle" />`;

const indicatorsExample = `<bo-avatar label="Online" indicator-kind="online" />
<bo-avatar label="Offline" indicator-kind="offline" />
<bo-avatar label="Busy" indicator-kind="busy" />
<bo-avatar label="Away" indicator-kind="away" />`;

const indicatorPositionExample = `<bo-avatar label="TL" indicator-position="top-left" indicator-kind="online" />
<bo-avatar label="TR" indicator-position="top-right" indicator-kind="offline" />
<bo-avatar label="BL" indicator-position="bottom-left" indicator-kind="busy" />
<bo-avatar label="BR" indicator-position="bottom-right" indicator-kind="away" />`;

const customColorsExample = `<bo-avatar label="CB" custom-color="#880808" custom-text-color="#FFFFFF" />
<bo-avatar label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
<bo-avatar label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
<bo-avatar label="OL" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />`;

const cursorExample = `<bo-avatar label="cursor-auto" cursor="cursor-auto" />
<bo-avatar label="cursor-pointer" cursor="cursor-pointer" />
<bo-avatar label="cursor-not-allowed" cursor="cursor-not-allowed" />`;

const groupExample = `<bo-avatar-group aria-label="Members">
  <bo-avatar label="AL" size="lg" aria-label="Ada Lovelace" />
  <bo-avatar label="GH" size="lg" aria-label="Grace Hopper" />
  <bo-avatar label="KJ" size="lg" aria-label="Katherine Johnson" />
  <bo-avatar-group-count size="lg" aria-label="3 more members">+3</bo-avatar-group-count>
</bo-avatar-group>`;
</script>

# Avatar

A graphical representation of a user or entity, rendered from an image, initials, or a fallback image.

:::tip
When neither `src` nor `label` is provided, a default fallback image is rendered.
:::

## Basic usage

<ExampleFrame :code="basicExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Avatar" />
    <bo-avatar src="../../assets/avatar.jpeg" />
    <bo-avatar />
  </div>
</ExampleFrame>

## Variants

<ExampleFrame :code="variantsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Primary" variant="primary" />
    <bo-avatar label="Secondary" variant="secondary" />
    <bo-avatar label="Destructive" variant="destructive" />
    <bo-avatar label="Warning" variant="warning" />
    <bo-avatar label="Success" variant="success" />
    <bo-avatar label="Dark" variant="dark" />
  </div>
</ExampleFrame>

## Sizes

<ExampleFrame :code="sizesExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="XS" size="xs" />
    <bo-avatar label="SM" size="sm" />
    <bo-avatar label="Default" size="default" />
    <bo-avatar label="LG" size="lg" />
    <bo-avatar label="XL" size="xl" />
  </div>
</ExampleFrame>

## Shapes

Use the `kind` prop to control the shape of the avatar.

<ExampleFrame :code="shapesExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Default" kind="default" />
    <bo-avatar label="Flat" kind="flat" />
    <bo-avatar label="Circle" kind="circle" />
    <bo-avatar label="Outline" kind="outline" />
    <bo-avatar label="Outline Flat" kind="outline-flat" />
    <bo-avatar label="Outline Circle" kind="outline-circle" />
  </div>
</ExampleFrame>

## Indicators

Use `indicatorKind` to display a status indicator on the avatar.

<ExampleFrame :code="indicatorsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Online" indicator-kind="online" />
    <bo-avatar label="Offline" indicator-kind="offline" />
    <bo-avatar label="Busy" indicator-kind="busy" />
    <bo-avatar label="Away" indicator-kind="away" />
  </div>
</ExampleFrame>

## Indicator position

Use `indicatorPosition` to place the indicator. Defaults to `top-right`.

<ExampleFrame :code="indicatorPositionExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="TL" indicator-position="top-left" indicator-kind="online" />
    <bo-avatar label="TR" indicator-position="top-right" indicator-kind="offline" />
    <bo-avatar label="BL" indicator-position="bottom-left" indicator-kind="busy" />
    <bo-avatar label="BR" indicator-position="bottom-right" indicator-kind="away" />
  </div>
</ExampleFrame>

## Group

Put avatars in a `bo-avatar-group` to overlap them. Add a `bo-avatar-group-count` for the avatars that don't fit. Give the count the same `size` as the avatars.

<ExampleFrame :code="groupExample">
  <bo-avatar-group aria-label="Members">
    <bo-avatar label="AL" size="lg" aria-label="Ada Lovelace" />
    <bo-avatar label="GH" size="lg" aria-label="Grace Hopper" />
    <bo-avatar label="KJ" size="lg" aria-label="Katherine Johnson" />
    <bo-avatar-group-count size="lg" aria-label="3 more members">+3</bo-avatar-group-count>
  </bo-avatar-group>
</ExampleFrame>

## Custom colors

Use `customColor` and `customTextColor` to set any color. They accept hex, RGB, RGBA, OKLCH, and CSS variables.

<ExampleFrame :code="customColorsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="CB" custom-color="#880808" custom-text-color="#FFFFFF" />
    <bo-avatar label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
    <bo-avatar label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
    <bo-avatar label="OL" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />
  </div>
</ExampleFrame>

## Cursor

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="cursor-auto" cursor="cursor-auto" />
    <bo-avatar label="cursor-pointer" cursor="cursor-pointer" />
    <bo-avatar label="cursor-not-allowed" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## Accessibility

- Without `src` and `label`, or when the image fails to load and there's no `label`, the avatar shows a user icon.
- The avatar has `role="img"`. Set `aria-label` to the name of the person.
- An indicator has no text. Name the status in the label, for example `aria-label="Ada Lovelace, online"`.
- Name a group with `aria-label`, and say in the label of a count what it counts.

## API reference

### Props

| Prop                | Type                           | Default       | Description                                             |
| ------------------- | ------------------------------ | ------------- | ------------------------------------------------------- |
| `id`                | `string`                       | Autogenerated | The id of the element.                                  |
| `dataTestId`        | `string`                       | Autogenerated | The data test id of the element.                        |
| `label`             | `string`                       | -             | The initials label of the avatar.                       |
| `src`               | `string`                       | -             | The image URL for the avatar.                           |
| `alt`               | `string`                       | -             | The alt text for the avatar image.                      |
| `kind`              | `BoAvatarKind`                 | `'circle'`    | The shape of the avatar.                                |
| `size`              | `BoAvatarSize`                 | `'default'`   | The size of the avatar.                                 |
| `cursor`            | `BoCursor`                     | `cursor-auto` | The cursor style of the avatar.                         |
| `variant`           | `BoAvatarVariant`              | `'secondary'` | The color variant of the avatar.                        |
| `customColor`       | `string`                       | -             | Custom background color for the avatar.                 |
| `customTextColor`   | `string`                       | -             | Custom text color for the avatar.                       |
| `indicatorKind`     | `BoAvatarIndicatorKind`        | `'none'`      | The status indicator type.                              |
| `indicatorPosition` | `BoAvatarIndicatorPosition`    | `'top-right'` | The position of the indicator.                          |
| `role`              | `HTMLAttributes['role']`       | -             | The role of the element.                                |
| `ariaLabel`         | `HTMLAttributes['aria-label']` | -             | Defines a string value that labels the current element. |

### `BoAvatarGroup` props

| Prop         | Type                           | Default       | Description                       |
| ------------ | ------------------------------ | ------------- | --------------------------------- |
| `id`         | `string`                       | Autogenerated | The id of the element.            |
| `dataTestId` | `string`                       | Autogenerated | The `data-testid` of the element. |
| `role`       | `HTMLAttributes['role']`       | `group`       | The ARIA role of the group.       |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -             | The accessible name of the group. |

### `BoAvatarGroupCount` props

| Prop         | Type                           | Default       | Description                       |
| ------------ | ------------------------------ | ------------- | --------------------------------- |
| `id`         | `string`                       | Autogenerated | The id of the element.            |
| `dataTestId` | `string`                       | Autogenerated | The `data-testid` of the element. |
| `size`       | `BoAvatarSize`                 | `'default'`   | The size of the count.            |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -             | The accessible name of the count. |
