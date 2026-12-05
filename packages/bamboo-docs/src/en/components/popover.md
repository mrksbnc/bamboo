---
title: Popover
description: Position arbitrary content beside a trigger.
category: overlay
tags:
  - popover
  - overlay
  - positioning
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const scrollOpen = ref(false);
const parentOpen = ref(false);
const childOpen = ref(false);

const basicExample = `<bo-popover v-model:open="open">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Show details</bo-popover-trigger>
  </template>
  <bo-popover-content>
    <p class="max-w-xs">Content is positioned against the trigger.</p>
  </bo-popover-content>
</bo-popover>`;

const placementExample = `<bo-popover placement="top-start" :offset="12">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Top start</bo-popover-trigger>
  </template>
  <bo-popover-content>Additional actions</bo-popover-content>
</bo-popover>`;

const scrollExample = `<div class="h-48 overflow-y-auto">
  <div class="h-96 pt-32">
    <bo-popover v-model:open="scrollOpen">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Scroll around this trigger</bo-popover-trigger>
      </template>
      <bo-popover-content>
        <p>The content follows the trigger while its scroll container moves.</p>
      </bo-popover-content>
    </bo-popover>
  </div>
</div>`;

const nestedExample = `<bo-popover v-model:open="parentOpen">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open parent</bo-popover-trigger>
  </template>
  <bo-popover-content>
    <p>Parent content</p>
    <bo-popover v-model:open="childOpen" placement="right-start">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open nested content</bo-popover-trigger>
      </template>
      <bo-popover-content>Nested content</bo-popover-content>
    </bo-popover>
  </bo-popover-content>
</bo-popover>`;
</script>

# Popover

Use `bo-popover` for short interactive content that should remain associated with a trigger. Unlike a dialog, it is positioned beside the trigger and does not lock page scrolling. Unlike a dropdown, its content can contain arbitrary layout and controls.

## Basic usage

Use `bo-popover-trigger` in the root `trigger` slot and `bo-popover-content` in the default slot. The root owns the open state and positioning context. `bo-popover-trigger` renders a button without styles of its own, so give it classes or content that show it can be clicked.

<ExampleFrame :code="basicExample">
  <bo-popover v-model:open="open">
    <template #trigger>
      <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Show details</bo-popover-trigger>
    </template>
    <bo-popover-content>
      <p class="max-w-xs">Content is positioned against the trigger.</p>
    </bo-popover-content>
  </bo-popover>
</ExampleFrame>

## Trigger and content

`bo-popover-trigger` renders a button and toggles the root state. `bo-popover-content` teleports its surface to `body`, adds the configured role, and includes a decorative arrow. Put forms, links, or other interactive content inside the content slot as needed.

## Placement and offset

The root supports twelve placements: `top`, `top-start`, `top-end`, `bottom`, `bottom-start`, `bottom-end`, `left`, `left-start`, `left-end`, `right`, `right-start`, and `right-end`. `offset` is the gap from the trigger in pixels. Content can override `placement` or `offset` for one surface.

On the top and bottom sides, `start` and `end` follow the text direction: in right-to-left text, `bottom-start` lines the content up with the right edge of the trigger. The `left` and `right` sides keep their physical side in both directions.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-popover placement="top-start" :offset="12">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Top start</bo-popover-trigger>
      </template>
      <bo-popover-content>Additional actions</bo-popover-content>
    </bo-popover>
    <bo-popover placement="right-end">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Right end</bo-popover-trigger>
      </template>
      <bo-popover-content>Aligned to the trigger end.</bo-popover-content>
    </bo-popover>
  </div>
</ExampleFrame>

## Scroll anchoring

Popover content is positioned against the trigger and recalculated after opening, on resize, and while the window or an ancestor scrolls. This keeps teleported content anchored to a moving trigger.

<ExampleFrame :code="scrollExample">
  <div class="h-48 max-w-md overflow-y-auto rounded-md border border-bo-border p-4">
    <div class="h-96 pt-32">
      <bo-popover v-model:open="scrollOpen">
        <template #trigger>
          <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Scroll around this trigger</bo-popover-trigger>
        </template>
        <bo-popover-content>
          <p>The content follows the trigger while its scroll container moves.</p>
        </bo-popover-content>
      </bo-popover>
    </div>
  </div>
</ExampleFrame>

## Nested content

A popover can contain another popover. Give nested content an explicit placement when the default position would overlap the parent surface, and keep nested actions short.

<ExampleFrame :code="nestedExample">
  <bo-popover v-model:open="parentOpen">
    <template #trigger>
      <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open parent</bo-popover-trigger>
    </template>
    <bo-popover-content>
      <p>Parent content</p>
      <bo-popover v-model:open="childOpen" placement="right-start">
        <template #trigger>
          <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open nested content</bo-popover-trigger>
        </template>
        <bo-popover-content>Nested content</bo-popover-content>
      </bo-popover>
    </bo-popover-content>
  </bo-popover>
</ExampleFrame>

## Closing behavior

Outside pointer interaction and Escape close the popover by default. Set `closeOnOutside` or `closeOnEscape` to `false` when the surrounding interaction requires the surface to stay open. The root emits `update:open` through `v-model:open`.

## Usage guidance

- Keep popover content brief enough to scan without leaving the current context.
- Use a dialog for a blocking workflow and a dropdown for a command list.
- Provide a clear trigger label and ensure interactive content remains keyboard reachable.
- Use `role="dialog"` for general content and choose a more specific role only when the content semantics require it.

## Accessibility

- <kbd>Escape</kbd> and a pointer interaction outside close the popover.
- When the popover opens, focus moves to the first focusable element in the content, or to the content itself. When it closes while focus is inside, focus returns to the trigger.
- The trigger names the content. Set `aria-label` or `aria-labelledby` on `bo-popover-content` to use another name.

## API reference

### `BoPopover` props

| Prop             | Type                     | Default       | Description                                 |
| ---------------- | ------------------------ | ------------- | ------------------------------------------- |
| `id`             | `string`                 | Autogenerated | The popover root id.                        |
| `dataTestId`     | `string`                 | Autogenerated | The test id attribute.                      |
| `open`           | `boolean`                | `false`       | Visibility state used by `v-model:open`.    |
| `placement`      | `BoPopoverPlacement`     | `bottom`      | Position relative to the trigger.           |
| `offset`         | `number`                 | `8`           | Gap from the trigger in pixels.             |
| `closeOnOutside` | `boolean`                | `true`        | Closes after a pointer interaction outside. |
| `closeOnEscape`  | `boolean`                | `true`        | Closes when Escape is pressed.              |
| `role`           | `HTMLAttributes['role']` | `dialog`      | Role applied to the content surface.        |

### `BoPopover` events and slots

| Name          | Type      | Description                             |
| ------------- | --------- | --------------------------------------- |
| `update:open` | `boolean` | Emitted when visibility changes.        |
| `trigger`     | slot      | Usually a `BoPopoverTrigger` component. |
| `default`     | slot      | Usually a `BoPopoverContent` component. |

### `BoPopoverTrigger`

| Name      | Type | Description                                          |
| --------- | ---- | ---------------------------------------------------- |
| `default` | slot | Button content. All native attributes are forwarded. |

### `BoPopoverContent` props and slots

| Prop         | Type                     | Default       | Description                                   |
| ------------ | ------------------------ | ------------- | --------------------------------------------- |
| `id`         | `string`                 | Autogenerated | Content id and the trigger's `aria-controls`. |
| `dataTestId` | `string`                 | Autogenerated | The test id attribute.                        |
| `placement`  | `BoPopoverPlacement`     | inherited     | Content-level placement override.             |
| `offset`     | `number`                 | inherited     | Content-level offset override.                |
| `role`       | `HTMLAttributes['role']` | `dialog`      | Role applied to the content surface.          |
| `default`    | slot                     | -             | Popover content.                              |
