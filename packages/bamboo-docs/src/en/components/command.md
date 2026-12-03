---
title: Command
description: Search a list of commands and run one with the keyboard.
category: overlay
tags:
  - command
  - palette
  - menu
  - search
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoButton,
  BoCommand,
  BoCommandDialog,
  BoCommandEmpty,
  BoCommandGroup,
  BoCommandInput,
  BoCommandItem,
  BoCommandList,
  BoCommandSeparator,
  BoCommandShortcut,
  BoIcon,
} from '@mrksbnc/bamboo-vue';

const open = ref(false);
const last = ref('');

function run(value: string): void {
  last.value = value;
  open.value = false;
}

const basicExample = `<bo-command aria-label="Commands">
  <bo-command-input placeholder="Type a command or search..." />
  <bo-command-list>
    <bo-command-empty>No results found.</bo-command-empty>
    <bo-command-group heading="Suggestions">
      <bo-command-item value="Calendar" @select="run">
        <bo-icon icon="calendar" />Calendar
      </bo-command-item>
      <bo-command-item value="Emoji" :keywords="['smile']" @select="run">
        <bo-icon icon="smile" />Emoji
      </bo-command-item>
    </bo-command-group>
    <bo-command-separator />
    <bo-command-group heading="Settings">
      <bo-command-item value="Profile" @select="run">
        <bo-icon icon="user" />Profile
        <bo-command-shortcut>⌘P</bo-command-shortcut>
      </bo-command-item>
    </bo-command-group>
  </bo-command-list>
</bo-command>`;

const dialogExample = `<bo-button kind="outline" @click="open = true">Open</bo-button>
<bo-command-dialog v-model:open="open" aria-label="Commands">
  <bo-command-input autofocus placeholder="Type a command..." />
  <bo-command-list>
    <bo-command-empty>No results found.</bo-command-empty>
    <bo-command-group heading="Suggestions">
      <bo-command-item value="Calendar" @select="run">
        <bo-icon icon="calendar" />Calendar
      </bo-command-item>
      <bo-command-item value="Profile" @select="run">
        <bo-icon icon="user" />Profile
      </bo-command-item>
    </bo-command-group>
  </bo-command-list>
</bo-command-dialog>`;
</script>

# Command

Use `bo-command` for a list of actions that people search, such as a command palette. To choose a form value from a searchable list, use [`bo-combobox`](./combobox).

## Basic usage

<ExampleFrame :code="basicExample">
  <bo-command class="max-w-md border border-bo-border shadow-md" aria-label="Commands">
    <bo-command-input placeholder="Type a command or search..." />
    <bo-command-list>
      <bo-command-empty>No results found.</bo-command-empty>
      <bo-command-group heading="Suggestions">
        <bo-command-item value="Calendar" @select="run"><bo-icon icon="calendar" />Calendar</bo-command-item>
        <bo-command-item value="Emoji" :keywords="['smile']" @select="run"><bo-icon icon="smile" />Emoji</bo-command-item>
      </bo-command-group>
      <bo-command-separator />
      <bo-command-group heading="Settings">
        <bo-command-item value="Profile" @select="run"><bo-icon icon="user" />Profile<bo-command-shortcut>⌘P</bo-command-shortcut></bo-command-item>
      </bo-command-group>
    </bo-command-list>
  </bo-command>
</ExampleFrame>

## Dialog

Use `bo-command-dialog` to show the menu over the page. Set `autofocus` on the search field, so that people can type at once. Your application opens the dialog, for example from a keyboard shortcut.

<ExampleFrame :code="dialogExample">
  <bo-button kind="outline" @click="open = true">Open</bo-button>
  <bo-command-dialog v-model:open="open" aria-label="Commands">
    <bo-command-input autofocus placeholder="Type a command..." />
    <bo-command-list>
      <bo-command-empty>No results found.</bo-command-empty>
      <bo-command-group heading="Suggestions">
        <bo-command-item value="Calendar" @select="run"><bo-icon icon="calendar" />Calendar</bo-command-item>
        <bo-command-item value="Profile" @select="run"><bo-icon icon="user" />Profile</bo-command-item>
      </bo-command-group>
    </bo-command-list>
  </bo-command-dialog>
  <span v-if="last" class="text-sm">Last command: {{ last }}</span>
</ExampleFrame>

## Search

An item matches if its `value` and its `keywords` contain every word of the search text. Case and accents don't matter. Groups without a match are hidden, and so are separators during a search.

To change how items match, set `filter`. To search on a server, set `:should-filter="false"`, bind `v-model:search` and render the items that your server returns.

## Accessibility

- The search field has the `combobox` role and keeps focus. `aria-activedescendant` points at the highlighted item.
- Arrow Up and Arrow Down move between items, Home and End move to the first and the last item, and Enter runs the item.
- Set `aria-label` to name the search field and the list.
- The dialog traps focus, closes with Escape, and returns focus to the element that opened it.

## API reference

### Props

`bo-command` and `bo-command-dialog`:

| Prop             | Type                                                             | Default       | Description                           |
| ---------------- | ---------------------------------------------------------------- | ------------- | ------------------------------------- |
| `v-model:search` | `string`                                                         | `''`          | Search text.                          |
| `filter`         | `(value: string, search: string, keywords: string[]) => boolean` | Every word    | Decides which items match.            |
| `shouldFilter`   | `boolean`                                                        | `true`        | Hides the items that don't match.     |
| `loop`           | `boolean`                                                        | `false`       | Wraps the arrow keys around the list. |
| `ariaLabel`      | `string`                                                         | `'Commands'`  | Accessible name.                      |
| `id`             | `string`                                                         | Autogenerated | Element id.                           |
| `dataTestId`     | `string`                                                         | Autogenerated | Test id attribute.                    |

`bo-command-dialog` also has:

| Prop              | Type      | Default | Description                         |
| ----------------- | --------- | ------- | ----------------------------------- |
| `v-model:open`    | `boolean` | `false` | Open state.                         |
| `closeOnBackdrop` | `boolean` | `true`  | Closes on a click on the backdrop.  |
| `closeOnEscape`   | `boolean` | `true`  | Closes when someone presses Escape. |

`bo-command-input`:

| Prop          | Type      | Default     | Description                              |
| ------------- | --------- | ----------- | ---------------------------------------- |
| `placeholder` | `string`  | `undefined` | Placeholder of the search field.         |
| `disabled`    | `boolean` | `false`     | Disables the search field.               |
| `autofocus`   | `boolean` | `false`     | Focuses the search field when it mounts. |

`bo-command-group`:

| Prop      | Type     | Default     | Description                               |
| --------- | -------- | ----------- | ----------------------------------------- |
| `heading` | `string` | `undefined` | Heading and accessible name of the group. |

`bo-command-item`:

| Prop       | Type       | Default     | Description                                        |
| ---------- | ---------- | ----------- | -------------------------------------------------- |
| `value`    | `string`   | Required    | Text that the search compares with.                |
| `keywords` | `string[]` | `[]`        | Extra words that the search finds the item by.     |
| `disabled` | `boolean`  | `false`     | Prevents highlighting and choosing the item.       |
| `selected` | `boolean`  | `undefined` | Marks the current choice in a list that keeps one. |

Every component also has `id` and `dataTestId`.

### Events

| Component         | Event    | Payload  | Description             |
| ----------------- | -------- | -------- | ----------------------- |
| `bo-command-item` | `select` | `string` | Someone chose the item. |

### Slots

| Component                         | Slot      | Description                                                          |
| --------------------------------- | --------- | -------------------------------------------------------------------- |
| `bo-command`, `bo-command-dialog` | `default` | The search field and the list. Receives `search` and `visibleCount`. |
| `bo-command-empty`                | `default` | The message if nothing matches.                                      |
| `bo-command-item`                 | `default` | The content of the item. The default is its `value`.                 |
| `bo-command-shortcut`             | `default` | The keyboard shortcut of the item.                                   |
