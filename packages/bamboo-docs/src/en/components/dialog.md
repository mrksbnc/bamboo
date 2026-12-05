---
title: Dialog
description: A modal overlay for focused content, forms, and actions.
category: overlay
tags:
  - dialog
  - modal
  - overlay
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDialog } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const sizedOpen = ref(false);
const selectedSize = ref<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default');
const customOpen = ref(false);
const behaviorOpen = ref(false);
const infoOpen = ref(false);
const warningOpen = ref(false);
const variantOpen = ref(false);
const variantResult = ref('No decision yet');

const basicExample = `<bo-button size="sm" @click="open = true">Open dialog</bo-button>
<bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
  <p>Dialog body content.</p>
  <template #footer>
    <bo-button size="sm" variant="secondary" @click="open = false">Cancel</bo-button>
    <bo-button size="sm" @click="open = false">Save</bo-button>
  </template>
</bo-dialog>`;

const sizesExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
  <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
  <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
</div>
<bo-dialog v-model:open="sizedOpen" :size="selectedSize" title="Dialog size">
  <p>The panel size follows the selected button.</p>
</bo-dialog>`;

const slotsExample = `<bo-button size="sm" kind="outline" @click="customOpen = true">Custom slots</bo-button>
<bo-dialog v-model:open="customOpen" :show-close="false">
  <template #header>
    <div class="font-semibold">Custom header</div>
  </template>
  <p>Use the slots when generated title content is not enough.</p>
  <template #footer>
    <bo-button size="sm" @click="customOpen = false">Close</bo-button>
  </template>
</bo-dialog>`;

const behaviorExample = `<bo-button size="sm" kind="outline" @click="behaviorOpen = true">Review changes</bo-button>
<bo-dialog
  v-model:open="behaviorOpen"
  title="Review changes"
  :close-on-backdrop="false"
  :close-on-escape="false"
>
  <p>Close this dialog with its explicit action.</p>
  <template #footer>
    <bo-button size="sm" @click="behaviorOpen = false">Close</bo-button>
  </template>
</bo-dialog>`;

const variantExample = `<div class="grid justify-items-start gap-3">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" kind="outline" variant="primary" @click="infoOpen = true">Info</bo-button>
    <bo-button size="sm" kind="outline" variant="warning" @click="warningOpen = true">
      Warning
    </bo-button>
    <bo-button size="sm" kind="outline" variant="destructive" @click="variantOpen = true">
      Destructive
    </bo-button>
  </div>
  <bo-dialog v-model:open="infoOpen" variant="info" title="Information">
    <p>Your profile is visible to your team.</p>
  </bo-dialog>
  <bo-dialog v-model:open="warningOpen" variant="warning" title="Review changes">
    <p>These changes affect the next deployment.</p>
  </bo-dialog>
  <bo-dialog
    v-model:open="variantOpen"
    variant="destructive"
    role="alertdialog"
    title="Delete project?"
    description="This action cannot be undone."
  >
    <p>The project and its data will be permanently removed.</p>
    <template #footer>
      <bo-button
        size="sm"
        variant="secondary"
        @click="variantOpen = false; variantResult = 'Deletion cancelled'"
      >
        Cancel
      </bo-button>
      <bo-button
        size="sm"
        variant="destructive"
        @click="variantOpen = false; variantResult = 'Project deletion confirmed'"
      >
        Delete project
      </bo-button>
    </template>
  </bo-dialog>
  <span class="text-sm text-bo-muted-foreground">{{ variantResult }}</span>
</div>`;
</script>

# Dialog

`bo-dialog` shows focused content, a form or a decision in a window above the page. It teleports the panel to `body` and dims the page behind it. While the dialog is open, it locks the page scroll, keeps keyboard focus inside the panel and closes when you press Escape. When it closes, focus returns to the element that opened it.

## Basic usage

Control the dialog with `v-model:open`. The `title` and `description` props render the standard header. The default slot is the body, and the `footer` slot holds the actions. The header, body and footer are separated by a 16px gap.

<ExampleFrame :code="basicExample">
  <bo-button size="sm" @click="open = true">Open dialog</bo-button>
  <bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
    <p>Dialog body content.</p>
    <template #footer>
      <bo-button size="sm" variant="secondary" @click="open = false">Cancel</bo-button>
      <bo-button size="sm" @click="open = false">Save</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Variants and confirmation

The `default` variant is a neutral surface. The `info`, `warning` and `destructive` variants tint the border and add an icon before the title; `destructive` also colours the title. Variants don't add or trigger actions, so put the decision buttons in the `footer` slot. If the user must confirm or cancel a consequential action, set `role="alertdialog"`, or use [`bo-alert-dialog`](./alert-dialog).

<ExampleFrame :code="variantExample">
  <div class="grid justify-items-start gap-3">
    <div class="flex flex-wrap gap-2">
      <bo-button size="sm" kind="outline" variant="primary" @click="infoOpen = true">Info</bo-button>
      <bo-button size="sm" kind="outline" variant="warning" @click="warningOpen = true">Warning</bo-button>
      <bo-button size="sm" kind="outline" variant="destructive" @click="variantOpen = true">Destructive</bo-button>
    </div>
    <bo-dialog v-model:open="infoOpen" variant="info" title="Information">
      <p>Your profile is visible to your team.</p>
    </bo-dialog>
    <bo-dialog v-model:open="warningOpen" variant="warning" title="Review changes">
      <p>These changes affect the next deployment.</p>
    </bo-dialog>
    <bo-dialog
      v-model:open="variantOpen"
      variant="destructive"
      role="alertdialog"
      title="Delete project?"
      description="This action cannot be undone."
    >
      <p>The project and its data will be permanently removed.</p>
      <template #footer>
        <bo-button size="sm" variant="secondary" @click="variantOpen = false; variantResult = 'Deletion cancelled'">Cancel</bo-button>
        <bo-button size="sm" variant="destructive" @click="variantOpen = false; variantResult = 'Project deletion confirmed'">Delete project</bo-button>
      </template>
    </bo-dialog>
    <span class="text-sm text-bo-muted-foreground">{{ variantResult }}</span>
  </div>
</ExampleFrame>

## Sizes

The `size` prop sets the maximum width of the panel from the `sm` breakpoint up: `sm` is 384px, `default` is 512px, `lg` is 672px, `xl` is 896px and `full` fills the screen minus a 16px margin. Below the `sm` breakpoint, every size fills the screen minus the margin. If the content is taller than the screen, the body scrolls and the header and footer stay visible.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
    <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
    <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
  </div>
  <bo-dialog v-model:open="sizedOpen" :size="selectedSize" title="Dialog size">
    <p>The panel size follows the selected button.</p>
  </bo-dialog>
</ExampleFrame>

## Header and footer slots

The `header` slot replaces the generated title and icon. If you also set `description`, the description still renders below the slot content. The dialog renders the footer only when you provide the `footer` slot. If you hide the close button, give the user another clear way to close the dialog.

<ExampleFrame :code="slotsExample">
  <bo-button size="sm" kind="outline" @click="customOpen = true">Custom slots</bo-button>
  <bo-dialog v-model:open="customOpen" :show-close="false">
    <template #header>
      <div class="font-semibold">Custom header</div>
    </template>
    <p>Use the slots when generated title content is not enough.</p>
    <template #footer>
      <bo-button size="sm" @click="customOpen = false">Close</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Closing behavior

The close button, a click on the backdrop and the Escape key close the dialog by default. If the user must finish an explicit flow, set `closeOnBackdrop` or `closeOnEscape` to `false`. The close button stays available unless you set `showClose` to `false`.

<ExampleFrame :code="behaviorExample">
  <bo-button size="sm" kind="outline" @click="behaviorOpen = true">Review changes</bo-button>
  <bo-dialog
    v-model:open="behaviorOpen"
    title="Review changes"
    :close-on-backdrop="false"
    :close-on-escape="false"
  >
    <p>Close this dialog with its explicit action.</p>
    <template #footer>
      <bo-button size="sm" @click="behaviorOpen = false">Close</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Accessibility

- The panel has `role="dialog"` and `aria-modal="true"`. If you set `title` or `description`, the panel references them with `aria-labelledby` and `aria-describedby`.
- If a custom header replaces the title, set `ariaLabel` or `ariaLabelledBy` so the dialog keeps an accessible name.
- When the dialog opens, focus moves to the panel. Tab and Shift+Tab cycle through the focusable elements inside the panel and never reach the page behind it.
- When the dialog closes, focus returns to the element that had focus before it opened.
- If you open a second overlay on top of the dialog, only the top overlay handles Escape and Tab, and the page stays locked until both close.

## Usage guidance

- Use a dialog for focused work that isn't a confirmation step. For confirmations, use [`bo-alert-dialog`](./alert-dialog).
- Keep the primary action in the footer and make cancelling easy to find.
- Don't turn off both backdrop and Escape dismissal unless the flow requires an explicit decision.
- Keep the title short.

## API reference

### Props

| Prop              | Type                                 | Default       | Description                                                                                |
| ----------------- | ------------------------------------ | ------------- | ------------------------------------------------------------------------------------------ |
| `id`              | `string`                             | Autogenerated | The id of the dialog panel.                                                                |
| `dataTestId`      | `string`                             | Autogenerated | The `data-testid` of the dialog panel.                                                     |
| `open`            | `boolean`                            | `false`       | If `true`, the dialog is open. Use it with `v-model:open`.                                 |
| `title`           | `string`                             | -             | The title in the generated header.                                                         |
| `description`     | `string`                             | -             | The description below the title.                                                           |
| `size`            | `BoDialogSize`                       | `default`     | The maximum width of the panel: `sm`, `default`, `lg`, `xl` or `full`.                     |
| `variant`         | `BoDialogVariant`                    | `default`     | The visual emphasis: `default`, `info`, `warning` or `destructive`.                        |
| `closeOnBackdrop` | `boolean`                            | `true`        | If `true`, a click on the backdrop closes the dialog.                                      |
| `closeOnEscape`   | `boolean`                            | `true`        | If `true`, pressing Escape closes the dialog.                                              |
| `showClose`       | `boolean`                            | `true`        | If `true`, the dialog shows a close button in its top-right corner.                        |
| `closeAriaLabel`  | `string`                             | `Close`       | The accessible name of the close button.                                                   |
| `role`            | `HTMLAttributes['role']`             | `dialog`      | The ARIA role of the panel.                                                                |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -             | The accessible name of the panel, if no visible title labels it.                           |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -             | The id of the element that labels the panel. It overrides the generated title id.          |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -             | The id of the element that describes the panel. It overrides the generated description id. |

### Events

| Event         | Payload   | Description                                  |
| ------------- | --------- | -------------------------------------------- |
| `update:open` | `boolean` | The dialog emits it when it opens or closes. |
| `close`       | -         | The dialog emits it when it closes.          |

### Slots

| Name      | Description                                     |
| --------- | ----------------------------------------------- |
| `default` | The body of the dialog.                         |
| `header`  | The content that replaces the generated title.  |
| `footer`  | The footer content, usually the action buttons. |
