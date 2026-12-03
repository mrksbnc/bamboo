---
title: Sidebar
description: Build an application sidebar from groups, menus, and actions.
category: navigation
tags:
  - sidebar
  - navigation
  - layout
outline: deep
---

<script setup lang="ts">
import {
  BoButton,
  BoSidebar,
  BoSidebarContent,
  BoSidebarFooter,
  BoSidebarGroup,
  BoSidebarHeader,
  BoSidebarInset,
  BoSidebarMenu,
  BoSidebarMenuBadge,
  BoSidebarMenuButton,
  BoSidebarMenuItem,
  BoSidebarMenuSub,
  BoSidebarMenuSubItem,
} from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const collapsed = ref(false);
const helpOpen = ref(false);

const basicExample = `<div class="flex h-96 w-full overflow-hidden rounded-lg border">
  <bo-sidebar aria-label="Workspace">
    <bo-sidebar-header>
      <bo-sidebar-menu>
        <bo-sidebar-menu-button icon="command" label="Acme Inc." />
      </bo-sidebar-menu>
    </bo-sidebar-header>
    <bo-sidebar-content>
      <bo-sidebar-group label="Platform">
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
          <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox">
            <bo-sidebar-menu-badge>24</bo-sidebar-menu-badge>
          </bo-sidebar-menu-item>
        </bo-sidebar-menu>
      </bo-sidebar-group>
    </bo-sidebar-content>
    <bo-sidebar-footer>
      <bo-sidebar-menu>
        <bo-sidebar-menu-button icon="user" label="Account" />
      </bo-sidebar-menu>
    </bo-sidebar-footer>
  </bo-sidebar>
  <bo-sidebar-inset>Page content</bo-sidebar-inset>
</div>`;

const groupExample = `<bo-sidebar aria-label="Projects">
  <bo-sidebar-content>
    <bo-sidebar-group label="Projects">
      <bo-sidebar-menu>
        <bo-sidebar-menu-item href="#" icon="folder" label="Website" />
        <bo-sidebar-menu-sub>
          <bo-sidebar-menu-sub-item href="#" label="Design system" active />
          <bo-sidebar-menu-sub-item href="#" label="Marketing" />
        </bo-sidebar-menu-sub>
      </bo-sidebar-menu>
    </bo-sidebar-group>
    <bo-sidebar-group v-model:open="helpOpen" label="Help" collapsible>
      <bo-sidebar-menu>
        <bo-sidebar-menu-item href="#" icon="life_buoy" label="Support" />
      </bo-sidebar-menu>
    </bo-sidebar-group>
  </bo-sidebar-content>
</bo-sidebar>`;

const collapseExample = `<bo-sidebar v-model:collapsed="collapsed" collapsible aria-label="Workspace">
  <bo-sidebar-content>
    <bo-sidebar-menu>
      <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
    </bo-sidebar-menu>
  </bo-sidebar-content>
</bo-sidebar>
<bo-sidebar-inset>
  <bo-button kind="outline" variant="secondary" :aria-expanded="!collapsed" @click="collapsed = !collapsed">
    Toggle sidebar
  </bo-button>
</bo-sidebar-inset>`;

const sideExample = `<bo-sidebar-inset>Page content</bo-sidebar-inset>
<bo-sidebar side="right" width="12rem" aria-label="Inspector">
  <bo-sidebar-content>
    <bo-sidebar-menu>
      <bo-sidebar-menu-button icon="layers" label="Layers" active />
      <bo-sidebar-menu-button icon="sliders" label="Properties" />
    </bo-sidebar-menu>
  </bo-sidebar-content>
</bo-sidebar>`;
</script>

# Sidebar

Use `bo-sidebar` for the main navigation of an application. It's a set of parts that you combine: a header, scrollable content with groups and menus, a footer, and an inset for the page next to it.

## Basic usage

Place the sidebar and the inset next to each other in a flex container that sets the height.

<ExampleFrame :code="basicExample">
  <div class="flex h-96 w-full overflow-hidden rounded-lg border">
    <bo-sidebar aria-label="Workspace">
      <bo-sidebar-header>
        <bo-sidebar-menu>
          <bo-sidebar-menu-button icon="command" label="Acme Inc." />
        </bo-sidebar-menu>
      </bo-sidebar-header>
      <bo-sidebar-content>
        <bo-sidebar-group label="Platform">
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
            <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox">
              <bo-sidebar-menu-badge>24</bo-sidebar-menu-badge>
            </bo-sidebar-menu-item>
          </bo-sidebar-menu>
        </bo-sidebar-group>
      </bo-sidebar-content>
      <bo-sidebar-footer>
        <bo-sidebar-menu>
          <bo-sidebar-menu-button icon="user" label="Account" />
        </bo-sidebar-menu>
      </bo-sidebar-footer>
    </bo-sidebar>
    <bo-sidebar-inset>Page content</bo-sidebar-inset>
  </div>
</ExampleFrame>

Use `bo-sidebar-menu-item` for a link and `bo-sidebar-menu-button` for an action.

## Groups and sub menus

A group has a label and its own menu. Set `collapsible` to let people close the group, and bind `v-model:open` to control it. Nest `bo-sidebar-menu-sub` in a menu for a second level.

<ExampleFrame :code="groupExample">
  <div class="flex h-80 overflow-hidden rounded-lg border">
    <bo-sidebar aria-label="Projects">
      <bo-sidebar-content>
        <bo-sidebar-group label="Projects">
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="folder" label="Website" />
            <bo-sidebar-menu-sub>
              <bo-sidebar-menu-sub-item href="#" label="Design system" active />
              <bo-sidebar-menu-sub-item href="#" label="Marketing" />
            </bo-sidebar-menu-sub>
          </bo-sidebar-menu>
        </bo-sidebar-group>
        <bo-sidebar-group v-model:open="helpOpen" label="Help" collapsible>
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="life_buoy" label="Support" />
          </bo-sidebar-menu>
        </bo-sidebar-group>
      </bo-sidebar-content>
    </bo-sidebar>
  </div>
</ExampleFrame>

## Collapse the sidebar

Set `collapsible` and bind `v-model:collapsed`. A collapsed sidebar is hidden, including everything inside it, so keep the control that opens it outside of the sidebar.

<ExampleFrame :code="collapseExample">
  <div class="flex h-64 w-full overflow-hidden rounded-lg border">
    <bo-sidebar v-model:collapsed="collapsed" collapsible aria-label="Workspace">
      <bo-sidebar-content>
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
        </bo-sidebar-menu>
      </bo-sidebar-content>
    </bo-sidebar>
    <bo-sidebar-inset>
      <bo-button kind="outline" variant="secondary" :aria-expanded="!collapsed" @click="collapsed = !collapsed">
        Toggle sidebar
      </bo-button>
    </bo-sidebar-inset>
  </div>
</ExampleFrame>

`bo-sidebar-trigger`, `bo-sidebar-rail`, and `useSidebar()` read the state from the `bo-sidebar` they're inside. Outside of it, for example in `bo-sidebar-inset`, they don't change the sidebar.

## Side and width

Set `side` to `left`, `right`, or `top`, and `width` to any CSS length. `width` has no effect on a `top` sidebar.

<ExampleFrame :code="sideExample">
  <div class="flex h-64 w-full overflow-hidden rounded-lg border">
    <bo-sidebar-inset>Page content</bo-sidebar-inset>
    <bo-sidebar side="right" width="12rem" aria-label="Inspector">
      <bo-sidebar-content>
        <bo-sidebar-menu>
          <bo-sidebar-menu-button icon="layers" label="Layers" active />
          <bo-sidebar-menu-button icon="sliders" label="Properties" />
        </bo-sidebar-menu>
      </bo-sidebar-content>
    </bo-sidebar>
  </div>
</ExampleFrame>

## Accessibility

- `bo-sidebar` renders an `aside` and `bo-sidebar-menu` a `nav`. Give each sidebar a unique `aria-label`.
- `bo-sidebar-inset` renders the `main` landmark. Use one on a page.
- An active link has `aria-current="page"`. An active `bo-sidebar-menu-button` only looks active, so set `aria-pressed` or `aria-current` on it yourself.
- Set `label` on `bo-sidebar-menu-action`. Otherwise its accessible name is "Menu action".
- `bo-sidebar-menu-sub` renders a `ul`. Put only `bo-sidebar-menu-sub-item` in it.

## API reference

### BoSidebar props

| Prop          | Type                           | Default       | Description                                   |
| ------------- | ------------------------------ | ------------- | --------------------------------------------- |
| `id`          | `string`                       | Autogenerated | Element id.                                   |
| `dataTestId`  | `string`                       | Autogenerated | Test id attribute.                            |
| `side`        | `BoSidebarSide`                | `left`        | `left`, `right`, or `top`.                    |
| `width`       | `string`                       | `16rem`       | Width of a `left` or `right` sidebar.         |
| `collapsible` | `boolean`                      | `false`       | Allows `collapsed` to hide the sidebar.       |
| `collapsed`   | `boolean`                      | `false`       | Collapsed state, used by `v-model:collapsed`. |
| `ariaLabel`   | `HTMLAttributes['aria-label']` | `Sidebar`     | Name of the sidebar landmark.                 |

### Group props

| Component               | Prop          | Type      | Default | Description                           |
| ----------------------- | ------------- | --------- | ------- | ------------------------------------- |
| `BoSidebarGroup`        | `label`       | `string`  | -       | Group label.                          |
| `BoSidebarGroup`        | `collapsible` | `boolean` | `false` | Shows a button that closes the group. |
| `BoSidebarGroup`        | `open`        | `boolean` | `true`  | Open state, used by `v-model:open`.   |
| `BoSidebarGroupAction`  | `disabled`    | `boolean` | `false` | Disables the action.                  |
| `BoSidebarGroupContent` | `open`        | `boolean` | `false` | Shows the content.                    |

### Menu props

| Component                | Prop       | Type      | Default | Description                                |
| ------------------------ | ---------- | --------- | ------- | ------------------------------------------ |
| `BoSidebarMenuItem`      | `href`     | `string`  | -       | Link target.                               |
| `BoSidebarMenuItem`      | `label`    | `string`  | -       | Link text.                                 |
| `BoSidebarMenuItem`      | `icon`     | `Icon`    | -       | Icon before the text.                      |
| `BoSidebarMenuItem`      | `active`   | `boolean` | `false` | Marks the current page.                    |
| `BoSidebarMenuItem`      | `disabled` | `boolean` | `false` | Removes the link target.                   |
| `BoSidebarMenuButton`    | `label`    | `string`  | -       | Button text.                               |
| `BoSidebarMenuButton`    | `icon`     | `Icon`    | -       | Icon before the text.                      |
| `BoSidebarMenuButton`    | `active`   | `boolean` | `false` | Shows the active style.                    |
| `BoSidebarMenuButton`    | `disabled` | `boolean` | `false` | Disables the button.                       |
| `BoSidebarMenuAction`    | `label`    | `string`  | -       | Accessible name of the action.             |
| `BoSidebarMenuAction`    | `icon`     | `Icon`    | -       | Action icon.                               |
| `BoSidebarMenuAction`    | `disabled` | `boolean` | `false` | Disables the action.                       |
| `BoSidebarMenuSubItem`   | `href`     | `string`  | -       | Link target. Without it, the slot renders. |
| `BoSidebarMenuSubItem`   | `label`    | `string`  | -       | Link text.                                 |
| `BoSidebarMenuSubItem`   | `active`   | `boolean` | `false` | Marks the current page.                    |
| `BoSidebarMenuSubItem`   | `disabled` | `boolean` | `false` | Removes the link target.                   |
| `BoSidebarMenuSubButton` | `label`    | `string`  | -       | Button text.                               |
| `BoSidebarMenuSubButton` | `icon`     | `Icon`    | -       | Icon before the text.                      |
| `BoSidebarMenuSubButton` | `active`   | `boolean` | `false` | Shows the active style.                    |
| `BoSidebarMenuSubButton` | `disabled` | `boolean` | `false` | Disables the button.                       |

### Events

| Component        | Event              | Payload   | Description                               |
| ---------------- | ------------------ | --------- | ----------------------------------------- |
| `BoSidebar`      | `update:collapsed` | `boolean` | Emitted when the collapsed state changes. |
| `BoSidebarGroup` | `update:open`      | `boolean` | Emitted when the group opens or closes.   |

### Slots

Every part has a `default` slot, except `BoSidebarTrigger` and `BoSidebarRail`. `BoSidebarGroup` also has `label` and `action` slots in its header.

### useSidebar

Call `useSidebar()` in a component inside `BoSidebar`.

| Property       | Type                       | Description                   |
| -------------- | -------------------------- | ----------------------------- |
| `collapsed`    | `Ref<boolean>`             | Current collapsed state.      |
| `toggle`       | `() => void`               | Switches the collapsed state. |
| `setCollapsed` | `(value: boolean) => void` | Sets the collapsed state.     |
