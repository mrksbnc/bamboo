---
title: Hover card
description: Show a preview when someone points at or focuses a trigger.
category: overlay
tags:
  - hover card
  - overlay
  - preview
outline: deep
---

<script setup lang="ts">
import { BoButton, BoHoverCard, BoHoverCardContent, BoHoverCardTrigger } from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const open = ref(false);

const basicExample = `<bo-hover-card>
  <bo-hover-card-trigger>
    <bo-button kind="link">@bamboo</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>
    <p class="font-semibold">Bamboo</p>
    <p class="text-sm">A typed component library for Vue.</p>
  </bo-hover-card-content>
</bo-hover-card>`;

const placementExample = `<bo-hover-card placement="top">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Top</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Shown above the trigger.</bo-hover-card-content>
</bo-hover-card>

<bo-hover-card placement="right" :offset="12">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Right</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Shown 12 px from the trigger.</bo-hover-card-content>
</bo-hover-card>`;

const delayExample = `<bo-hover-card :open-delay="100" :close-delay="100">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Open quickly</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Opens after 100 ms.</bo-hover-card-content>
</bo-hover-card>`;

const controlledExample = `<bo-hover-card v-model:open="open">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">{{ open ? 'Open' : 'Closed' }}</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>The label follows the open state.</bo-hover-card-content>
</bo-hover-card>`;
</script>

# Hover card

Use `bo-hover-card` to preview what is behind a link, for example a profile or a file. The content opens after a delay when someone points at the trigger or moves focus to it.

Don't put information or actions in a hover card that aren't available elsewhere. People on touch devices might never see it. For content that opens on click, use [Popover](./popover). For a short text label, use [Tooltip](./tooltip).

## Basic usage

Wrap the trigger and the content in `bo-hover-card`. Put a focusable element, such as a link or a button, in the trigger.

<ExampleFrame :code="basicExample">
  <bo-hover-card>
    <bo-hover-card-trigger>
      <bo-button kind="link">@bamboo</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>
      <p class="font-semibold">Bamboo</p>
      <p class="text-sm">A typed component library for Vue.</p>
    </bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Placement

Set `placement` to choose the side, and `offset` to set the gap in pixels. The content moves with the trigger when the page scrolls or resizes. It doesn't flip to another side when there isn't enough space.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap gap-3">
    <bo-hover-card placement="top">
      <bo-hover-card-trigger>
        <bo-button kind="outline" variant="secondary">Top</bo-button>
      </bo-hover-card-trigger>
      <bo-hover-card-content>Shown above the trigger.</bo-hover-card-content>
    </bo-hover-card>
    <bo-hover-card placement="right" :offset="12">
      <bo-hover-card-trigger>
        <bo-button kind="outline" variant="secondary">Right</bo-button>
      </bo-hover-card-trigger>
      <bo-hover-card-content>Shown 12 px from the trigger.</bo-hover-card-content>
    </bo-hover-card>
  </div>
</ExampleFrame>

## Delays

`openDelay` and `closeDelay` are in milliseconds. The close delay gives people time to move the pointer from the trigger to the content.

<ExampleFrame :code="delayExample">
  <bo-hover-card :open-delay="100" :close-delay="100">
    <bo-hover-card-trigger>
      <bo-button kind="outline" variant="secondary">Open quickly</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>Opens after 100 ms.</bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Control the open state

Bind `v-model:open` to read or change the open state.

<ExampleFrame :code="controlledExample">
  <bo-hover-card v-model:open="open">
    <bo-hover-card-trigger>
      <bo-button kind="outline" variant="secondary">{{ open ? 'Open' : 'Closed' }}</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>The label follows the open state.</bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Accessibility

- Focus on the trigger opens the content, and moving focus away closes it. <kbd>Escape</kbd> closes it at once.
- Focus doesn't move into the content. Keep links and buttons out of it.
- The content has `role="dialog"` by default and no accessible name. Set a different `role` on `bo-hover-card-content` if another role describes your content better.

## API reference

### BoHoverCard props

| Prop         | Type                 | Default  | Description                                      |
| ------------ | -------------------- | -------- | ------------------------------------------------ |
| `open`       | `boolean`            | `false`  | Visibility, used by `v-model:open`.              |
| `placement`  | `BoPopoverPlacement` | `bottom` | One of twelve positions relative to the trigger. |
| `offset`     | `number`             | `4`      | Gap from the trigger in pixels.                  |
| `openDelay`  | `number`             | `700`    | Milliseconds before the content opens.           |
| `closeDelay` | `number`             | `300`    | Milliseconds before the content closes.          |

### BoHoverCardContent props

| Prop         | Type                     | Default       | Description                          |
| ------------ | ------------------------ | ------------- | ------------------------------------ |
| `id`         | `string`                 | Autogenerated | Content id.                          |
| `dataTestId` | `string`                 | Autogenerated | Test id attribute.                   |
| `placement`  | `BoPopoverPlacement`     | Inherited     | Overrides the placement of the root. |
| `offset`     | `number`                 | Inherited     | Overrides the offset of the root.    |
| `role`       | `HTMLAttributes['role']` | `dialog`      | Role of the content surface.         |

### Events

| Event         | Payload   | Description                            |
| ------------- | --------- | -------------------------------------- |
| `update:open` | `boolean` | Emitted by the root on open and close. |

### Slots

| Component            | Slot      | Description                  |
| -------------------- | --------- | ---------------------------- |
| `BoHoverCard`        | `default` | The trigger and the content. |
| `BoHoverCardTrigger` | `default` | A focusable element.         |
| `BoHoverCardContent` | `default` | The preview content.         |
