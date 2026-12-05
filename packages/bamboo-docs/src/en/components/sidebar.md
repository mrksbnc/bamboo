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
  BoSidebarMenuAction,
  BoSidebarMenuSubItem,
  BoSidebarProvider,
  BoSidebarTrigger,
} from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const collapsed = ref(false);
const iconCollapsed = ref(true);
const helpOpen = ref(false);

const basicExample = `<div class="flex h-96 w-full overflow-hidden rounded-lg border border-bo-border">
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
  <bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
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

const collapseExample = `<bo-sidebar-provider v-model:collapsed="collapsed" class="h-64">
  <bo-sidebar collapsible aria-label="Workspace">
    <bo-sidebar-content>
      <bo-sidebar-menu>
        <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
      </bo-sidebar-menu>
    </bo-sidebar-content>
  </bo-sidebar>
  <bo-sidebar-inset class="p-4">
    <bo-sidebar-trigger />
  </bo-sidebar-inset>
</bo-sidebar-provider>`;

const actionExample = `<bo-sidebar-menu>
  <bo-sidebar-menu-item href="#" icon="folder" label="Website">
    <template #action>
      <bo-sidebar-menu-action icon="more_horizontal" label="Website options" show-on-hover />
    </template>
  </bo-sidebar-menu-item>
</bo-sidebar-menu>`;

const iconExample = `<bo-sidebar-provider v-model:collapsed="collapsed" shortcut="b">
  <bo-sidebar collapsible collapse-mode="icon" aria-label="Workspace">
    <bo-sidebar-content>
      <bo-sidebar-group label="Platform">
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
          <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox" />
        </bo-sidebar-menu>
      </bo-sidebar-group>
    </bo-sidebar-content>
  </bo-sidebar>
  <bo-sidebar-inset class="p-4">
    <bo-sidebar-trigger />
  </bo-sidebar-inset>
</bo-sidebar-provider>`;

const sideExample = `<bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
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
  <div class="flex h-96 w-full overflow-hidden rounded-lg border border-bo-border">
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
    <bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
  </div>
</ExampleFrame>

Use `bo-sidebar-menu-item` for a link and `bo-sidebar-menu-button` for an action.

## Groups and sub menus

A group has a label and its own menu. Set `collapsible` to let people close the group, and bind `v-model:open` to control it. Nest `bo-sidebar-menu-sub` in a menu for a second level.

<ExampleFrame :code="groupExample">
  <div class="flex h-80 w-full overflow-hidden rounded-lg border border-bo-border">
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

## Menu actions

Use the `action` slot of `bo-sidebar-menu-item` or `bo-sidebar-menu-button` for a second control in the same row. The slot renders next to the link or button, not inside it. Set `show-on-hover` to hide the action until the row is hovered or focused. Touch screens always show it.

<ExampleFrame :code="actionExample">
  <div class="flex h-32 w-64 overflow-hidden rounded-lg border border-bo-border p-2">
    <bo-sidebar-menu>
      <bo-sidebar-menu-item href="#" icon="folder" label="Website">
        <template #action>
          <bo-sidebar-menu-action icon="more_horizontal" label="Website options" show-on-hover />
        </template>
      </bo-sidebar-menu-item>
    </bo-sidebar-menu>
  </div>
</ExampleFrame>

## Collapse the sidebar

Put the sidebar and the page in a `bo-sidebar-provider`, and set `collapsible` on the sidebar. The provider holds the state, so `bo-sidebar-trigger` and `useSidebar()` work anywhere inside it. Bind `v-model:collapsed` on the provider to read or set the state.

<ExampleFrame :code="collapseExample">
  <bo-sidebar-provider v-model:collapsed="collapsed" class="h-64 overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar collapsible aria-label="Workspace">
      <bo-sidebar-content>
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
        </bo-sidebar-menu>
      </bo-sidebar-content>
    </bo-sidebar>
    <bo-sidebar-inset class="p-4">
      <bo-sidebar-trigger />
    </bo-sidebar-inset>
  </bo-sidebar-provider>
</ExampleFrame>

Place the trigger outside of the sidebar. A collapsed sidebar hides everything inside it except `bo-sidebar-rail`, a thin strip along the edge that opens and closes the sidebar on click. The rail must be a direct child of `bo-sidebar`. It isn't shown on small screens or in a `top` sidebar.

Without a provider, bind `v-model:collapsed` on `bo-sidebar` itself and toggle the value from your own control. Inside a provider, `collapsed` on `bo-sidebar` has no effect.

### Collapse to icons

Set `collapse-mode="icon"` to keep a strip with the icons of the menu. Group labels, badges, actions, and sub menus are hidden in the strip. Each item shows its label in a tooltip on hover and on keyboard focus. Set `tooltip` on the item to show other text. Give every item an icon.

<ExampleFrame :code="iconExample">
  <bo-sidebar-provider v-model:collapsed="iconCollapsed" class="h-64 overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar collapsible collapse-mode="icon" aria-label="Workspace">
      <bo-sidebar-content>
        <bo-sidebar-group label="Platform">
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
            <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox" />
          </bo-sidebar-menu>
        </bo-sidebar-group>
      </bo-sidebar-content>
    </bo-sidebar>
    <bo-sidebar-inset class="p-4">
      <bo-sidebar-trigger />
    </bo-sidebar-inset>
  </bo-sidebar-provider>
</ExampleFrame>

A `top` sidebar has no strip, and is hidden when it's collapsed.

### Small screens

Inside a provider, a collapsible sidebar opens as a sheet over the page when the viewport is narrower than 768 pixels. The trigger opens the sheet. The Escape key, a press outside of the sheet, and a link in the sheet close it. Set `mobile-breakpoint` on the provider to another width, or to `0` to keep the sidebar next to the page. Set `mobile-width` on the sidebar to change the width of the sheet.

The sheet has its own state, so closing it doesn't change `collapsed`.

### Keyboard shortcut

Set `shortcut` on the provider to a key, such as `b`. Control or Command with that key then toggles the sidebar. The provider ignores the key while someone edits rich text, and listens to no key by default.

## Side and width

Set `side` to `left`, `right`, or `top`, and `width` to any CSS length. `width` has no effect on a `top` sidebar.

<ExampleFrame :code="sideExample">
  <div class="flex h-64 w-full overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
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
- Controls without visible text have an English accessible name by default. Set `label` on `bo-sidebar-menu-action`, `bo-sidebar-group-action`, `bo-sidebar-trigger`, and `bo-sidebar-rail` to replace it.
- The button of a collapsible group takes its name from the group label. Set `toggle-label` to use another name. It has `aria-expanded` and `aria-controls`.
- The content of a closed group is `inert`, so it can't receive focus.
- `bo-sidebar-trigger` and `bo-sidebar-rail` have `aria-expanded` and point to the sidebar with `aria-controls`.
- On a small screen, the sheet has the `dialog` role, keeps focus inside while it's open, and returns focus to the trigger when it closes. The trigger has no `aria-controls` while the sheet is closed, because the sheet isn't on the page.
- A sidebar that is collapsed to its icons keeps the labels for assistive technology, and hides the tooltips from it.
- `bo-sidebar-menu-sub` renders a `ul`. Put only `bo-sidebar-menu-sub-item` in it.

## API reference

### BoSidebarProvider props

| Prop               | Type      | Default       | Description                                                                           |
| ------------------ | --------- | ------------- | ------------------------------------------------------------------------------------- |
| `id`               | `string`  | Autogenerated | Element id.                                                                           |
| `dataTestId`       | `string`  | Autogenerated | Test id attribute.                                                                    |
| `collapsed`        | `boolean` | `false`       | Collapsed state, used by `v-model:collapsed`.                                         |
| `mobileBreakpoint` | `number`  | `768`         | Viewport width in pixels below which the sidebar is a sheet. `0` turns the sheet off. |
| `shortcut`         | `string`  | -             | Key that toggles the sidebar together with Control or Command.                        |

### BoSidebar props

| Prop           | Type                           | Default       | Description                                            |
| -------------- | ------------------------------ | ------------- | ------------------------------------------------------ |
| `id`           | `string`                       | Autogenerated | Element id.                                            |
| `dataTestId`   | `string`                       | Autogenerated | Test id attribute.                                     |
| `side`         | `BoSidebarSide`                | `left`        | `left`, `right`, or `top`.                             |
| `width`        | `string`                       | `16rem`       | Width of a `left` or `right` sidebar.                  |
| `collapsible`  | `boolean`                      | `false`       | Allows `collapsed` to hide the sidebar.                |
| `collapseMode` | `BoSidebarCollapseMode`        | `hidden`      | What stays of a collapsed sidebar: `hidden` or `icon`. |
| `iconWidth`    | `string`                       | `3rem`        | Width of the sidebar that is collapsed to its icons.   |
| `mobileWidth`  | `string`                       | `18rem`       | Width of the sheet on a small screen.                  |
| `collapsed`    | `boolean`                      | `false`       | Collapsed state, used by `v-model:collapsed`.          |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Sidebar`     | Name of the sidebar landmark.                          |

### Group props

| Component               | Prop          | Type      | Default        | Description                           |
| ----------------------- | ------------- | --------- | -------------- | ------------------------------------- |
| `BoSidebarGroup`        | `label`       | `string`  | -              | Group label.                          |
| `BoSidebarGroup`        | `collapsible` | `boolean` | `false`        | Shows a button that closes the group. |
| `BoSidebarGroup`        | `toggleLabel` | `string`  | Group label    | Accessible name of that button.       |
| `BoSidebarGroup`        | `open`        | `boolean` | `true`         | Open state, used by `v-model:open`.   |
| `BoSidebarGroupAction`  | `label`       | `string`  | `Toggle group` | Accessible name of the action.        |
| `BoSidebarGroupAction`  | `icon`        | `Icon`    | `chevron_down` | Action icon.                          |
| `BoSidebarGroupAction`  | `disabled`    | `boolean` | `false`        | Disables the action.                  |
| `BoSidebarGroupContent` | `open`        | `boolean` | `false`        | Shows the content.                    |

### Menu props

| Component                | Prop          | Type      | Default       | Description                                |
| ------------------------ | ------------- | --------- | ------------- | ------------------------------------------ |
| `BoSidebarMenuItem`      | `href`        | `string`  | -             | Link target.                               |
| `BoSidebarMenuItem`      | `label`       | `string`  | -             | Link text.                                 |
| `BoSidebarMenuItem`      | `icon`        | `Icon`    | -             | Icon before the text.                      |
| `BoSidebarMenuItem`      | `tooltip`     | `string`  | `label`       | Text of the tooltip in the icon strip.     |
| `BoSidebarMenuItem`      | `active`      | `boolean` | `false`       | Marks the current page.                    |
| `BoSidebarMenuItem`      | `disabled`    | `boolean` | `false`       | Removes the link target.                   |
| `BoSidebarMenuButton`    | `label`       | `string`  | -             | Button text.                               |
| `BoSidebarMenuButton`    | `icon`        | `Icon`    | -             | Icon before the text.                      |
| `BoSidebarMenuButton`    | `tooltip`     | `string`  | `label`       | Text of the tooltip in the icon strip.     |
| `BoSidebarMenuButton`    | `active`      | `boolean` | `false`       | Shows the active style.                    |
| `BoSidebarMenuButton`    | `disabled`    | `boolean` | `false`       | Disables the button.                       |
| `BoSidebarMenuAction`    | `label`       | `string`  | `Menu action` | Accessible name of the action.             |
| `BoSidebarMenuAction`    | `showOnHover` | `boolean` | `false`       | Hides the action until its row is hovered. |
| `BoSidebarMenuAction`    | `icon`        | `Icon`    | -             | Action icon.                               |
| `BoSidebarMenuAction`    | `disabled`    | `boolean` | `false`       | Disables the action.                       |
| `BoSidebarMenuSubItem`   | `href`        | `string`  | -             | Link target. Without it, the slot renders. |
| `BoSidebarMenuSubItem`   | `label`       | `string`  | -             | Link text.                                 |
| `BoSidebarMenuSubItem`   | `active`      | `boolean` | `false`       | Marks the current page.                    |
| `BoSidebarMenuSubItem`   | `disabled`    | `boolean` | `false`       | Removes the link target.                   |
| `BoSidebarMenuSubButton` | `label`       | `string`  | -             | Button text.                               |
| `BoSidebarMenuSubButton` | `icon`        | `Icon`    | -             | Icon before the text.                      |
| `BoSidebarMenuSubButton` | `active`      | `boolean` | `false`       | Shows the active style.                    |
| `BoSidebarMenuSubButton` | `disabled`    | `boolean` | `false`       | Disables the button.                       |

### Control props

| Component          | Prop    | Type     | Default          | Description                    |
| ------------------ | ------- | -------- | ---------------- | ------------------------------ |
| `BoSidebarTrigger` | `label` | `string` | `Toggle sidebar` | Accessible name of the button. |
| `BoSidebarRail`    | `label` | `string` | `Toggle sidebar` | Accessible name of the button. |

### Events

| Component           | Event              | Payload   | Description                               |
| ------------------- | ------------------ | --------- | ----------------------------------------- |
| `BoSidebarProvider` | `update:collapsed` | `boolean` | Emitted when the collapsed state changes. |
| `BoSidebar`         | `update:collapsed` | `boolean` | Emitted when the collapsed state changes. |
| `BoSidebarGroup`    | `update:open`      | `boolean` | Emitted when the group opens or closes.   |

### Slots

Every part has a `default` slot, except `BoSidebarTrigger` and `BoSidebarRail`. `BoSidebarGroup` also has `label` and `action` slots in its header. `BoSidebarMenuItem` and `BoSidebarMenuButton` have an `action` slot for a control next to the row. The default slot of `BoSidebarProvider` receives `collapsed`, `toggle`, `isMobile`, and `openMobile`.

### useSidebar

Call `useSidebar()` in a component inside `BoSidebarProvider` or `BoSidebar`.

| Property        | Type                       | Description                                                     |
| --------------- | -------------------------- | --------------------------------------------------------------- |
| `collapsed`     | `Ref<boolean>`             | Current collapsed state.                                        |
| `sidebarId`     | `Ref<string \| undefined>` | Id of the sidebar element.                                      |
| `isMobile`      | `ComputedRef<boolean>`     | Whether the sidebar is a sheet.                                 |
| `openMobile`    | `Ref<boolean>`             | Whether the sheet is open.                                      |
| `expanded`      | `ComputedRef<boolean>`     | Whether people see the sidebar.                                 |
| `toggle`        | `() => void`               | Collapses or expands the sidebar, or opens or closes the sheet. |
| `setCollapsed`  | `(value: boolean) => void` | Sets the collapsed state.                                       |
| `setOpenMobile` | `(value: boolean) => void` | Opens or closes the sheet.                                      |
