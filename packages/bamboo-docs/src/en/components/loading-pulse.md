---
title: Loading Pulse
description: Show with three pulsing dots that work is in progress.
category: feedback
tags: [loading, pulse, feedback]
outline: deep
---

<script setup lang="ts">
import { BoButton, BoLoadingPulse } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-pulse />`;
const textExample = `<bo-loading-pulse loader-text="Loading" />`;
const sizesExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-pulse size="xs" />
  <bo-loading-pulse size="sm" />
  <bo-loading-pulse size="default" />
  <bo-loading-pulse size="lg" />
  <bo-loading-pulse size="xl" />
</div>`;
const sizesTextExample = `<div class="flex flex-col items-start gap-3">
  <bo-loading-pulse size="xs" loader-text="Extra small" />
  <bo-loading-pulse size="sm" loader-text="Small" />
  <bo-loading-pulse size="default" loader-text="Default" />
  <bo-loading-pulse size="lg" loader-text="Large" />
  <bo-loading-pulse size="xl" loader-text="Extra large" />
</div>`;
const variantsExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-pulse variant="primary" loader-text="Primary" />
  <bo-loading-pulse variant="secondary" loader-text="Secondary" />
  <bo-loading-pulse variant="success" loader-text="Success" />
  <bo-loading-pulse variant="warning" loader-text="Warning" />
  <bo-loading-pulse variant="destructive" loader-text="Destructive" />
</div>`;
const whiteExample = `<div class="rounded-md bg-bo-primary px-4 py-3">
  <bo-loading-pulse variant="white" loader-text="Uploading" />
</div>`;
const currentExample = `<div class="text-bo-destructive">
  <bo-loading-pulse variant="current" loader-text="Retrying the payment" />
</div>`;
const positionsExample = `<div class="flex flex-wrap items-center gap-8">
  <bo-loading-pulse text-position="before" loader-text="Before" />
  <bo-loading-pulse text-position="after" loader-text="After" />
  <bo-loading-pulse text-position="top" loader-text="Top" />
  <bo-loading-pulse text-position="bottom" loader-text="Bottom" />
</div>`;
const customColorExample = `<bo-loading-pulse custom-color="#7c3aed" loader-text="Syncing" />`;
const buttonExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button is-loading loader-type="pulse">Save</bo-button>
  <bo-button is-loading loader-type="pulse" kind="outline" variant="secondary">Save</bo-button>
</div>`;
</script>

# Loading Pulse

Use `bo-loading-pulse` to show that work is in progress when you can't tell how long it takes. Three dots pulse one after the other, with an optional text beside them.

## Basic usage

Without props, the loader shows the dots in the primary color and has the accessible name `Loading`.

<ExampleFrame :code="basicExample">
  <bo-loading-pulse />
</ExampleFrame>

## Text

Set `loaderText` to show a text beside the dots. The text has the foreground color and a size that matches the loader.

<ExampleFrame :code="textExample">
  <bo-loading-pulse loader-text="Loading" />
</ExampleFrame>

## Sizes

The `size` prop sets the size of the dots. The text grows with it:

| Size      | Dots  | Text  |
| --------- | ----- | ----- |
| `xs`      | 4 px  | 12 px |
| `sm`      | 6 px  | 12 px |
| `default` | 8 px  | 14 px |
| `lg`      | 10 px | 14 px |
| `xl`      | 12 px | 16 px |

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-pulse size="xs" />
    <bo-loading-pulse size="sm" />
    <bo-loading-pulse size="default" />
    <bo-loading-pulse size="lg" />
    <bo-loading-pulse size="xl" />
  </div>
</ExampleFrame>

<ExampleFrame :code="sizesTextExample">
  <div class="flex flex-col items-start gap-3">
    <bo-loading-pulse size="xs" loader-text="Extra small" />
    <bo-loading-pulse size="sm" loader-text="Small" />
    <bo-loading-pulse size="default" loader-text="Default" />
    <bo-loading-pulse size="lg" loader-text="Large" />
    <bo-loading-pulse size="xl" loader-text="Extra large" />
  </div>
</ExampleFrame>

## Variants

The `variant` prop sets the color of the dots. The text keeps the foreground color, so it stays readable with every variant. `secondary` uses the muted foreground color, for a loader that shouldn't draw attention.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-pulse variant="primary" loader-text="Primary" />
    <bo-loading-pulse variant="secondary" loader-text="Secondary" />
    <bo-loading-pulse variant="success" loader-text="Success" />
    <bo-loading-pulse variant="warning" loader-text="Warning" />
    <bo-loading-pulse variant="destructive" loader-text="Destructive" />
  </div>
</ExampleFrame>

### White

Use `white` on a colored or dark surface. With `white`, the text is white too.

<ExampleFrame :code="whiteExample">
  <div class="rounded-md bg-bo-primary px-4 py-3">
    <bo-loading-pulse variant="white" loader-text="Uploading" />
  </div>
</ExampleFrame>

### Current color

With `current`, the dots and the text take the color of the surrounding text. Use it inside colored text, or inside a component that sets its own color.

<ExampleFrame :code="currentExample">
  <div class="text-bo-destructive">
    <bo-loading-pulse variant="current" loader-text="Retrying the payment" />
  </div>
</ExampleFrame>

## Text position

The `textPosition` prop places the text relative to the dots: `after` (the default), `before`, `top` or `bottom`. Beside a text, the dots line up with the middle of the lowercase letters.

<ExampleFrame :code="positionsExample">
  <div class="flex flex-wrap items-center gap-8">
    <bo-loading-pulse text-position="before" loader-text="Before" />
    <bo-loading-pulse text-position="after" loader-text="After" />
    <bo-loading-pulse text-position="top" loader-text="Top" />
    <bo-loading-pulse text-position="bottom" loader-text="Bottom" />
  </div>
</ExampleFrame>

## Custom color

`customColor` takes any CSS color and replaces the color of `variant`. It colors only the dots: the text keeps the foreground color.

<ExampleFrame :code="customColorExample">
  <bo-loading-pulse custom-color="#7c3aed" loader-text="Syncing" />
</ExampleFrame>

## In a button

A button with `isLoading` covers its content with a loader, keeps its size and sets `aria-busy`. Set `loaderType` to `pulse` to show the dots. For details, see [Button](./button#states).

<ExampleFrame :code="buttonExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button is-loading loader-type="pulse">Save</bo-button>
    <bo-button is-loading loader-type="pulse" kind="outline" variant="secondary">Save</bo-button>
  </div>
</ExampleFrame>

## Pulse or spinner

Both loaders show work of unknown length and behave the same way. The pulse is quieter and fits in a line of text, such as a status next to a field. The spinner is the familiar choice for a panel or a page that loads, and the default loader of a button. Pick one loader for each kind of wait, and use it the same way throughout your app.

See [Loading Spinner](./loading-spinner).

## Accessibility

- The loader has the `status` role, so a screen reader announces it without interrupting the user. To change that, set `ariaLive`.
- The dots are hidden from assistive technology. The accessible name comes from `ariaLabel`, which defaults to `Loading`.
- If a page shows more than one loader, give each one a specific name, such as `Loading orders`.
- Set `aria-busy` on the area that loads, not only on the loader, and remove the loader when the content arrives:

  ```vue
  <template>
  	<section :aria-busy="isLoading">
  		<bo-loading-pulse v-if="isLoading" aria-label="Loading orders" loader-text="Loading orders" />
  		<orders-table v-else :orders="orders" />
  	</section>
  </template>
  ```

- The animation also runs when the user turned on reduced motion, because it shows that the work is still in progress.

## Usage guidance

- Show a loader only for a wait longer than about one second. A loader that appears and disappears at once looks like a flicker.
- If you know the layout of the content, such as a list or a card, show a [`bo-skeleton`](./skeleton) instead.
- If you know how much of the work is done, show a [`bo-progress`](./progress) bar instead.
- Keep the text short and specific, such as `Saving` or `Loading orders`. Leave out the ellipsis: the animation already shows that the work continues.
- Show one loader for each area that loads, not one for each item.

## API reference

### Props

| Prop           | Type                           | Default       | Description                                                                                               |
| -------------- | ------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------- |
| `id`           | `string`                       | Autogenerated | The id of the loader element.                                                                             |
| `dataTestId`   | `string`                       | Autogenerated | The `data-testid` of the loader element.                                                                  |
| `size`         | `BoLoaderSize`                 | `default`     | The size of the dots: `xs`, `sm`, `default`, `lg` or `xl`. The text grows with it.                        |
| `variant`      | `BoLoaderVariant`              | `primary`     | The color of the dots: `primary`, `secondary`, `success`, `warning`, `destructive`, `white` or `current`. |
| `loaderText`   | `string`                       | -             | A visible text beside the dots.                                                                           |
| `textPosition` | `BoLoaderTextPosition`         | `after`       | Where the text sits: `before`, `after`, `top` or `bottom`.                                                |
| `customColor`  | `string`                       | -             | A CSS color for the dots. It replaces the color of `variant`.                                             |
| `role`         | `HTMLAttributes['role']`       | `status`      | The ARIA role of the loader element.                                                                      |
| `ariaLive`     | `HTMLAttributes['aria-live']`  | -             | How a screen reader announces changes. Without it, the `status` role makes the loader `polite`.           |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Loading`     | The accessible name of the loader.                                                                        |
| `ariaBusy`     | `HTMLAttributes['aria-busy']`  | -             | Marks the loader as busy.                                                                                 |
