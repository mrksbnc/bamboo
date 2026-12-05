---
title: Icon
description: Show an SVG icon from the Bamboo icon set.
category: display
tags:
  - icon
  - svg
  - image
outline: deep
---

<script setup lang="ts">
import { BoIcon, BoInput } from '@mrksbnc/bamboo-vue';
import { BO_ICON_REGISTRY } from '@workspace/bamboo-core';
import { ref, computed } from 'vue';

const iconNames = Object.keys(BO_ICON_REGISTRY);

const searchString = ref('');

const filteredIconNames = computed(() => {
  return iconNames.filter((icon) => icon.toLowerCase().includes(searchString.value.toLowerCase()));
});

const basicExample = `<div class="flex gap-4">
  <bo-icon icon="home" />
  <bo-icon icon="search" />
  <bo-icon icon="bell" />
</div>`;

const variantsExample = `<div class="flex gap-4 items-center" style="padding: 0.5rem;">
  <bo-icon icon="home" variant="primary" />
  <bo-icon icon="home" variant="secondary" />
  <bo-icon icon="home" variant="success" />
  <bo-icon icon="home" variant="warning" />
  <bo-icon icon="home" variant="destructive" />
  <span class="bg-neutral-600 rounded-md py-1.5 px-1 justify-center items-center flex" >
    <bo-icon icon="home" variant="white" />
  </span>
  <span class="bg-neutral-300 rounded-md py-1.5 px-1 justify-center items-center flex" >
    <bo-icon icon="home" variant="black" />
  </span>
</div>`;

const sizesExample = `<div class="flex items-center gap-4">
  <bo-icon icon="home" size="xs" />
  <bo-icon icon="home" size="sm" />
  <bo-icon icon="home" size="default" />
  <bo-icon icon="home" size="lg" />
  <bo-icon icon="home" size="xl" />
  <bo-icon icon="home" :size="100" />
</div>`;

const cursorExample = `<div class="flex gap-4">
  <bo-icon icon="home" cursor="cursor-auto" />
  <bo-icon icon="home" cursor="cursor-pointer" />
  <bo-icon icon="home" cursor="cursor-not-allowed" />
</div>`;

const accessibilityExample = `<div class="flex gap-4">
  <bo-icon icon="alert_triangle" variant="warning" aria-label="Warning" />
  <bo-icon icon="info" title="More information" />
</div>`;

const customColorsExample = `<div class="flex gap-4">
  <bo-icon icon="home" custom-color="violet" />
  <bo-icon icon="home" custom-color="#ff0000" />
  <bo-icon icon="home" custom-color="oklch(79.5% 0.184 86.047)" />
  <bo-icon icon="home" custom-color="rgba(255, 0, 0, 0.5)" />
</div>`;
</script>

# Icon

Use `bo-icon` to show an SVG icon from the Bamboo icon set. By default, an icon takes the text color of its parent and is hidden from assistive technologies.

## Basic usage

<ExampleFrame :code="basicExample">
  <div class="flex gap-4">
    <bo-icon icon="home" />
    <bo-icon icon="search" />
    <bo-icon icon="bell" />
  </div>
</ExampleFrame>

## Variants

Use `variant` to set the color of the icon. The available values are `current`, `inherit`, `primary`, `secondary`, `success`, `warning`, `destructive`, `white`, and `black`.

<ExampleFrame :code="variantsExample">
  <div class="flex gap-4 items-center" style="padding: 0.5rem;">
    <bo-icon icon="home" variant="primary" />
    <bo-icon icon="home" variant="secondary" />
    <bo-icon icon="home" variant="success" />
    <bo-icon icon="home" variant="warning" />
    <bo-icon icon="home" variant="destructive" />
    <span class="bg-neutral-600 rounded-md py-1.5 px-1 justify-center items-center flex" >
      <bo-icon icon="home" variant="white" />
    </span>
    <span class="bg-neutral-300 rounded-md py-1.5 px-1 justify-center items-center flex" >
      <bo-icon icon="home" variant="black" />
    </span>

</div>
</ExampleFrame>

## Sizes

Use `size` to set the size of the icon. Set one of `xs`, `sm`, `default`, `lg`, and `xl`, or a number of pixels.

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-4">
    <bo-icon icon="home" size="xs" />
    <bo-icon icon="home" size="sm" />
    <bo-icon icon="home" size="default" />
    <bo-icon icon="home" size="lg" />
    <bo-icon icon="home" size="xl" />
    <bo-icon icon="home" :size="100" />
  </div>
</ExampleFrame>

## Accessibility

Icons are decorative by default, so Bamboo hides them from assistive technologies. If an icon conveys information that the surrounding text doesn't, set `ariaLabel`. Bamboo then gives the icon the `img` role and uses the label as its accessible name.

If you set `title`, the browser shows it as a tooltip. If you don't also set `ariaLabel`, the title becomes the accessible name. To keep an icon with a title hidden from assistive technologies, set `decorative` to `true`.

<ExampleFrame :code="accessibilityExample">
  <div class="flex gap-4">
    <bo-icon icon="alert_triangle" variant="warning" aria-label="Warning" />
    <bo-icon icon="info" title="More information" />
  </div>
</ExampleFrame>

## Cursor

Use `cursor` to set the cursor that appears over the icon. The value is a Tailwind cursor class, for example `cursor-pointer`. If you don't set it, the icon uses the cursor of its parent.

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4">
    <bo-icon icon="home" cursor="cursor-auto" />
    <bo-icon icon="home" cursor="cursor-pointer" />
    <bo-icon icon="home" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## Custom colors

Use `customColor` to set a color that isn't one of the variants. You can use a color name, a hex value, an `rgb()`, `rgba()`, or `oklch()` value, or a CSS variable.

<ExampleFrame :code="customColorsExample">
  <div class="flex gap-4">
    <bo-icon icon="home" custom-color="violet" />
    <bo-icon icon="home" custom-color="#ff0000" />
    <bo-icon icon="home" custom-color="oklch(79.5% 0.184 86.047)" />
    <bo-icon icon="home" custom-color="rgba(255, 0, 0, 0.5)" />
  </div>
</ExampleFrame>

## Register an icon

Use `registerIcons` to replace an icon, or to make an icon available when you import from the [`slim` entry](/en/guide/getting-started#ship-only-the-icons-you-use). The icon changes everywhere a component renders it.

```ts
import { registerIcons } from '@mrksbnc/bamboo-vue';

registerIcons({
	check:
		'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor"><path d="M4 12l5 5L20 6" /></svg>',
});
```

Components render the source as HTML, so register only SVG that you trust.

## API reference

### Props

| Prop          | Type                     | Default       | Description                                                                                                          |
| ------------- | ------------------------ | ------------- | -------------------------------------------------------------------------------------------------------------------- |
| `id`          | `string`                 | Autogenerated | The ID of the element.                                                                                               |
| `dataTestId`  | `string`                 | Autogenerated | The `data-testid` attribute of the element.                                                                          |
| `icon`        | `Icon`                   | -             | Required. The name of the icon to show.                                                                              |
| `size`        | `BoIconSize`             | `default`     | The size of the icon, as a size name or a number of pixels.                                                          |
| `variant`     | `BoIconVariant`          | `current`     | The color of the icon.                                                                                               |
| `customColor` | `string`                 | -             | A CSS color that overrides `variant`.                                                                                |
| `cursor`      | `BoCursor`               | -             | The cursor that appears over the icon. If you don't set it, the icon uses the cursor of its parent.                  |
| `title`       | `string`                 | -             | The tooltip text of the icon. If you don't set `ariaLabel`, the title is also the accessible name.                   |
| `ariaLabel`   | `string`                 | -             | The accessible name of the icon. If you set it, the icon isn't decorative.                                           |
| `role`        | `HTMLAttributes['role']` | `img`         | The role of an icon that isn't decorative.                                                                           |
| `decorative`  | `boolean`                | -             | If `true`, hides the icon from assistive technologies. The default is `true`, unless you set `title` or `ariaLabel`. |

## Available icons

The Bamboo icon set includes the following icons:

<div class="vp-raw flex flex-col gap-4">
  <div class="flex pb-3 border-b border-bo-border">
    <bo-input v-model="searchString" class="max-w-xs" placeholder="Search icons" aria-label="Search icons" />
  </div>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2">
    <div v-for="icon in filteredIconNames" :key="icon" class="flex flex-col gap-2 items-center border border-bo-border rounded-md px-4 pt-4">
      <bo-icon :icon="icon" size="xl"/>
      <p class="font-semibold text-xs cursor-default">{{ icon }}</p>
    </div>
  </div>
</div>
