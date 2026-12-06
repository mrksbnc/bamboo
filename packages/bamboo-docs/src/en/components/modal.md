---
title: Modal
description: A neutral overlay window for your own content, opened from a template or from code.
category: overlay
tags:
  - modal
  - overlay
  - a11y
outline: deep
---

<script setup lang="ts">
import { defineComponent, h, ref } from 'vue';
import { BoButton, BoIcon, BoInput, BoModal, BoModalViewport, useModal } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const sizedOpen = ref(false);
const selectedSize = ref<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default');
const headerOpen = ref(false);
const formOpen = ref(false);
const projectName = ref('Bamboo');
const longOpen = ref(false);
const behaviorOpen = ref(false);

const RenameProject = defineComponent({
	props: { name: { type: String, default: '' } },
	emits: ['close'],
	setup(props, { emit }) {
		const value = ref(props.name);
		return () =>
			h('div', { class: 'flex flex-col gap-4' }, [
				h(BoInput, {
					label: 'Project name',
					modelValue: value.value,
					'onUpdate:modelValue': (next: string) => (value.value = next),
				}),
				h('div', { class: 'flex justify-end gap-2' }, [
					h(BoButton, { size: 'sm', kind: 'outline', onClick: () => emit('close') }, () => 'Cancel'),
					h(BoButton, { size: 'sm', onClick: () => emit('close') }, () => 'Save'),
				]),
			]);
	},
});

const { show, clear } = useModal();

function openRename(): void {
	show({ title: 'Rename project', size: 'sm', content: RenameProject, contentProps: { name: 'Bamboo' } });
}

const basicExample = `<bo-button size="sm" @click="open = true">Open modal</bo-button>
<bo-modal v-model:open="open" title="Project settings">
  <p>Update the name and visibility of this project.</p>
</bo-modal>`;

const sizesExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
  <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
  <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
</div>
<bo-modal v-model:open="sizedOpen" :size="selectedSize" title="Modal size">
  <p>The panel width follows the selected button.</p>
</bo-modal>`;

const headerExample = `<bo-button size="sm" kind="outline" @click="headerOpen = true">Show upload result</bo-button>
<bo-modal v-model:open="headerOpen" size="sm" aria-label="Upload complete">
  <template #header>
    <bo-icon icon="check_circle" variant="success" />
    <strong>Upload complete</strong>
  </template>
  <p>Three files were uploaded to the shared folder.</p>
</bo-modal>`;

const formExample = `<bo-button size="sm" @click="formOpen = true">Edit project</bo-button>
<bo-modal v-model:open="formOpen" title="Edit project">
  <bo-input v-model="projectName" label="Project name" />
  <template #footer>
    <bo-button size="sm" kind="outline" @click="formOpen = false">Cancel</bo-button>
    <bo-button size="sm" @click="formOpen = false">Save changes</bo-button>
  </template>
</bo-modal>`;

const longExample = `<bo-button size="sm" kind="outline" @click="longOpen = true">Read the terms</bo-button>
<bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
  <p v-for="section in 20" :key="section">
    Section {{ section }}. Shared content is visible to the members of your organization.
  </p>
  <template #footer>
    <bo-button size="sm" @click="longOpen = false">Accept</bo-button>
  </template>
</bo-modal>`;

const behaviorExample = `<bo-button size="sm" kind="outline" @click="behaviorOpen = true">Start import</bo-button>
<bo-modal
  v-model:open="behaviorOpen"
  title="Import in progress"
  :close-on-backdrop="false"
  :close-on-escape="false"
  :show-close="false"
>
  <p>Keep this window open until the import finishes.</p>
  <template #footer>
    <bo-button size="sm" @click="behaviorOpen = false">Done</bo-button>
  </template>
</bo-modal>`;

const managedExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="openRename">Rename project</bo-button>
  <bo-button size="sm" kind="outline" @click="clear">Close all modals</bo-button>
</div>
<bo-modal-viewport />`;
</script>

# Modal

`bo-modal` is a neutral window above the page for content that you build yourself: a form, a multi-step flow, a preview or a whole component. It teleports the panel to `body` and dims the page behind it. While the modal is open, it locks the page scroll, keeps keyboard focus inside the panel and closes when you press Escape. When it closes, focus returns to the element that opened it.

You can open a modal from a template with `v-model:open`, or from code with [`useModal`](#open-a-modal-from-code). `useModal` renders a component that you pass to it in the body of the modal, so a table row action or a deeply nested component can open the same window without owning its template.

## Modal or dialog

`bo-modal` and [`bo-dialog`](./dialog) share the overlay behavior, but they solve different problems:

| Feature                | `bo-modal`                                      | `bo-dialog`                                               |
| ---------------------- | ----------------------------------------------- | --------------------------------------------------------- |
| Purpose                | A container for your own content and components | A message or a short task, with a title and a description |
| Header                 | `title`, or any content in the `header` slot    | `title`, `description` and an optional icon               |
| Visual emphasis        | Always neutral                                  | `info`, `warning` and `destructive` variants              |
| Opening from code      | `useModal().show()` with a content component    | Only from a template                                      |
| Accessible description | None by default. Pass `ariaDescribedBy`.        | The `description` prop                                    |

Use [`bo-alert-dialog`](./alert-dialog) when the user must confirm or cancel a consequential action.

## Basic usage

Control the modal with `v-model:open`. The `title` prop renders the header and names the panel for assistive technology. The default slot is the body. The header, body and footer are separated by a 16px gap.

<ExampleFrame :code="basicExample">
  <bo-button size="sm" @click="open = true">Open modal</bo-button>
  <bo-modal v-model:open="open" title="Project settings">
    <p>Update the name and visibility of this project.</p>
  </bo-modal>
</ExampleFrame>

## Sizes

The `size` prop sets the maximum width of the panel from the `sm` breakpoint up: `sm` is 384px, `default` is 512px, `lg` is 672px, `xl` is 896px and `full` fills the screen minus a 16px margin. Below the `sm` breakpoint, every size fills the screen minus the margin.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
    <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
    <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
  </div>
  <bo-modal v-model:open="sizedOpen" :size="selectedSize" title="Modal size">
    <p>The panel width follows the selected button.</p>
  </bo-modal>
</ExampleFrame>

## Custom header

The `header` slot replaces the generated title. Its content sits in a row, so an icon and a heading line up. Because the slot has no generated title, set `ariaLabel`, or `ariaLabelledBy` with the id of your heading, so the modal keeps an accessible name.

<ExampleFrame :code="headerExample">
  <bo-button size="sm" kind="outline" @click="headerOpen = true">Show upload result</bo-button>
  <bo-modal v-model:open="headerOpen" size="sm" aria-label="Upload complete">
    <template #header>
      <bo-icon icon="check_circle" variant="success" />
      <strong>Upload complete</strong>
    </template>
    <p>Three files were uploaded to the shared folder.</p>
  </bo-modal>
</ExampleFrame>

## Forms and footer actions

Put the fields in the body and the actions in the `footer` slot. The modal renders the footer only when you provide the slot. On narrow screens, the footer stacks the buttons with the last one on top. From the `sm` breakpoint up, it places them in a row at the end of the panel.

<ExampleFrame :code="formExample">
  <bo-button size="sm" @click="formOpen = true">Edit project</bo-button>
  <bo-modal v-model:open="formOpen" title="Edit project">
    <bo-input v-model="projectName" label="Project name" />
    <template #footer>
      <bo-button size="sm" kind="outline" @click="formOpen = false">Cancel</bo-button>
      <bo-button size="sm" @click="formOpen = false">Save changes</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Long content

The panel is never taller than the screen minus a 16px margin. If the content is longer, the body scrolls and the header and footer stay visible. Scrolling the body never scrolls the page behind it.

<ExampleFrame :code="longExample">
  <bo-button size="sm" kind="outline" @click="longOpen = true">Read the terms</bo-button>
  <bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
    <p v-for="section in 20" :key="section">
      Section {{ section }}. Shared content is visible to the members of your organization.
    </p>
    <template #footer>
      <bo-button size="sm" @click="longOpen = false">Accept</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Closing behavior

The close button, a click on the backdrop and the Escape key close the modal by default. Each one emits `close`, and `update:open` with `false`. The modal doesn't change `open` by itself, so the parent decides whether it closes. To keep the modal open until a flow finishes, set `closeOnBackdrop` and `closeOnEscape` to `false`. If you also set `showClose` to `false`, put a button in the modal that closes it.

<ExampleFrame :code="behaviorExample">
  <bo-button size="sm" kind="outline" @click="behaviorOpen = true">Start import</bo-button>
  <bo-modal
    v-model:open="behaviorOpen"
    title="Import in progress"
    :close-on-backdrop="false"
    :close-on-escape="false"
    :show-close="false"
  >
    <p>Keep this window open until the import finishes.</p>
    <template #footer>
      <bo-button size="sm" @click="behaviorOpen = false">Done</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Open a modal from code

Use `useModal` when the code that opens a modal doesn't own its template. Mount `bo-modal-viewport` once in the application shell. It renders every modal that `show` opens, stacked in the order you open them.

1. Write the content as a component. It renders in the body of the modal, so it includes its own actions. When it emits `close`, the viewport closes the modal:

   ```vue
   <!-- RenameProject.vue -->
   <template>
   	<div class="flex flex-col gap-4">
   		<bo-input v-model="value" label="Project name" />
   		<div class="flex justify-end gap-2">
   			<bo-button size="sm" kind="outline" @click="emit('close')">Cancel</bo-button>
   			<bo-button size="sm" @click="emit('close')">Save</bo-button>
   		</div>
   	</div>
   </template>

   <script setup lang="ts">
   import { ref } from 'vue';

   const props = defineProps<{ name: string }>();
   const emit = defineEmits<{ close: [] }>();
   const value = ref(props.name);
   </script>
   ```

2. Pass the component to `show`, with the modal props and the props of the component:

   ```ts
   import { useModal } from '@mrksbnc/bamboo-vue';
   import RenameProject from './RenameProject.vue';

   const { show, clear } = useModal();

   function openRename(): void {
   	show({
   		title: 'Rename project',
   		size: 'sm',
   		content: RenameProject,
   		contentProps: { name: 'Bamboo' },
   	});
   }
   ```

<ExampleFrame :code="managedExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="openRename">Rename project</bo-button>
    <bo-button size="sm" kind="outline" @click="clear">Close all modals</bo-button>
  </div>
  <bo-modal-viewport />
</ExampleFrame>

`show` returns the id of the new modal. Pass it to `dismiss` to close that modal from code, or call `clear` to close every modal. With the `BambooVue` plugin, each app has its own modal state. Without the plugin, or outside a component, `useModal` returns one shared state.

## Accessibility

- The panel has `role="dialog"` and `aria-modal="true"`. If you set `title`, the panel references it with `aria-labelledby`.
- The panel has no `aria-describedby` by default, because a screen reader would read the whole body, for example every field of a form, when the modal opens. To add a short description, render it in the body with an id, and pass the id to `ariaDescribedBy`.
- If the `header` slot replaces the title, set `ariaLabel` or `ariaLabelledBy` so the modal keeps an accessible name.
- When the modal opens, focus moves to the panel. Tab and Shift+Tab cycle through the focusable elements inside the panel and never reach the page behind it.
- When the modal closes, focus returns to the element that had focus before it opened.
- If you open a second modal on top of the first, only the top modal handles Escape and Tab, and the page stays locked until both close.

## Usage guidance

- Use a modal when the user must finish or cancel a task before returning to the page, such as editing a record. For information that can wait, use an inline message or a [toast](./toast).
- Don't open a modal on page load or without a user action.
- Keep one primary action in the footer, and make canceling easy to find.
- Avoid stacking more than two modals. If a flow needs more steps, show them inside one modal.
- Don't turn off the close button, the backdrop and Escape together unless the flow must finish first.

## API reference

### Props

| Prop              | Type                                 | Default       | Description                                                                       |
| ----------------- | ------------------------------------ | ------------- | --------------------------------------------------------------------------------- |
| `id`              | `string`                             | Autogenerated | The id of the modal panel. The title id is the panel id followed by `-title`.     |
| `dataTestId`      | `string`                             | Autogenerated | The `data-testid` of the modal panel.                                             |
| `open`            | `boolean`                            | `false`       | If `true`, the modal is open. Use it with `v-model:open`.                         |
| `title`           | `string`                             | -             | The title in the generated header. It names the panel.                            |
| `size`            | `BoModalSize`                        | `default`     | The maximum width of the panel: `sm`, `default`, `lg`, `xl` or `full`.            |
| `closeOnBackdrop` | `boolean`                            | `true`        | If `true`, a click on the backdrop closes the modal.                              |
| `closeOnEscape`   | `boolean`                            | `true`        | If `true`, pressing Escape closes the modal.                                      |
| `showClose`       | `boolean`                            | `true`        | If `true`, the modal shows a close button in its top-right corner.                |
| `closeAriaLabel`  | `string`                             | `Close`       | The accessible name of the close button.                                          |
| `role`            | `HTMLAttributes['role']`             | `dialog`      | The ARIA role of the panel.                                                       |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -             | The accessible name of the panel, if no visible title labels it.                  |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -             | The id of the element that labels the panel. It overrides the generated title id. |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -             | The id of the element that describes the panel. The panel has none by default.    |

### Events

| Event         | Payload   | Description                                                       |
| ------------- | --------- | ----------------------------------------------------------------- |
| `close`       | -         | The close button, the backdrop or Escape asks the modal to close. |
| `update:open` | `boolean` | The modal emits it with `false` at the same time as `close`.      |

### Slots

| Name      | Description                                                       |
| --------- | ----------------------------------------------------------------- |
| `default` | The body of the modal. It scrolls when the content is too tall.   |
| `header`  | The content that replaces the generated title, laid out in a row. |
| `footer`  | The footer content, usually the action buttons.                   |

### useModal

`useModal()` returns the modal state of the current app.

| Member    | Type                                     | Description                                               |
| --------- | ---------------------------------------- | --------------------------------------------------------- |
| `modals`  | `Readonly<Ref<readonly ModalMessage[]>>` | The open modals, from the bottom of the stack to the top. |
| `show`    | `(options: ModalOptions) => string`      | Opens a modal on top of the stack, and returns its id.    |
| `dismiss` | `(id: string) => void`                   | Closes the modal with the given id.                       |
| `clear`   | `() => void`                             | Closes every modal.                                       |

`ModalOptions` takes every prop of `bo-modal` except `id`, `dataTestId` and `open`, and two more options:

| Option         | Type                      | Description                                                                      |
| -------------- | ------------------------- | -------------------------------------------------------------------------------- |
| `content`      | `Component`               | The component in the body of the modal. When it emits `close`, the modal closes. |
| `contentProps` | `Record<string, unknown>` | The props of `content`.                                                          |
