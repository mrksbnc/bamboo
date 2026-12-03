---
title: Alert dialog
description: Interrupt the user with an important decision that needs a response.
category: overlay
tags: [alert-dialog, dialog, confirmation, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton, BoIcon } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const result = ref('No decision yet');
const destructiveOpen = ref(false);
const example = `<div class="flex items-center gap-3">
  <bo-button kind="outline" @click="open = true">Show dialog</bo-button>
  <bo-alert-dialog
    v-model:open="open"
    title="Are you absolutely sure?"
    description="This action cannot be undone. This will permanently delete your account."
    @confirm="result = 'Confirmed'"
    @cancel="result = 'Cancelled'"
  />
  <span>{{ result }}</span>
</div>`;
const smallOpen = ref(false);
const smallExample = `<bo-button kind="outline" @click="smallOpen = true">Connect accessory</bo-button>
<bo-alert-dialog
  v-model:open="smallOpen"
  size="sm"
  title="Connect the accessory?"
  description="The accessory can then read the battery level."
  confirm-text="Connect"
/>`;
const mediaOpen = ref(false);
const mediaExample = `<bo-button kind="outline" @click="mediaOpen = true">Share project</bo-button>
<bo-alert-dialog
  v-model:open="mediaOpen"
  title="Share this project?"
  description="Anyone with the link can view the project and make changes."
  confirm-text="Share"
>
  <template #media><bo-icon icon="share" aria-hidden="true" /></template>
</bo-alert-dialog>`;
const destructiveExample = `<bo-button variant="destructive" @click="destructiveOpen = true">Delete project</bo-button>
<bo-alert-dialog
  v-model:open="destructiveOpen"
  variant="destructive"
  title="Delete this project?"
  description="All boards and documents in the project are removed permanently."
  confirm-text="Delete project"
/>`;
</script>

# Alert dialog

`bo-alert-dialog` asks the user to confirm or cancel an important action, such as deleting data. Unlike [`bo-dialog`](./dialog), it doesn't close when the user clicks the backdrop, and by default it doesn't close on Escape, so the user must choose an action. While it's open, it locks the page scroll and keeps keyboard focus inside the panel. When it closes, focus returns to the element that opened it.

## Usage

Control the alert dialog with `v-model:open`. The footer always shows a confirm button and, unless you set `showCancel` to `false`, a cancel button. Both buttons close the dialog; listen to `confirm` and `cancel` to act on the choice.

<ExampleFrame :code="example">
  <div class="flex items-center gap-3">
    <bo-button kind="outline" @click="open = true">Show dialog</bo-button>
    <bo-alert-dialog
      v-model:open="open"
      title="Are you absolutely sure?"
      description="This action cannot be undone. This will permanently delete your account."
      @confirm="result = 'Confirmed'"
      @cancel="result = 'Cancelled'"
    />
    <span>{{ result }}</span>
  </div>
</ExampleFrame>

## Destructive actions

If the action destroys data, set `variant="destructive"`. The title and the confirm button use the destructive colour.

<ExampleFrame :code="destructiveExample">
  <bo-button variant="destructive" @click="destructiveOpen = true">Delete project</bo-button>
  <bo-alert-dialog
    v-model:open="destructiveOpen"
    variant="destructive"
    title="Delete this project?"
    description="All boards and documents in the project are removed permanently."
    confirm-text="Delete project"
  />
</ExampleFrame>

## Small size

For a short question, set `size="sm"`. The panel is narrower, the text is centred, and both buttons have the same width.

<ExampleFrame :code="smallExample">
  <bo-button kind="outline" @click="smallOpen = true">Connect accessory</bo-button>
  <bo-alert-dialog
    v-model:open="smallOpen"
    size="sm"
    title="Connect the accessory?"
    description="The accessory can then read the battery level."
    confirm-text="Connect"
  />
</ExampleFrame>

## Media

Use the `media` slot for an icon or an image. It appears beside the text, and above the text on a narrow screen and in the small size.

<ExampleFrame :code="mediaExample">
  <bo-button kind="outline" @click="mediaOpen = true">Share project</bo-button>
  <bo-alert-dialog
    v-model:open="mediaOpen"
    title="Share this project?"
    description="Anyone with the link can view the project and make changes."
    confirm-text="Share"
  >
    <template #media><bo-icon icon="share" aria-hidden="true" /></template>
  </bo-alert-dialog>
</ExampleFrame>

## Accessibility

- The panel has `role="alertdialog"` and `aria-modal="true"`. The title labels the panel and the description describes it.
- Tab and Shift+Tab cycle through the buttons inside the panel.
- If you set `closeOnEscape` to `true`, Escape cancels the dialog. If you set `showClose` to `true`, the close button cancels it too.

## API

### Props

| Prop              | Type                                 | Default       | Description                                                                                |
| ----------------- | ------------------------------------ | ------------- | ------------------------------------------------------------------------------------------ |
| `id`              | `string`                             | Autogenerated | The id of the alert dialog panel.                                                          |
| `dataTestId`      | `string`                             | Autogenerated | The `data-testid` of the alert dialog panel.                                               |
| `open`            | `boolean`                            | `false`       | If `true`, the alert dialog is open. Use it with `v-model:open`.                           |
| `title`           | `string`                             | -             | The question or statement that the user responds to.                                       |
| `description`     | `string`                             | -             | The consequences of the action.                                                            |
| `confirmText`     | `string`                             | `Continue`    | The label of the confirm button.                                                           |
| `cancelText`      | `string`                             | `Cancel`      | The label of the cancel button.                                                            |
| `showCancel`      | `boolean`                            | `true`        | If `true`, the footer shows a cancel button.                                               |
| `variant`         | `default \| destructive`             | `default`     | The visual emphasis of the title and the confirm button.                                   |
| `size`            | `default \| sm`                      | `default`     | The size of the panel. `sm` is narrower and centres the text.                              |
| `closeOnEscape`   | `boolean`                            | `false`       | If `true`, pressing Escape cancels the alert dialog.                                       |
| `showClose`       | `boolean`                            | `false`       | If `true`, the alert dialog shows a close button that cancels it.                          |
| `closeAriaLabel`  | `string`                             | `Close`       | The accessible name of the close button.                                                   |
| `role`            | `HTMLAttributes['role']`             | `alertdialog` | The ARIA role of the panel.                                                                |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -             | The accessible name of the panel, if no visible title labels it.                           |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -             | The id of the element that labels the panel. It overrides the generated title id.          |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -             | The id of the element that describes the panel. It overrides the generated description id. |

### Events

| Event         | Payload   | Description                                            |
| ------------- | --------- | ------------------------------------------------------ |
| `update:open` | `boolean` | The alert dialog emits it when it opens or closes.     |
| `confirm`     | -         | The alert dialog emits it when the user confirms.      |
| `cancel`      | -         | The alert dialog emits it when the user cancels.       |
| `close`       | -         | The alert dialog emits it after `confirm` or `cancel`. |

### Slots

| Name      | Description                                      |
| --------- | ------------------------------------------------ |
| `default` | Extra content between the header and the footer. |
| `media`   | An icon or an image beside the text.             |
| `header`  | Extra content below the title and description.   |
