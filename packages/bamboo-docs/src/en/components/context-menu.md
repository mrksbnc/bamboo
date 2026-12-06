---
title: Context Menu
description: A pointer and keyboard menu for contextual actions.
category: navigation
tags:
  - context-menu
  - menu
  - keyboard
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoContextMenu,
  BoContextMenuCheckboxItem,
  BoContextMenuContent,
  BoContextMenuItem,
  BoContextMenuLabel,
  BoContextMenuRadioGroup,
  BoContextMenuRadioItem,
  BoContextMenuSeparator,
  BoContextMenuSub,
  BoContextMenuTrigger,
} from '@mrksbnc/bamboo-vue';

const action = ref('');
const checked = ref(false);
const color = ref('blue');

const basicExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click this surface</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-label>Actions</bo-context-menu-label>
    <bo-context-menu-item @select="action = 'Open'">Open</bo-context-menu-item>
    <bo-context-menu-item @select="action = 'Rename'">Rename</bo-context-menu-item>
    <bo-context-menu-separator />
    <bo-context-menu-item variant="destructive" @select="action = 'Delete'">
      Delete
    </bo-context-menu-item>
  </bo-context-menu-content>
</bo-context-menu>`;

const stateExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click for options</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-checkbox-item v-model:checked="checked">
      Show grid
    </bo-context-menu-checkbox-item>
    <bo-context-menu-radio-group v-model:value="color">
      <bo-context-menu-label>Color</bo-context-menu-label>
      <bo-context-menu-radio-item value="blue">Blue</bo-context-menu-radio-item>
      <bo-context-menu-radio-item value="green">Green</bo-context-menu-radio-item>
    </bo-context-menu-radio-group>
  </bo-context-menu-content>
</bo-context-menu>`;

const submenuExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click this page</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-item shortcut="⌘R">Reload</bo-context-menu-item>
    <bo-context-menu-sub label="More tools">
      <bo-context-menu-item shortcut="⌘S">Save page</bo-context-menu-item>
      <bo-context-menu-item>Developer tools</bo-context-menu-item>
    </bo-context-menu-sub>
  </bo-context-menu-content>
</bo-context-menu>`;


const starred = ref(true);
const itemStatesExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click this file</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-label inset>File</bo-context-menu-label>
    <bo-context-menu-checkbox-item v-model:checked="starred">Starred</bo-context-menu-checkbox-item>
    <bo-context-menu-item inset>Duplicate</bo-context-menu-item>
    <bo-context-menu-item inset disabled>Move to the shared drive</bo-context-menu-item>
    <bo-context-menu-separator />
    <bo-context-menu-item inset variant="destructive">Delete</bo-context-menu-item>
  </bo-context-menu-content>
</bo-context-menu>`;
</script>

# Context Menu

`bo-context-menu` opens a menu at the pointer position when its trigger is context-clicked. The content is teleported to `body` and receives menu semantics.

## Basic usage

Wrap the surface that opens the menu in `bo-context-menu-trigger`, and put the items in `bo-context-menu-content`. An item emits `select` when someone chooses it, and the menu closes. Set `variant="destructive"` on an item that deletes data, and separate it from the other items with `bo-context-menu-separator`.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-center">
    <bo-context-menu>
      <bo-context-menu-trigger><div class="rounded border border-bo-border p-8">Right-click this surface</div></bo-context-menu-trigger>
      <bo-context-menu-content>
        <bo-context-menu-label>Actions</bo-context-menu-label>
        <bo-context-menu-item @select="action = 'Open'">Open</bo-context-menu-item>
        <bo-context-menu-item @select="action = 'Rename'">Rename</bo-context-menu-item>
        <bo-context-menu-separator />
        <bo-context-menu-item variant="destructive" @select="action = 'Delete'">Delete</bo-context-menu-item>
      </bo-context-menu-content>
    </bo-context-menu>
    <p class="mt-2 text-sm text-bo-muted-foreground">{{ action ? `Selected: ${action}` : 'No action selected' }}</p>
  </div>
</ExampleFrame>

## Checkboxes and radio items

Items close the menu after selection. Checkbox items use `v-model:checked`; radio items must be inside `bo-context-menu-radio-group` and use `v-model:value` on that group.

<ExampleFrame :code="stateExample">
  <div class="grid justify-items-center">
    <bo-context-menu>
      <bo-context-menu-trigger><div class="rounded border border-bo-border p-8">Right-click for options</div></bo-context-menu-trigger>
      <bo-context-menu-content>
        <bo-context-menu-checkbox-item v-model:checked="checked">Show grid</bo-context-menu-checkbox-item>
        <bo-context-menu-radio-group v-model:value="color">
          <bo-context-menu-label>Color</bo-context-menu-label>
          <bo-context-menu-radio-item value="blue">Blue</bo-context-menu-radio-item>
          <bo-context-menu-radio-item value="green">Green</bo-context-menu-radio-item>
        </bo-context-menu-radio-group>
      </bo-context-menu-content>
    </bo-context-menu>
    <p class="mt-2 text-sm text-bo-muted-foreground">Grid: {{ checked ? 'shown' : 'hidden' }}. Color: {{ color }}</p>
  </div>
</ExampleFrame>

## Shortcuts and submenus

Set `shortcut` to show the keyboard shortcut of an item. The menu only shows the text: your application listens for the keys. Put related items in a `bo-context-menu-sub`. Use one level of submenus at most.

<ExampleFrame :code="submenuExample">
  <bo-context-menu>
    <bo-context-menu-trigger>
      <div class="rounded border border-bo-border p-8">Right-click this page</div>
    </bo-context-menu-trigger>
    <bo-context-menu-content>
      <bo-context-menu-item shortcut="⌘R">Reload</bo-context-menu-item>
      <bo-context-menu-sub label="More tools">
        <bo-context-menu-item shortcut="⌘S">Save page</bo-context-menu-item>
        <bo-context-menu-item>Developer tools</bo-context-menu-item>
      </bo-context-menu-sub>
    </bo-context-menu-content>
  </bo-context-menu>
</ExampleFrame>

## Disabled and inset items

Set `disabled` on an item that isn't available right now. It stays in the menu, so people know that the action exists, but they can't focus or choose it. Set `inset` on items and labels to line them up with the text of checkbox and radio items.

<ExampleFrame :code="itemStatesExample">
  <bo-context-menu>
    <bo-context-menu-trigger>
      <div class="rounded border border-bo-border p-8">Right-click this file</div>
    </bo-context-menu-trigger>
    <bo-context-menu-content>
      <bo-context-menu-label inset>File</bo-context-menu-label>
      <bo-context-menu-checkbox-item v-model:checked="starred">Starred</bo-context-menu-checkbox-item>
      <bo-context-menu-item inset>Duplicate</bo-context-menu-item>
      <bo-context-menu-item inset disabled>Move to the shared drive</bo-context-menu-item>
      <bo-context-menu-separator />
      <bo-context-menu-item inset variant="destructive">Delete</bo-context-menu-item>
    </bo-context-menu-content>
  </bo-context-menu>
</ExampleFrame>

## Accessibility

- The arrow keys, <kbd>Home</kbd>, and <kbd>End</kbd> move between all enabled items, including checkbox and radio items. <kbd>Escape</kbd> closes the menu. <kbd>Tab</kbd> doesn't leave an open menu.
- <kbd>ArrowRight</kbd> opens a submenu and focuses its first item. <kbd>ArrowLeft</kbd> or <kbd>Escape</kbd> closes it. The arrow keys swap in right-to-left text.
- Focus moves into the menu when it opens. When it closes, focus returns to the element that had it before.
- The menu moves back into view when it would cross an edge of the viewport.
- Offer every action somewhere else too, because a context menu isn't visible until someone opens it.

## API reference

| Component / prop            | Type                         | Default   | Description                                                                                        |
| --------------------------- | ---------------------------- | --------- | -------------------------------------------------------------------------------------------------- |
| `BoContextMenu`             | component                    | -         | Root context and open state.                                                                       |
| `open`                      | `boolean`                    | `false`   | Visibility used by `v-model:open`.                                                                 |
| `closeOnOutside`            | `boolean`                    | `true`    | Closes on a pointer event outside the content.                                                     |
| `closeOnEscape`             | `boolean`                    | `true`    | Closes when Escape is pressed.                                                                     |
| `BoContextMenuTrigger`      | component                    | -         | Region that listens for `contextmenu`.                                                             |
| `BoContextMenuContent`      | component                    | -         | Teleported menu content.                                                                           |
| `BoContextMenuItem`         | component                    | -         | Selectable item; emits `select`.                                                                   |
| `disabled`                  | `boolean`                    | `false`   | Prevents item selection.                                                                           |
| `inset`                     | `boolean`                    | `false`   | Applies inset item styling.                                                                        |
| `variant`                   | `'default' \| 'destructive'` | `default` | Item visual variant.                                                                               |
| `shortcut`                  | `string`                     | -         | The keyboard shortcut that an item shows.                                                          |
| `BoContextMenuCheckboxItem` | component                    | -         | Toggleable item with `v-model:checked`.                                                            |
| `BoContextMenuRadioGroup`   | component                    | -         | Provides a string or number value to radio items. Name it with `ariaLabel`.                        |
| `BoContextMenuRadioItem`    | component                    | -         | Radio item with required `value`.                                                                  |
| `BoContextMenuSub`          | component                    | -         | Submenu with a `label` prop or a `trigger` slot; supports `disabled`, `inset`, and `v-model:open`. |
| `BoContextMenuLabel`        | component                    | -         | Non-interactive label; supports `inset`.                                                           |
| `BoContextMenuSeparator`    | component                    | -         | Menu separator.                                                                                    |

The `role` prop of `BoContextMenuContent` sets the role of the menu, which is `menu` by default.
