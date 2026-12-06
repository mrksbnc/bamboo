---
title: Context Menu
description: Ein per Zeiger und Tastatur bedienbares Menü für kontextbezogene Aktionen.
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

`bo-context-menu` öffnet bei einem Rechtsklick auf den Auslöser ein Menü an der Zeigerposition. Der Inhalt wird nach `body` teleportiert und erhält Menüsemantik.

## Grundlegende Verwendung {#basic-usage}

Lege die Fläche, die das Menü öffnet, in `bo-context-menu-trigger` und die Elemente in `bo-context-menu-content`. Ein Element löst `select` aus, wenn jemand es auswählt, und das Menü schließt sich. Setze `variant="destructive"` für ein Element, das Daten löscht, und trenne es mit `bo-context-menu-separator` von den anderen Elementen.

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

## Checkboxen und Radio-Elemente {#checkboxes-and-radio-items}

Elemente schließen das Menü nach der Auswahl. Checkbox-Elemente verwenden `v-model:checked`; Radio-Elemente müssen sich in einer `bo-context-menu-radio-group` befinden und verwenden `v-model:value` auf dieser Gruppe.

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

## Tastenkürzel und Untermenüs {#shortcuts-and-submenus}

Setze `shortcut`, um das Tastenkürzel eines Elements anzuzeigen. Das Menü zeigt nur den Text an: Deine Anwendung reagiert auf die Tasten. Fasse zusammengehörige Elemente in einem `bo-context-menu-sub` zusammen. Verwende höchstens eine Ebene von Untermenüs.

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

## Deaktivierte und eingerückte Elemente {#disabled-and-inset-items}

Setze `disabled` für ein Element, das gerade nicht verfügbar ist. Es bleibt im Menü, damit Benutzer wissen, dass es die Aktion gibt, aber sie können es weder fokussieren noch auswählen. Setze `inset` für Elemente und Beschriftungen, um sie am Text von Kontrollkästchen- und Optionselementen auszurichten.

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

## Barrierefreiheit {#accessibility}

- Die Pfeiltasten, <kbd>Pos1</kbd> und <kbd>Ende</kbd> wechseln zwischen allen aktivierten Elementen, einschließlich Checkbox- und Radio-Elementen. <kbd>Esc-Taste</kbd> schließt das Menü. <kbd>Tabulatortaste</kbd> verlässt ein geöffnetes Menü nicht.
- <kbd>Pfeiltaste rechts</kbd> öffnet ein Untermenü und fokussiert dessen erstes Element. <kbd>Pfeiltaste links</kbd> oder <kbd>Esc-Taste</kbd> schließt es. Bei Text von rechts nach links sind die Pfeiltasten vertauscht.
- Der Fokus wechselt beim Öffnen in das Menü. Beim Schließen kehrt der Fokus zu dem Element zurück, das ihn vorher hatte.
- Das Menü wird wieder in den sichtbaren Bereich verschoben, wenn es über einen Rand des Viewports hinausragen würde.
- Biete jede Aktion zusätzlich an anderer Stelle an, weil ein Kontextmenü erst sichtbar ist, wenn jemand es öffnet.

## API-Referenz {#api-reference}

| Komponente / Prop           | Typ                          | Standardwert | Beschreibung                                                                                                |
| --------------------------- | ---------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------- |
| `BoContextMenu`             | Komponente                   | -            | Wurzelkontext und geöffneter Zustand.                                                                       |
| `open`                      | `boolean`                    | `false`      | Sichtbarkeit, verwendet von `v-model:open`.                                                                 |
| `closeOnOutside`            | `boolean`                    | `true`       | Schließt das Menü bei einem Zeigerereignis außerhalb des Inhalts.                                           |
| `closeOnEscape`             | `boolean`                    | `true`       | Schließt das Menü, wenn die Esc-Taste gedrückt wird.                                                        |
| `BoContextMenuTrigger`      | Komponente                   | -            | Bereich, der auf `contextmenu` reagiert.                                                                    |
| `BoContextMenuContent`      | Komponente                   | -            | Teleportierter Menüinhalt.                                                                                  |
| `BoContextMenuItem`         | Komponente                   | -            | Auswählbares Element; löst `select` aus.                                                                    |
| `disabled`                  | `boolean`                    | `false`      | Verhindert die Auswahl des Elements.                                                                        |
| `inset`                     | `boolean`                    | `false`      | Wendet eingerückte Darstellung auf das Element an.                                                          |
| `variant`                   | `'default' \| 'destructive'` | `default`    | Visuelle Variante des Elements.                                                                             |
| `shortcut`                  | `string`                     | -            | Das Tastenkürzel, das ein Element anzeigt.                                                                  |
| `BoContextMenuCheckboxItem` | Komponente                   | -            | Umschaltbares Element mit `v-model:checked`.                                                                |
| `BoContextMenuRadioGroup`   | Komponente                   | -            | Stellt Radio-Elementen einen String- oder Zahlenwert bereit. Benenne die Gruppe mit `ariaLabel`.            |
| `BoContextMenuRadioItem`    | Komponente                   | -            | Radio-Element mit erforderlichem `value`.                                                                   |
| `BoContextMenuSub`          | Komponente                   | -            | Untermenü mit der Prop `label` oder dem Slot `trigger`; unterstützt `disabled`, `inset` und `v-model:open`. |
| `BoContextMenuLabel`        | Komponente                   | -            | Nicht interaktive Beschriftung; unterstützt `inset`.                                                        |
| `BoContextMenuSeparator`    | Komponente                   | -            | Trennlinie im Menü.                                                                                         |

Die Prop `role` von `BoContextMenuContent` legt die Rolle des Menüs fest, standardmäßig `menu`.
