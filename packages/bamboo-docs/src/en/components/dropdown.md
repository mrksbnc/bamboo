---
title: Dropdown
description: Show a compact menu of actions.
category: navigation
tags:
  - dropdown
  - menu
  - actions
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoButton,
  BoDropdown,
  BoDropdownCheckboxItem,
  BoDropdownContent,
  BoDropdownItem,
  BoDropdownLabel,
  BoDropdownRadioGroup,
  BoDropdownRadioItem,
  BoDropdownSeparator,
  BoDropdownSub,
  BoDropdownTrigger,
  BoIcon,
} from '@mrksbnc/bamboo-vue';

const selected = ref('No action selected');
const controlledOpen = ref(false);
const showAdvanced = ref(false);
const showGrid = ref(true);
const density = ref('comfortable');

function selectAction(action: string): void {
  selected.value = action;
}

const basicExample = `<bo-dropdown>
  <template #trigger>Actions</template>
  <bo-dropdown-label>Project</bo-dropdown-label>
  <bo-dropdown-item @select="selectAction('Rename')">Rename</bo-dropdown-item>
  <bo-dropdown-item @select="selectAction('Duplicate')">Duplicate</bo-dropdown-item>
  <bo-dropdown-separator />
  <bo-dropdown-item destructive @select="selectAction('Delete')">Delete</bo-dropdown-item>
</bo-dropdown>`;

const iconsExample = `<bo-dropdown>
  <template #trigger>Quick actions</template>
  <bo-dropdown-item>
    <bo-icon icon="folder" aria-hidden="true" />
    Open project
  </bo-dropdown-item>
  <bo-dropdown-item>
    <bo-icon icon="download" aria-hidden="true" />
    Download archive
  </bo-dropdown-item>
</bo-dropdown>`;

const statesExample = `<bo-dropdown>
  <template #trigger>Options</template>
  <bo-dropdown-item>Available</bo-dropdown-item>
  <bo-dropdown-item disabled>Unavailable</bo-dropdown-item>
  <bo-dropdown-item destructive>Delete permanently</bo-dropdown-item>
</bo-dropdown>`;

const groupsExample = `<bo-dropdown>
  <template #trigger>Workspace</template>
  <bo-dropdown-label>Navigate</bo-dropdown-label>
  <bo-dropdown-item>Overview</bo-dropdown-item>
  <bo-dropdown-item>Activity</bo-dropdown-item>
  <bo-dropdown-separator />
  <bo-dropdown-label>Manage</bo-dropdown-label>
  <bo-dropdown-item>Settings</bo-dropdown-item>
</bo-dropdown>`;

const submenuExample = `<bo-dropdown>
  <template #trigger>View</template>
  <bo-dropdown-item shortcut="⌘R">Reload</bo-dropdown-item>
  <bo-dropdown-sub label="More tools">
    <bo-dropdown-item shortcut="⌘S">Save page</bo-dropdown-item>
    <bo-dropdown-item>Developer tools</bo-dropdown-item>
  </bo-dropdown-sub>
</bo-dropdown>`;

const choicesExample = `<bo-dropdown>
  <template #trigger>Display</template>
  <bo-dropdown-checkbox-item v-model:checked="showGrid">
    Show grid
  </bo-dropdown-checkbox-item>
  <bo-dropdown-separator />
  <bo-dropdown-radio-group v-model:value="density" aria-label="Density">
    <bo-dropdown-label inset>Density</bo-dropdown-label>
    <bo-dropdown-radio-item value="compact">Compact</bo-dropdown-radio-item>
    <bo-dropdown-radio-item value="comfortable">Comfortable</bo-dropdown-radio-item>
  </bo-dropdown-radio-group>
</bo-dropdown>`;

const variableExample = `<bo-button size="sm" kind="outline" @click="showAdvanced = !showAdvanced">
  Toggle advanced action
</bo-button>
<bo-dropdown>
  <template #trigger>Variable menu</template>
  <bo-dropdown-item>Always available</bo-dropdown-item>
  <bo-dropdown-item v-if="showAdvanced">Advanced action</bo-dropdown-item>
  <bo-dropdown-item v-else disabled>Advanced action unavailable</bo-dropdown-item>
</bo-dropdown>`;

const keyboardExample = `<bo-dropdown>
  <template #trigger>Keyboard menu</template>
  <bo-dropdown-item>First item</bo-dropdown-item>
  <bo-dropdown-item>Second item</bo-dropdown-item>
  <bo-dropdown-item>Third item</bo-dropdown-item>
</bo-dropdown>`;

const controlledExample = `<bo-button @click="controlledOpen = !controlledOpen">Toggle menu</bo-button>
<bo-dropdown v-model:open="controlledOpen">
  <template #trigger>Controlled menu</template>
  <bo-dropdown-item>Choose an action</bo-dropdown-item>
</bo-dropdown>`;
</script>

# Dropdown

Use `bo-dropdown` for a compact set of related commands that does not need persistent space in the page. The root owns the trigger and menu surface; use the `trigger` slot for the trigger content and the default slot for menu children.

## Basic usage

`bo-dropdown-item` emits `select` when it is activated and closes the menu afterward.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-start gap-3">
    <bo-dropdown>
      <template #trigger>Actions</template>
      <bo-dropdown-label>Project</bo-dropdown-label>
      <bo-dropdown-item @select="selectAction('Rename')">Rename</bo-dropdown-item>
      <bo-dropdown-item @select="selectAction('Duplicate')">Duplicate</bo-dropdown-item>
      <bo-dropdown-separator />
      <bo-dropdown-item destructive @select="selectAction('Delete')">Delete</bo-dropdown-item>
    </bo-dropdown>
    <span class="text-sm text-bo-muted-foreground">{{ selected }}</span>
  </div>
</ExampleFrame>

## Icons before items

There is no separate icon prop on `BoDropdownItem`. Put `bo-icon` and the item label in its default slot to render an icon before the content.

<ExampleFrame :code="iconsExample">
  <div class="grid justify-items-start gap-3">
    <bo-dropdown>
      <template #trigger>Quick actions</template>
      <bo-dropdown-item>
        <bo-icon icon="folder" aria-hidden="true" />
        Open project
      </bo-dropdown-item>
      <bo-dropdown-item>
        <bo-icon icon="download" aria-hidden="true" />
        Download archive
      </bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Disabled and destructive items

Set `disabled` when an action is temporarily unavailable. Disabled items are skipped by keyboard navigation. Set `destructive` on actions that remove data or otherwise have serious consequences.

<ExampleFrame :code="statesExample">
  <bo-dropdown>
    <template #trigger>Options</template>
    <bo-dropdown-item>Available</bo-dropdown-item>
    <bo-dropdown-item disabled>Unavailable</bo-dropdown-item>
    <bo-dropdown-item destructive>Delete permanently</bo-dropdown-item>
  </bo-dropdown>
</ExampleFrame>

## Groups and separators

Use `bo-dropdown-label` for a non-interactive group label and `bo-dropdown-separator` between groups. Both are content primitives and do not emit events.

<ExampleFrame :code="groupsExample">
  <bo-dropdown>
    <template #trigger>Workspace</template>
    <bo-dropdown-label>Navigate</bo-dropdown-label>
    <bo-dropdown-item>Overview</bo-dropdown-item>
    <bo-dropdown-item>Activity</bo-dropdown-item>
    <bo-dropdown-separator />
    <bo-dropdown-label>Manage</bo-dropdown-label>
    <bo-dropdown-item>Settings</bo-dropdown-item>
  </bo-dropdown>
</ExampleFrame>

## Shortcuts and submenus

Set `shortcut` to show the keyboard shortcut of an item. The menu only shows the text: your application listens for the keys. Put related items in a `bo-dropdown-sub` to keep the first menu short. Use one level of submenus at most.

<ExampleFrame :code="submenuExample">
  <bo-dropdown>
    <template #trigger>View</template>
    <bo-dropdown-item shortcut="⌘R">Reload</bo-dropdown-item>
    <bo-dropdown-sub label="More tools">
      <bo-dropdown-item shortcut="⌘S">Save page</bo-dropdown-item>
      <bo-dropdown-item>Developer tools</bo-dropdown-item>
    </bo-dropdown-sub>
  </bo-dropdown>
</ExampleFrame>

## Checkbox and radio items

Use `bo-dropdown-checkbox-item` for a setting that is on or off, and `bo-dropdown-radio-group` for one choice from a few. The menu closes after each choice.

<ExampleFrame :code="choicesExample">
  <div class="grid justify-items-start gap-3">
    <bo-dropdown>
      <template #trigger>Display</template>
      <bo-dropdown-checkbox-item v-model:checked="showGrid">
        Show grid
      </bo-dropdown-checkbox-item>
      <bo-dropdown-separator />
      <bo-dropdown-radio-group v-model:value="density" aria-label="Density">
        <bo-dropdown-label inset>Density</bo-dropdown-label>
        <bo-dropdown-radio-item value="compact">Compact</bo-dropdown-radio-item>
        <bo-dropdown-radio-item value="comfortable">Comfortable</bo-dropdown-radio-item>
      </bo-dropdown-radio-group>
    </bo-dropdown>
    <span class="text-sm text-bo-muted-foreground">Grid: {{ showGrid ? 'shown' : 'hidden' }}. Density: {{ density }}</span>
  </div>
</ExampleFrame>

## Variable content

The default slot is ordinary Vue content, so items can be added, removed, or disabled reactively. Keep the menu usable when its content changes and avoid changing the meaning of an item while it has focus.

<ExampleFrame :code="variableExample">
  <div class="grid justify-items-start gap-3">
    <bo-button size="sm" kind="outline" @click="showAdvanced = !showAdvanced">
      Toggle advanced action
    </bo-button>
    <bo-dropdown>
      <template #trigger>Variable menu</template>
      <bo-dropdown-item>Always available</bo-dropdown-item>
      <bo-dropdown-item v-if="showAdvanced">Advanced action</bo-dropdown-item>
      <bo-dropdown-item v-else disabled>Advanced action unavailable</bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Controlled visibility

Use `v-model:open` when another control needs to control menu visibility. The root still closes the menu after an item is selected, on outside pointer interaction, or from Escape.

<ExampleFrame :code="controlledExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button @click="controlledOpen = !controlledOpen">Toggle menu</bo-button>
    <bo-dropdown v-model:open="controlledOpen">
      <template #trigger>Controlled menu</template>
      <bo-dropdown-item>Choose an action</bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Keyboard interaction

The trigger and menu support keyboard navigation:

- `ArrowDown` opens the menu and focuses the first enabled item.
- `ArrowUp` opens the menu and focuses the last enabled item.
- `ArrowDown` and `ArrowUp` move between enabled items.
- `Home` and `End` move to the first and last enabled items.
- `ArrowRight` opens a submenu and focuses its first item. `ArrowLeft` or `Escape` closes it. The arrow keys swap in right-to-left text.
- `Escape` closes the menu and returns focus to the trigger.

<ExampleFrame :code="keyboardExample">
  <div class="grid justify-items-start gap-2">
    <bo-dropdown>
      <template #trigger>Keyboard menu</template>
      <bo-dropdown-item>First item</bo-dropdown-item>
      <bo-dropdown-item>Second item</bo-dropdown-item>
      <bo-dropdown-item>Third item</bo-dropdown-item>
    </bo-dropdown>
    <span class="text-sm text-bo-muted-foreground">Focus the trigger, then use ArrowDown, Home, End, or Escape.</span>
  </div>
</ExampleFrame>

## Usage guidance

- Use a visible trigger label that describes the available commands.
- Use `destructive` only for actions that need strong visual emphasis.
- Keep disabled items in the menu only when showing their unavailable context is useful.
- Use a menu for commands, not for long-form content or a persistent navigation list.

## Accessibility

- The content is a menu. Use it for actions, not for navigation or form fields.
- The menu is one tab stop. <kbd>Tab</kbd> closes it and moves focus on from the trigger.
- The trigger has `aria-haspopup`, `aria-expanded`, and `aria-controls`, and it names the menu.
- Give an icon-only trigger an `aria-label`.

## API reference

### `BoDropdown` props

| Prop         | Type      | Default       | Description                              |
| ------------ | --------- | ------------- | ---------------------------------------- |
| `id`         | `string`  | Autogenerated | The dropdown root id.                    |
| `dataTestId` | `string`  | Autogenerated | The test id attribute.                   |
| `disabled`   | `boolean` | `false`       | Disables the root trigger.               |
| `open`       | `boolean` | `false`       | Visibility state used by `v-model:open`. |

### `BoDropdown` events and slots

| Name          | Type      | Description                                                     |
| ------------- | --------- | --------------------------------------------------------------- |
| `update:open` | `boolean` | Emitted when visibility changes.                                |
| `trigger`     | slot      | Content of the trigger button that the root renders.            |
| `default`     | slot      | Menu items, or a `BoDropdownTrigger` and a `BoDropdownContent`. |

### `BoDropdownItem` props and events

| Name          | Type                  | Default | Description                             |
| ------------- | --------------------- | ------- | --------------------------------------- |
| `disabled`    | `boolean`             | `false` | Prevents activation and focus.          |
| `destructive` | `boolean`             | `false` | Applies destructive item styling.       |
| `inset`       | `boolean`             | `false` | Lines up the text with checkbox items.  |
| `shortcut`    | `string`              | -       | The keyboard shortcut that it shows.    |
| `select`      | `(event: MouseEvent)` | -       | Emitted when the item is activated.     |
| `default`     | slot                  | -       | Item content, including optional icons. |

### `BoDropdownCheckboxItem` and `BoDropdownRadioItem` props

Both accept the props of `BoDropdownItem` except `inset`, because they always reserve space for the indicator.

| Component                | Prop        | Type               | Default | Description                                   |
| ------------------------ | ----------- | ------------------ | ------- | --------------------------------------------- |
| `BoDropdownCheckboxItem` | `checked`   | `boolean`          | `false` | The state used by `v-model:checked`.          |
| `BoDropdownRadioGroup`   | `value`     | `string \| number` | -       | The selected value used by `v-model:value`.   |
| `BoDropdownRadioGroup`   | `ariaLabel` | `string`           | -       | The name of the group.                        |
| `BoDropdownRadioItem`    | `value`     | `string \| number` | -       | Required. The value that the item stands for. |

### `BoDropdownSub` props and slots

| Name         | Type      | Default       | Description                                     |
| ------------ | --------- | ------------- | ----------------------------------------------- |
| `id`         | `string`  | Autogenerated | The id of the item that opens the submenu.      |
| `dataTestId` | `string`  | Autogenerated | The test id attribute.                          |
| `label`      | `string`  | -             | The text of the item that opens the submenu.    |
| `disabled`   | `boolean` | `false`       | Prevents the submenu from opening.              |
| `inset`      | `boolean` | `false`       | Lines up the text with checkbox items.          |
| `open`       | `boolean` | `false`       | Visibility state used by `v-model:open`.        |
| `trigger`    | slot      | -             | The content of the item that opens the submenu. |
| `default`    | slot      | -             | The items of the submenu.                       |

### Content primitives

| Component             | Props | Description                                             |
| --------------------- | ----- | ------------------------------------------------------- |
| `BoDropdownTrigger`   | -     | Trigger button. Replaces the one that the root renders. |
| `BoDropdownContent`   | -     | Menu surface. Replaces the one that the root renders.   |
| `BoDropdownLabel`     | -     | Non-interactive group label. Supports `inset`.          |
| `BoDropdownSeparator` | -     | Visual and semantic separator between groups.           |
