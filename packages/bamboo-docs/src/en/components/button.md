---
title: Button
description: Trigger actions with compact, styled controls.
category: form
tags:
  - button
  - action
  - form
  - variants
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton } from '@mrksbnc/bamboo-vue';

const pressed = ref(false);
const buttonVariants = ['primary', 'secondary', 'success', 'warning', 'destructive', 'light', 'dark'] as const;
const buttonKinds = ['default', 'outline', 'ghost', 'link'] as const;

const basicExample = `<bo-button>Save changes</bo-button>`;

const variantsExample = `<div class="flex flex-wrap gap-2">
  <bo-button variant="primary">Primary</bo-button>
  <bo-button variant="secondary">Secondary</bo-button>
  <bo-button variant="success">Success</bo-button>
  <bo-button variant="warning">Warning</bo-button>
  <bo-button variant="destructive">Destructive</bo-button>
  <bo-button variant="light">Light</bo-button>
  <bo-button variant="dark">Dark</bo-button>
</div>`;

const kindsExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="default">Default</bo-button>
  <bo-button kind="outline" variant="secondary">Outline</bo-button>
  <bo-button kind="ghost" variant="secondary">Ghost</bo-button>
  <bo-button kind="link">Link</bo-button>
</div>`;

const outlineExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="outline" variant="secondary">Secondary outline</bo-button>
  <bo-button kind="outline" variant="primary">Primary outline</bo-button>
  <bo-button kind="outline" variant="destructive">Destructive outline</bo-button>
</div>`;

const ghostExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="ghost" variant="secondary">Secondary ghost</bo-button>
  <bo-button kind="ghost" variant="primary">Primary ghost</bo-button>
  <bo-button kind="ghost" variant="destructive">Destructive ghost</bo-button>
</div>`;

const matrixExample = `<div class="w-full overflow-x-auto">
  <div class="min-w-[44rem] space-y-3">
    <div
      v-for="kind in buttonKinds"
      :key="kind"
      class="grid grid-cols-[5rem_1fr] items-center gap-3"
    >
      <span class="text-sm font-medium">{{ kind }}</span>
      <div class="flex flex-wrap gap-2">
        <bo-button
          v-for="variant in buttonVariants"
          :key="\`\${kind}-\${variant}\`"
          :kind="kind"
          :variant="variant"
        >
          {{ variant }}
        </bo-button>
      </div>
    </div>
  </div>
</div>`;

const sizesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-button size="xs">Extra small</bo-button>
  <bo-button size="sm">Small</bo-button>
  <bo-button size="default">Default</bo-button>
  <bo-button size="lg">Large</bo-button>
  <bo-button size="xl">Extra large</bo-button>
</div>`;

const shapesExample = `<div class="flex flex-wrap gap-2">
  <bo-button shape="default">Default radius</bo-button>
  <bo-button shape="pill">Pill</bo-button>
  <bo-button shape="flat">Flat</bo-button>
</div>`;

const statesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-button is-loading>Saving</bo-button>
  <bo-button is-loading loader-type="pulse">Publishing</bo-button>
  <bo-button disabled>Disabled</bo-button>
  <bo-button :aria-disabled="true" title="You need edit access">
    Focusable but unavailable
  </bo-button>
</div>`;

const pressedExample = `<bo-button kind="outline" variant="secondary" :pressed="pressed" @click="pressed = !pressed">
  {{ pressed ? 'Following' : 'Follow' }}
</bo-button>`;

const iconsExample = `<div class="flex flex-wrap gap-2">
  <bo-button prefix-icon="plus">New project</bo-button>
  <bo-button suffix-icon="arrow_right">Continue</bo-button>
  <bo-button kind="outline" variant="secondary" prefix-icon="download" aria-label="Download" />
</div>`;

const layoutExample = `<form class="grid w-full max-w-sm gap-3" @submit.prevent>
  <bo-button full-width>Full width action</bo-button>
  <bo-button type="submit">Submit form</bo-button>
</form>`;

const customColorExample = `<bo-button
  kind="default"
  :custom-color="{ background: '#0f766e', border: '#115e59', text: '#ffffff' }"
>
  Custom color
</bo-button>`;
</script>

# Button

Use `bo-button` for actions, form submission, navigation triggers, and other explicit commands. The `variant` prop sets the color, and the `kind` prop sets the surface.

## Basic usage

A button renders `type="button"` by default, so it doesn't submit a surrounding form unless you set `type="submit"`.

<ExampleFrame :code="basicExample">
  <bo-button>Save changes</bo-button>
</ExampleFrame>

## Outline buttons

Use `kind="outline"` for a button with a visible border on the page background. If you set `variant="secondary"`, you get the neutral outline button that most toolbars and dialogs use. Other variants color the border and text.

<ExampleFrame :code="outlineExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="outline" variant="secondary">Secondary outline</bo-button>
    <bo-button kind="outline" variant="primary">Primary outline</bo-button>
    <bo-button kind="outline" variant="destructive">Destructive outline</bo-button>
  </div>
</ExampleFrame>

## Ghost buttons

Use `kind="ghost"` for low-emphasis actions that show a background only on hover. The `secondary` variant uses the foreground color, which suits icon actions in table rows and close buttons.

<ExampleFrame :code="ghostExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="ghost" variant="secondary">Secondary ghost</bo-button>
    <bo-button kind="ghost" variant="primary">Primary ghost</bo-button>
    <bo-button kind="ghost" variant="destructive">Destructive ghost</bo-button>
  </div>
</ExampleFrame>

## Variants

Variants express the meaning or emphasis of an action. The `light` and `dark` variants keep the same colors in both themes.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button variant="primary">Primary</bo-button>
    <bo-button variant="secondary">Secondary</bo-button>
    <bo-button variant="success">Success</bo-button>
    <bo-button variant="warning">Warning</bo-button>
    <bo-button variant="destructive">Destructive</bo-button>
    <bo-button variant="light">Light</bo-button>
    <bo-button variant="dark">Dark</bo-button>
  </div>
</ExampleFrame>

## Kinds

Kinds change the surface without changing the variant. Every kind has a 1px border, transparent unless the kind draws it, so buttons of different kinds have the same size.

<ExampleFrame :code="kindsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="default">Default</bo-button>
    <bo-button kind="outline" variant="secondary">Outline</bo-button>
    <bo-button kind="ghost" variant="secondary">Ghost</bo-button>
    <bo-button kind="link">Link</bo-button>
  </div>
</ExampleFrame>

## Variant and kind matrix

Every variant works with every kind. Use this matrix to compare the combinations in the light and dark themes.

<ExampleFrame :code="matrixExample" align="start">
  <div class="w-full overflow-x-auto">
    <div class="min-w-[44rem] space-y-3">
      <div v-for="kind in buttonKinds" :key="kind" class="grid grid-cols-[5rem_1fr] items-center gap-3">
        <span class="text-sm font-medium">{{ kind }}</span>
        <div class="flex flex-wrap gap-2">
          <bo-button v-for="variant in buttonVariants" :key="`${kind}-${variant}`" :kind="kind" :variant="variant">
            {{ variant }}
          </bo-button>
        </div>
      </div>
    </div>
  </div>
</ExampleFrame>

## Sizes

The `default` size is 36px tall. Use the smaller sizes for dense toolbars and the larger sizes for prominent actions. A button with an icon uses a smaller inline padding.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button size="xs">Extra small</bo-button>
    <bo-button size="sm">Small</bo-button>
    <bo-button size="default">Default</bo-button>
    <bo-button size="lg">Large</bo-button>
    <bo-button size="xl">Extra large</bo-button>
  </div>
</ExampleFrame>

## Shapes

The `shape` prop sets the corner radius.

<ExampleFrame :code="shapesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button shape="default">Default radius</bo-button>
    <bo-button shape="pill">Pill</bo-button>
    <bo-button shape="flat">Flat</bo-button>
  </div>
</ExampleFrame>

## States

A loading button shows a loader, sets `aria-busy`, and is disabled until loading ends. A `disabled` button can't be focused. If users need to reach an unavailable button, for example to read a tooltip that explains why it's unavailable, set `ariaDisabled` instead: the button stays focusable, looks disabled, and ignores clicks.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button is-loading>Saving</bo-button>
    <bo-button is-loading loader-type="pulse">Publishing</bo-button>
    <bo-button disabled>Disabled</bo-button>
    <bo-button :aria-disabled="true" title="You need edit access">Focusable but unavailable</bo-button>
  </div>
</ExampleFrame>

## Toggle buttons

If you set `pressed`, the button renders `aria-pressed` with that value, so assistive technologies announce it as a toggle button. If you don't set it, `aria-pressed` isn't rendered. While `pressed` is `true`, the button keeps its size and shows the hover colour of its kind. For a toolbar of on and off controls, use [Toggle](./toggle) or [Toggle group](./toggle-group).

<ExampleFrame :code="pressedExample">
  <bo-button kind="outline" variant="secondary" :pressed="pressed" @click="pressed = !pressed">
    {{ pressed ? 'Following' : 'Follow' }}
  </bo-button>
</ExampleFrame>

## Icons

Use `prefixIcon` and `suffixIcon` to show icons around the label. A button without a label renders as a square icon button. Give it an accessible name with `ariaLabel` or `ariaLabelledBy`.

<ExampleFrame :code="iconsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button prefix-icon="plus">New project</bo-button>
    <bo-button suffix-icon="arrow_right">Continue</bo-button>
    <bo-button kind="outline" variant="secondary" prefix-icon="download" aria-label="Download" />
  </div>
</ExampleFrame>

## Layout and custom colors

Use `fullWidth` for form actions. Use `customColor` only when no variant expresses the color you need.

<ExampleFrame :code="layoutExample">
  <form class="grid w-full max-w-sm gap-3" @submit.prevent>
    <bo-button full-width>Full width action</bo-button>
    <bo-button type="submit">Submit form</bo-button>
  </form>
</ExampleFrame>

<ExampleFrame :code="customColorExample">
  <bo-button
    kind="default"
    :custom-color="{ background: '#0f766e', border: '#115e59', text: '#ffffff' }"
  >
    Custom color
  </bo-button>
</ExampleFrame>

## Buttons in a group

Inside a [Button Group](./button-group), buttons join into one control and use the group's `size` and `variant` unless you set their own.

## API reference

### Props

| Prop                        | Type                                                      | Default       | Description                                                                                 |
| --------------------------- | --------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`         | `string`                                                  | Autogenerated | The id and test id of the button.                                                           |
| `variant`                   | `BoButtonVariant`                                         | `primary`     | The color: `primary`, `secondary`, `success`, `warning`, `destructive`, `light`, or `dark`. |
| `kind`                      | `BoButtonKind`                                            | `default`     | The surface: `default`, `outline`, `ghost`, or `link`.                                      |
| `shape`                     | `BoButtonShape`                                           | `default`     | The corner radius: `default`, `pill`, or `flat`.                                            |
| `size`                      | `BoButtonSize`                                            | `default`     | The size: `xs`, `sm`, `default`, `lg`, or `xl`.                                             |
| `disabled`                  | `boolean`                                                 | `false`       | If `true`, the button can't be focused or activated.                                        |
| `ariaDisabled`              | `boolean \| 'true' \| 'false'`                            | -             | If `true`, the button looks disabled and ignores clicks but stays focusable.                |
| `isLoading`                 | `boolean`                                                 | `false`       | If `true`, the button shows a loader, sets `aria-busy`, and is disabled.                    |
| `loaderType`                | `BoLoaderType`                                            | `spinner`     | The loader shown while loading: `spinner` or `pulse`.                                       |
| `pressed`                   | `boolean`                                                 | -             | The pressed state of a toggle button. If you set it, the button renders `aria-pressed`.     |
| `fullWidth`                 | `boolean`                                                 | `false`       | If `true`, the button takes the full width of its container.                                |
| `type`                      | `'button' \| 'submit' \| 'reset'`                         | `button`      | The native button type.                                                                     |
| `name`                      | `string`                                                  | -             | The name submitted with the form.                                                           |
| `prefixIcon` / `suffixIcon` | `Icon`                                                    | -             | The icons before and after the label.                                                       |
| `customColor`               | `{ text?: string; border?: string; background?: string }` | -             | The custom colors of the text, border, and background.                                      |
| `linkVariantWithShadow`     | `boolean`                                                 | `false`       | If `true`, a `link` button has a shadow.                                                    |
| `role`                      | `string`                                                  | -             | The ARIA role. A native button doesn't need one.                                            |
| `ariaLabel`                 | `string`                                                  | -             | The accessible name. Set it on icon-only buttons.                                           |
| `ariaLabelledBy`            | `string`                                                  | -             | The id of the element that labels the button.                                               |
| `ariaDescribedBy`           | `string`                                                  | -             | The ids of the elements that describe the button.                                           |
| `ariaExpanded`              | `boolean \| 'true' \| 'false'`                            | -             | The expanded state of the content the button controls. It's rendered only if you set it.    |
| `ariaHasPopup`              | `boolean \| string`                                       | -             | The type of popup the button opens. It's rendered only if you set it.                       |
| `ariaLive`                  | `'off' \| 'polite' \| 'assertive'`                        | -             | How assistive technologies announce changes to the button's content.                        |
| `tabIndex` / `accessKey`    | `number` / `string`                                       | -             | The tab order and the keyboard shortcut of the button.                                      |

### Slots and events

| Name          | Description                                                          |
| ------------- | -------------------------------------------------------------------- |
| `default`     | The label and other content of the button.                           |
| Native events | `click`, `focus`, `blur`, `keydown`, and other native button events. |
