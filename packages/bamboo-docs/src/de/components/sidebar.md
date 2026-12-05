---
title: Sidebar
description: Erstellen Sie eine Anwendungs-Sidebar aus Gruppen, Menüs und Aktionen.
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

Verwenden Sie `bo-sidebar` für die Hauptnavigation einer Anwendung. Die Komponente besteht aus Teilen, die Sie kombinieren: einem Header, scrollbarem Inhalt mit Gruppen und Menüs, einem Footer und einem Inset für die Seite daneben.

## Grundlegende Verwendung {#basic-usage}

Platzieren Sie die Sidebar und das Inset nebeneinander in einem Flex-Container, der die Höhe festlegt.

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

Verwenden Sie `bo-sidebar-menu-item` für einen Link und `bo-sidebar-menu-button` für eine Aktion.

## Gruppen und Untermenüs {#groups-and-sub-menus}

Eine Gruppe hat eine Beschriftung und ein eigenes Menü. Setzen Sie `collapsible`, damit Nutzer die Gruppe schließen können, und binden Sie `v-model:open`, um sie zu steuern. Verschachteln Sie `bo-sidebar-menu-sub` in einem Menü für eine zweite Ebene.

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

## Menüaktionen {#menu-actions}

Verwenden Sie den Slot `action` von `bo-sidebar-menu-item` oder `bo-sidebar-menu-button` für ein zweites Bedienelement in derselben Zeile. Der Slot wird neben dem Link oder der Schaltfläche gerendert, nicht darin. Setzen Sie `show-on-hover`, um die Aktion auszublenden, bis der Mauszeiger über der Zeile steht oder die Zeile den Fokus erhält. Auf Touchscreens ist sie immer sichtbar.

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

## Sidebar einklappen {#collapse-the-sidebar}

Platzieren Sie die Sidebar und die Seite in einem `bo-sidebar-provider`, und setzen Sie `collapsible` auf der Sidebar. Der Provider hält den Zustand, sodass `bo-sidebar-trigger` und `useSidebar()` überall darin funktionieren. Binden Sie `v-model:collapsed` am Provider, um den Zustand zu lesen oder festzulegen.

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

Platzieren Sie den Auslöser außerhalb der Sidebar. Eine eingeklappte Sidebar blendet alles darin aus, außer `bo-sidebar-rail`, einem schmalen Streifen am Rand, der die Sidebar per Klick öffnet und schließt. Die Rail muss ein direktes Kind von `bo-sidebar` sein. Sie wird auf kleinen Bildschirmen und in einer `top`-Sidebar nicht angezeigt.

Ohne Provider binden Sie `v-model:collapsed` direkt an `bo-sidebar` und schalten den Wert mit Ihrem eigenen Bedienelement um. Innerhalb eines Providers hat `collapsed` auf `bo-sidebar` keine Wirkung.

### Auf Symbole einklappen {#collapse-to-icons}

Setzen Sie `collapse-mode="icon"`, um einen Streifen mit den Symbolen des Menüs beizubehalten. Gruppenbeschriftungen, Badges, Aktionen und Untermenüs sind im Streifen ausgeblendet. Jedes Element zeigt seine Beschriftung in einem Tooltip an, wenn der Mauszeiger darüber steht oder es den Tastaturfokus erhält. Setzen Sie `tooltip` auf dem Element, um einen anderen Text anzuzeigen. Geben Sie jedem Element ein Symbol.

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

Eine `top`-Sidebar hat keinen Streifen und wird ausgeblendet, wenn sie eingeklappt ist.

### Kleine Bildschirme {#small-screens}

Innerhalb eines Providers öffnet sich eine einklappbare Sidebar als Sheet über der Seite, wenn der Viewport schmaler als 768 Pixel ist. Der Auslöser öffnet das Sheet. Die Esc-Taste, ein Klick außerhalb des Sheets und ein Link im Sheet schließen es. Setzen Sie `mobile-breakpoint` am Provider auf eine andere Breite oder auf `0`, um die Sidebar neben der Seite zu belassen. Setzen Sie `mobile-width` auf der Sidebar, um die Breite des Sheets zu ändern.

Das Sheet hat einen eigenen Zustand, daher ändert das Schließen `collapsed` nicht.

### Tastenkürzel {#keyboard-shortcut}

Setzen Sie `shortcut` am Provider auf eine Taste, zum Beispiel `b`. Strg oder Befehlstaste zusammen mit dieser Taste schaltet die Sidebar dann um. Der Provider ignoriert die Taste, während jemand Rich Text bearbeitet, und reagiert standardmäßig auf keine Taste.

## Seite und Breite {#side-and-width}

Setzen Sie `side` auf `left`, `right` oder `top` und `width` auf eine beliebige CSS-Länge. `width` hat bei einer `top`-Sidebar keine Wirkung.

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

## Barrierefreiheit {#accessibility}

- `bo-sidebar` rendert ein `aside`-Element und `bo-sidebar-menu` ein `nav`-Element. Geben Sie jeder Sidebar ein eindeutiges `aria-label`.
- `bo-sidebar-inset` rendert die `main`-Landmark. Verwenden Sie nur eine pro Seite.
- Ein aktiver Link hat `aria-current="page"`. Ein aktiver `bo-sidebar-menu-button` sieht nur aktiv aus. Setzen Sie daher `aria-pressed` oder `aria-current` selbst darauf.
- Bedienelemente ohne sichtbaren Text haben standardmäßig einen englischen zugänglichen Namen. Setzen Sie `label` auf `bo-sidebar-menu-action`, `bo-sidebar-group-action`, `bo-sidebar-trigger` und `bo-sidebar-rail`, um ihn zu ersetzen.
- Die Schaltfläche einer einklappbaren Gruppe übernimmt ihren Namen aus der Gruppenbeschriftung. Setzen Sie `toggle-label`, um einen anderen Namen zu verwenden. Sie hat `aria-expanded` und `aria-controls`.
- Der Inhalt einer geschlossenen Gruppe ist `inert` und kann daher keinen Fokus erhalten.
- `bo-sidebar-trigger` und `bo-sidebar-rail` haben `aria-expanded` und verweisen mit `aria-controls` auf die Sidebar.
- Auf einem kleinen Bildschirm hat das Sheet die Rolle `dialog`, hält den Fokus darin, solange es geöffnet ist, und gibt den Fokus beim Schließen an den Auslöser zurück. Der Auslöser hat kein `aria-controls`, solange das Sheet geschlossen ist, weil das Sheet dann nicht auf der Seite ist.
- Eine auf Symbole eingeklappte Sidebar behält die Beschriftungen für assistive Technologien bei und verbirgt die Tooltips vor ihnen.
- `bo-sidebar-menu-sub` rendert ein `ul`-Element. Platzieren Sie darin nur `bo-sidebar-menu-sub-item`.

## API-Referenz {#api-reference}

### Props von BoSidebarProvider {#bosidebarprovider-props}

| Prop               | Typ       | Standardwert        | Beschreibung                                                                                   |
| ------------------ | --------- | ------------------- | ---------------------------------------------------------------------------------------------- |
| `id`               | `string`  | Automatisch erzeugt | Element-ID.                                                                                    |
| `dataTestId`       | `string`  | Automatisch erzeugt | Test-ID-Attribut.                                                                              |
| `collapsed`        | `boolean` | `false`             | Eingeklappter Zustand, verwendet von `v-model:collapsed`.                                      |
| `mobileBreakpoint` | `number`  | `768`               | Viewport-Breite in Pixeln, unterhalb der die Sidebar ein Sheet ist. `0` deaktiviert das Sheet. |
| `shortcut`         | `string`  | -                   | Taste, die die Sidebar zusammen mit Strg oder Befehlstaste umschaltet.                         |

### Props von BoSidebar {#bosidebar-props}

| Prop           | Typ                            | Standardwert        | Beschreibung                                                      |
| -------------- | ------------------------------ | ------------------- | ----------------------------------------------------------------- |
| `id`           | `string`                       | Automatisch erzeugt | Element-ID.                                                       |
| `dataTestId`   | `string`                       | Automatisch erzeugt | Test-ID-Attribut.                                                 |
| `side`         | `BoSidebarSide`                | `left`              | `left`, `right` oder `top`.                                       |
| `width`        | `string`                       | `16rem`             | Breite einer `left`- oder `right`-Sidebar.                        |
| `collapsible`  | `boolean`                      | `false`             | Erlaubt `collapsed`, die Sidebar auszublenden.                    |
| `collapseMode` | `BoSidebarCollapseMode`        | `hidden`            | Was von einer eingeklappten Sidebar bleibt: `hidden` oder `icon`. |
| `iconWidth`    | `string`                       | `3rem`              | Breite der auf Symbole eingeklappten Sidebar.                     |
| `mobileWidth`  | `string`                       | `18rem`             | Breite des Sheets auf einem kleinen Bildschirm.                   |
| `collapsed`    | `boolean`                      | `false`             | Eingeklappter Zustand, verwendet von `v-model:collapsed`.         |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Sidebar`           | Name der Sidebar-Landmark.                                        |

### Gruppen-Props {#group-props}

| Komponente              | Prop          | Typ       | Standardwert        | Beschreibung                                         |
| ----------------------- | ------------- | --------- | ------------------- | ---------------------------------------------------- |
| `BoSidebarGroup`        | `label`       | `string`  | -                   | Gruppenbeschriftung.                                 |
| `BoSidebarGroup`        | `collapsible` | `boolean` | `false`             | Zeigt eine Schaltfläche an, die die Gruppe schließt. |
| `BoSidebarGroup`        | `toggleLabel` | `string`  | Gruppenbeschriftung | Zugänglicher Name dieser Schaltfläche.               |
| `BoSidebarGroup`        | `open`        | `boolean` | `true`              | Geöffneter Zustand, verwendet von `v-model:open`.    |
| `BoSidebarGroupAction`  | `label`       | `string`  | `Toggle group`      | Zugänglicher Name der Aktion.                        |
| `BoSidebarGroupAction`  | `icon`        | `Icon`    | `chevron_down`      | Symbol der Aktion.                                   |
| `BoSidebarGroupAction`  | `disabled`    | `boolean` | `false`             | Deaktiviert die Aktion.                              |
| `BoSidebarGroupContent` | `open`        | `boolean` | `false`             | Zeigt den Inhalt an.                                 |

### Menü-Props {#menu-props}

| Komponente               | Prop          | Typ       | Standardwert  | Beschreibung                                                       |
| ------------------------ | ------------- | --------- | ------------- | ------------------------------------------------------------------ |
| `BoSidebarMenuItem`      | `href`        | `string`  | -             | Linkziel.                                                          |
| `BoSidebarMenuItem`      | `label`       | `string`  | -             | Linktext.                                                          |
| `BoSidebarMenuItem`      | `icon`        | `Icon`    | -             | Symbol vor dem Text.                                               |
| `BoSidebarMenuItem`      | `tooltip`     | `string`  | `label`       | Text des Tooltips im Symbolstreifen.                               |
| `BoSidebarMenuItem`      | `active`      | `boolean` | `false`       | Markiert die aktuelle Seite.                                       |
| `BoSidebarMenuItem`      | `disabled`    | `boolean` | `false`       | Entfernt das Linkziel.                                             |
| `BoSidebarMenuButton`    | `label`       | `string`  | -             | Text der Schaltfläche.                                             |
| `BoSidebarMenuButton`    | `icon`        | `Icon`    | -             | Symbol vor dem Text.                                               |
| `BoSidebarMenuButton`    | `tooltip`     | `string`  | `label`       | Text des Tooltips im Symbolstreifen.                               |
| `BoSidebarMenuButton`    | `active`      | `boolean` | `false`       | Zeigt den aktiven Stil an.                                         |
| `BoSidebarMenuButton`    | `disabled`    | `boolean` | `false`       | Deaktiviert die Schaltfläche.                                      |
| `BoSidebarMenuAction`    | `label`       | `string`  | `Menu action` | Zugänglicher Name der Aktion.                                      |
| `BoSidebarMenuAction`    | `showOnHover` | `boolean` | `false`       | Blendet die Aktion aus, bis der Mauszeiger über ihrer Zeile steht. |
| `BoSidebarMenuAction`    | `icon`        | `Icon`    | -             | Symbol der Aktion.                                                 |
| `BoSidebarMenuAction`    | `disabled`    | `boolean` | `false`       | Deaktiviert die Aktion.                                            |
| `BoSidebarMenuSubItem`   | `href`        | `string`  | -             | Linkziel. Ohne diesen Wert wird der Slot gerendert.                |
| `BoSidebarMenuSubItem`   | `label`       | `string`  | -             | Linktext.                                                          |
| `BoSidebarMenuSubItem`   | `active`      | `boolean` | `false`       | Markiert die aktuelle Seite.                                       |
| `BoSidebarMenuSubItem`   | `disabled`    | `boolean` | `false`       | Entfernt das Linkziel.                                             |
| `BoSidebarMenuSubButton` | `label`       | `string`  | -             | Text der Schaltfläche.                                             |
| `BoSidebarMenuSubButton` | `icon`        | `Icon`    | -             | Symbol vor dem Text.                                               |
| `BoSidebarMenuSubButton` | `active`      | `boolean` | `false`       | Zeigt den aktiven Stil an.                                         |
| `BoSidebarMenuSubButton` | `disabled`    | `boolean` | `false`       | Deaktiviert die Schaltfläche.                                      |

### Props der Bedienelemente {#control-props}

| Komponente         | Prop    | Typ      | Standardwert     | Beschreibung                        |
| ------------------ | ------- | -------- | ---------------- | ----------------------------------- |
| `BoSidebarTrigger` | `label` | `string` | `Toggle sidebar` | Zugänglicher Name der Schaltfläche. |
| `BoSidebarRail`    | `label` | `string` | `Toggle sidebar` | Zugänglicher Name der Schaltfläche. |

### Events {#events}

| Komponente          | Event              | Payload   | Beschreibung                                                    |
| ------------------- | ------------------ | --------- | --------------------------------------------------------------- |
| `BoSidebarProvider` | `update:collapsed` | `boolean` | Wird ausgelöst, wenn sich der eingeklappte Zustand ändert.      |
| `BoSidebar`         | `update:collapsed` | `boolean` | Wird ausgelöst, wenn sich der eingeklappte Zustand ändert.      |
| `BoSidebarGroup`    | `update:open`      | `boolean` | Wird ausgelöst, wenn die Gruppe geöffnet oder geschlossen wird. |

### Slots {#slots}

Jeder Teil hat einen `default`-Slot, außer `BoSidebarTrigger` und `BoSidebarRail`. `BoSidebarGroup` hat in seinem Header außerdem die Slots `label` und `action`. `BoSidebarMenuItem` und `BoSidebarMenuButton` haben einen `action`-Slot für ein Bedienelement neben der Zeile. Der Default-Slot von `BoSidebarProvider` erhält `collapsed`, `toggle`, `isMobile` und `openMobile`.

### useSidebar {#usesidebar}

Rufen Sie `useSidebar()` in einer Komponente innerhalb von `BoSidebarProvider` oder `BoSidebar` auf.

| Eigenschaft     | Typ                        | Beschreibung                                                         |
| --------------- | -------------------------- | -------------------------------------------------------------------- |
| `collapsed`     | `Ref<boolean>`             | Aktueller eingeklappter Zustand.                                     |
| `sidebarId`     | `Ref<string \| undefined>` | ID des Sidebar-Elements.                                             |
| `isMobile`      | `ComputedRef<boolean>`     | Ob die Sidebar ein Sheet ist.                                        |
| `openMobile`    | `Ref<boolean>`             | Ob das Sheet geöffnet ist.                                           |
| `expanded`      | `ComputedRef<boolean>`     | Ob die Sidebar für Nutzer sichtbar ist.                              |
| `toggle`        | `() => void`               | Klappt die Sidebar ein oder aus oder öffnet oder schließt das Sheet. |
| `setCollapsed`  | `(value: boolean) => void` | Legt den eingeklappten Zustand fest.                                 |
| `setOpenMobile` | `(value: boolean) => void` | Öffnet oder schließt das Sheet.                                      |
