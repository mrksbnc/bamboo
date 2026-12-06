---
title: Tooltip
description: Add brief context to an interactive element.
category: overlay
tags: [tooltip, overlay, help]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoSwitch, BoTooltip } from '@mrksbnc/bamboo-vue';

const tipVisible = ref(false);

const basicExample = `<bo-tooltip content="More information">
  <bo-button>Hover or focus</bo-button>
</bo-tooltip>`;
const placementExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="Shown above" placement="top">
    <bo-button kind="outline">Top</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown on the right" placement="right">
    <bo-button kind="outline">Right</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown below" placement="bottom">
    <bo-button kind="outline">Bottom</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown on the left" placement="left">
    <bo-button kind="outline">Left</bo-button>
  </bo-tooltip>
</div>`;
const arrowExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="No arrow" :arrow="false">
    <bo-button kind="outline">Without arrow</bo-button>
  </bo-tooltip>
  <bo-tooltip content="16px from the trigger" :offset="16">
    <bo-button kind="outline">Larger offset</bo-button>
  </bo-tooltip>
</div>`;
const contentExample = `<bo-tooltip>
  <bo-button kind="outline">Save</bo-button>
  <template #content>
    <span class="flex items-center gap-2">
      Save changes
      <span class="opacity-70">Ctrl+S</span>
    </span>
  </template>
</bo-tooltip>`;
const triggerExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="Opens on click" trigger="click">
    <bo-button kind="outline">Click</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Opens on focus" trigger="focus">
    <bo-button kind="outline">Focus</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Opens without a delay" :show-delay="0" :hide-delay="0">
    <bo-button kind="outline">Instant</bo-button>
  </bo-tooltip>
</div>`;
const manualExample = `<div class="flex items-center gap-6">
  <bo-tooltip content="Controlled by the switch" trigger="manual" :visible="tipVisible">
    <bo-button kind="outline">Manual</bo-button>
  </bo-tooltip>
  <bo-switch v-model="tipVisible" label="Show the tooltip" />
</div>`;
</script>

# Tooltip

Use `bo-tooltip` for brief, non-interactive context attached to a control.

## Basic usage

Wrap the trigger in `bo-tooltip` and set `content`. The tooltip opens 100 ms after the pointer enters the trigger or the trigger receives focus.

<ExampleFrame :code="basicExample">
  <bo-tooltip content="More information">
    <bo-button>Hover or focus</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Placement

Use one of the side and alignment placements. The default placement is `top`. On the top and bottom sides, `start` and `end` follow the text direction, so they mirror in right-to-left text.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Shown above" placement="top">
      <bo-button kind="outline">Top</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown on the right" placement="right">
      <bo-button kind="outline">Right</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown below" placement="bottom">
      <bo-button kind="outline">Bottom</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown on the left" placement="left">
      <bo-button kind="outline">Left</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Arrow and offset

The arrow points at the trigger. Set `:arrow="false"` to hide it. `offset` sets the gap between the trigger and the tooltip in pixels, and defaults to 10.

<ExampleFrame :code="arrowExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="No arrow" :arrow="false">
      <bo-button kind="outline">Without arrow</bo-button>
    </bo-tooltip>
    <bo-tooltip content="16px from the trigger" :offset="16">
      <bo-button kind="outline">Larger offset</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Rich content

Use the `content` slot for formatted text, such as an action with its keyboard shortcut. Keep the content short and non-interactive, because the tooltip closes when focus leaves its trigger.

<ExampleFrame :code="contentExample">
  <bo-tooltip>
    <bo-button kind="outline">Save</bo-button>
    <template #content>
      <span class="flex items-center gap-2">
        Save changes
        <span class="opacity-70">Ctrl+S</span>
      </span>
    </template>
  </bo-tooltip>
</ExampleFrame>

## Triggers and delays

The default trigger is `hover`, which also opens the tooltip on focus. `focus` opens it on focus only, and `click` toggles it on each click. `show-delay` and `hide-delay` are measured in milliseconds, and both default to 100.

<ExampleFrame :code="triggerExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Opens on click" trigger="click">
      <bo-button kind="outline">Click</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Opens on focus" trigger="focus">
      <bo-button kind="outline">Focus</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Opens without a delay" :show-delay="0" :hide-delay="0">
      <bo-button kind="outline">Instant</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Manual trigger

Set `trigger="manual"` and bind `visible` to open and close the tooltip from your own state, for example to point out a control during onboarding. Pointer, focus, click, and <kbd>Escape</kbd> don't change a manual tooltip.

<ExampleFrame :code="manualExample">
  <div class="flex items-center gap-6">
    <bo-tooltip content="Controlled by the switch" trigger="manual" :visible="tipVisible">
      <bo-button kind="outline">Manual</bo-button>
    </bo-tooltip>
    <bo-switch v-model="tipVisible" label="Show the tooltip" />
  </div>
</ExampleFrame>

## Accessibility

- A tooltip with the default trigger opens on hover and on keyboard focus. Don't put essential information in it.
- The tooltip stays open while the pointer is over it, and <kbd>Escape</kbd> closes it.
- While it's open, the tooltip adds its id to the `aria-describedby` of its trigger. Ids that you set yourself stay.

## API reference

| Prop / event / slot       | Type                                | Default       | Description                           |
| ------------------------- | ----------------------------------- | ------------- | ------------------------------------- |
| `id` / `dataTestId`       | `string`                            | Autogenerated | Tooltip attributes.                   |
| `content`                 | `string`                            | -             | Plain tooltip content.                |
| `placement`               | `BoTooltipPlacement`                | `top`         | Position beside the trigger.          |
| `trigger`                 | `hover \| focus \| click \| manual` | `hover`       | Visibility trigger.                   |
| `visible`                 | `boolean`                           | `false`       | Visibility for a manual trigger.      |
| `disabled`                | `boolean`                           | `false`       | Prevents showing the tooltip.         |
| `showDelay` / `hideDelay` | `number`                            | `100`         | Show and hide delays in milliseconds. |
| `offset`                  | `number`                            | `10`          | Gap from the trigger.                 |
| `arrow`                   | `boolean`                           | `true`        | Shows the pointing arrow.             |
| `role`                    | `HTMLAttributes['role']`            | `tooltip`     | Tooltip semantics.                    |
| `show` / `hide`           | event                               | -             | Emitted when visibility changes.      |
| `default`                 | slot                                | -             | Interactive trigger content.          |
| `content`                 | slot                                | -             | Rich content beside the string prop.  |
