---
title: Resizable
description: A two-panel layout with a keyboard and pointer resize handle.
category: layout
tags:
  - resizable
  - layout
  - panels
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoResizable, BoResizableHandle, BoResizablePanel } from '@mrksbnc/bamboo-vue';

const horizontalExample = `<bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border">
  <bo-resizable-panel :default-size="35" :min-size="20">
    <div class="p-4">Navigation</div>
  </bo-resizable-panel>
  <bo-resizable-handle />
  <bo-resizable-panel :default-size="65" :min-size="30">
    <div class="p-4">Main content</div>
  </bo-resizable-panel>
</bo-resizable>`;
const verticalExample = `<bo-resizable direction="vertical" class="min-h-64 w-full rounded-lg border border-bo-border">
  <bo-resizable-panel :default-size="60"><div class="p-4">Preview</div></bo-resizable-panel>
  <bo-resizable-handle />
  <bo-resizable-panel :default-size="40"><div class="p-4">Details</div></bo-resizable-panel>
</bo-resizable>`;
const gripExample = `<bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border">
  <bo-resizable-panel :default-size="50">
    <div class="p-4">Left</div>
  </bo-resizable-panel>
  <bo-resizable-handle with-handle aria-label="Resize the panels" />
  <bo-resizable-panel :default-size="50">
    <div class="p-4">Right</div>
  </bo-resizable-panel>
</bo-resizable>`;
</script>

# Resizable

`bo-resizable` lays out panels with a handle between each pair. Drag the handle or focus it and use the arrow keys, Home, and End. Panel sizes are percentages.

## Horizontal panels

<ExampleFrame :code="horizontalExample">
  <bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border"><bo-resizable-panel :default-size="35" :min-size="20"><div class="p-4">Navigation</div></bo-resizable-panel><bo-resizable-handle /><bo-resizable-panel :default-size="65" :min-size="30"><div class="p-4">Main content</div></bo-resizable-panel></bo-resizable>
</ExampleFrame>

## Vertical panels

<ExampleFrame :code="verticalExample">
  <bo-resizable direction="vertical" class="min-h-64 w-full rounded-lg border border-bo-border"><bo-resizable-panel :default-size="60"><div class="p-4">Preview</div></bo-resizable-panel><bo-resizable-handle /><bo-resizable-panel :default-size="40"><div class="p-4">Details</div></bo-resizable-panel></bo-resizable>
</ExampleFrame>

## Grip

Set `withHandle` to show a grip on the handle.

<ExampleFrame :code="gripExample">
  <bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border">
    <bo-resizable-panel :default-size="50">
      <div class="p-4">Left</div>
    </bo-resizable-panel>
    <bo-resizable-handle with-handle aria-label="Resize the panels" />
    <bo-resizable-panel :default-size="50">
      <div class="p-4">Right</div>
    </bo-resizable-panel>
  </bo-resizable>
</ExampleFrame>

## Accessibility

- The handle has `role="separator"`, and it's focusable. Give it a name with `aria-label`.
- The arrow keys resize by a fixed step, and <kbd>Home</kbd> and <kbd>End</kbd> move to the limits. In a right-to-left layout, the left and right arrow keys swap.
- A handle resizes the panel before it and the panel after it. The other panels keep their size.

## API reference

| Component / prop    | Type                         | Default      | Description                               |
| ------------------- | ---------------------------- | ------------ | ----------------------------------------- |
| `BoResizable`       | component                    | -            | Panel group and direction context.        |
| `direction`         | `'horizontal' \| 'vertical'` | `horizontal` | Main axis for panels and handle movement. |
| `role`              | `HTMLAttributes['role']`     | `group`      | Group role.                               |
| `BoResizablePanel`  | component                    | -            | Panel with percentage sizing.             |
| `defaultSize`       | `number`                     | `50`         | Initial percentage size.                  |
| `minSize`           | `number`                     | `10`         | Minimum percentage size.                  |
| `BoResizableHandle` | component                    | -            | Separator handle between panels.          |
| `withHandle`        | `boolean`                    | `false`      | If `true`, the handle shows a grip.       |

A handle keeps both panels at or above their `minSize`, and it reports the size of the panel before it and the limits as separator values.
