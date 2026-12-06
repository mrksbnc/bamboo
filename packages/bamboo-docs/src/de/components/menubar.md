---
title: Menubar
description: Ordne Anwendungsmenüs in einer schwebenden, responsiven Leiste an.
category: navigation
tags:
  - menubar
  - menu
  - navigation
  - responsive
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoButton,
  BoMenubar,
  BoMenubarItem,
  BoMenubarLabel,
  BoMenubarSeparator,
  BoMenubarSubTrigger,
  BoMenubarTrigger,
} from '@mrksbnc/bamboo-vue';

const selected = ref('No item selected');

const basicExample = `<bo-menubar aria-label="Workspace menu">
  <template #start><strong class="px-2 text-sm">Bamboo</strong></template>
  <template #main>
    <bo-menubar-trigger label="Workspace">
      <bo-menubar-item value="overview" @select="selected = 'Overview'">Overview</bo-menubar-item>
      <bo-menubar-item value="settings" @select="selected = 'Settings'">Settings</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Help">
      <bo-menubar-item value="docs">Documentation</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
  <template #end><bo-button size="sm" kind="outline">Account</bo-button></template>
</bo-menubar>`;

const slotsExample = `<bo-menubar aria-label="Workspace">
  <template #start><span class="px-2 text-sm">Workspace</span></template>
  <template #main>
    <bo-menubar-trigger>
      <template #trigger>Projects</template>
      <bo-menubar-item value="all">All projects</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
  <template #end><span class="px-2 text-sm">Online</span></template>
</bo-menubar>`;

const submenuExample = `<bo-menubar aria-label="View menu">
  <template #main>
    <bo-menubar-trigger label="View">
      <bo-menubar-label>Panels</bo-menubar-label>
      <bo-menubar-item icon="columns" value="sidebar">Sidebar</bo-menubar-item>
      <bo-menubar-separator />
      <bo-menubar-sub-trigger value="More">
        <template #trigger>More options</template>
        <bo-menubar-item value="focus">Focus mode</bo-menubar-item>
      </bo-menubar-sub-trigger>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const itemsExample = `<bo-menubar>
  <template #main>
    <bo-menubar-trigger label="Actions">
      <bo-menubar-item icon="download" shortcut="Ctrl+D" value="download">
        Download
      </bo-menubar-item>
      <bo-menubar-item inset value="rename">Rename</bo-menubar-item>
      <bo-menubar-item inset disabled value="unavailable">Unavailable</bo-menubar-item>
      <bo-menubar-item inset variant="destructive" value="delete">Delete</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const placementExample = `<bo-menubar placement="bottom" aria-label="Bottom menu">
  <template #main>
    <bo-menubar-trigger label="Menu">
      <bo-menubar-item value="one">First item</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const responsiveExample = `<bo-menubar class="w-[calc(100vw-2rem)]" aria-label="Responsive menu">
  <template #start><strong class="px-2 text-sm">Brand</strong></template>
  <template #main>
    <bo-menubar-trigger label="Overview">
      <bo-menubar-item value="dashboard">Dashboard</bo-menubar-item>
      <bo-menubar-item value="activity">Activity</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Projects">
      <bo-menubar-item value="all-projects">All projects</bo-menubar-item>
      <bo-menubar-item value="new-project">New project</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Reports">
      <bo-menubar-item value="monthly">Monthly</bo-menubar-item>
      <bo-menubar-item value="yearly">Yearly</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Settings">
      <bo-menubar-item value="profile">Profile</bo-menubar-item>
      <bo-menubar-item value="billing">Billing</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const keyboardExample = `<bo-menubar aria-label="Keyboard menu">
  <template #main>
    <bo-menubar-trigger label="Workspace">
      <bo-menubar-item value="overview">Overview</bo-menubar-item>
      <bo-menubar-item value="settings">Settings</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Help">
      <bo-menubar-item value="docs">Documentation</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;
</script>

# Menubar

`bo-menubar` ist die Menüimplementierung auf Anwendungsebene. Standardmäßig wird sie als schwebende, zentrierte obere Leiste gerendert, deren Menüs sich unter dem jeweiligen Auslöser der obersten Ebene öffnen. Verwende sie für Befehle in Editoren, Arbeitsbereichen oder der Produktnavigation, nicht für gewöhnliche Seitenlinks.

## Grundlegende Verwendung {#basic-usage}

Platziere die Menüs der obersten Ebene in `bo-menubar-trigger`. Jeder Auslöser besitzt seine eigenen Menüelemente, und das Öffnen eines Auslösers schließt einen anderen.

<ExampleFrame :code="basicExample">
  <div class="flex min-h-24 w-full flex-col gap-4">
    <bo-menubar aria-label="Workspace menu">
      <template #start><strong class="px-2 text-sm">Bamboo</strong></template>
      <template #main>
        <bo-menubar-trigger label="Workspace">
          <bo-menubar-item value="overview" @select="selected = 'Overview'">Overview</bo-menubar-item>
          <bo-menubar-item value="settings" @select="selected = 'Settings'">Settings</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Help">
          <bo-menubar-item value="docs">Documentation</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
      <template #end><bo-button size="sm" kind="outline">Account</bo-button></template>
    </bo-menubar>
    <span class="text-sm text-bo-muted-foreground">{{ selected }}</span>
  </div>
</ExampleFrame>

## Schwebende Platzierung {#floating-placement}

Der Standardstil `placement="top"` fixiert die Leiste vier Abstandseinheiten unterhalb des oberen Viewport-Rands. Setze `placement="bottom"`, um sie stattdessen über dem unteren Rand schweben zu lassen. Der Menüinhalt folgt dem gewählten Rand.

<ExampleFrame :code="placementExample">
  <div class="min-h-24 w-full">
    <bo-menubar placement="bottom" aria-label="Bottom menu">
      <template #main>
        <bo-menubar-trigger label="Menu">
          <bo-menubar-item value="one">First item</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Slots {#slots}

Verwende `start`, `main` und `end`, um die Leiste in Bereiche für Marke, Menü und abschließende Aktionen aufzuteilen. `left` und `right` sind Aliasse für `start` und `end`; der Default-Slot ist der Fallback für `main`. Der Auslöser hat außerdem einen Slot `trigger` für eigene Inhalte.

<ExampleFrame :code="slotsExample">
  <div class="min-h-24 w-full">
    <bo-menubar aria-label="Workspace">
      <template #start><span class="px-2 text-sm">Workspace</span></template>
      <template #main>
        <bo-menubar-trigger>
          <template #trigger>Projects</template>
          <bo-menubar-item value="all">All projects</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
      <template #end><span class="px-2 text-sm">Online</span></template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Untermenüs, Beschriftungen und Trennlinien {#submenus-labels-and-separators}

Verwende `bo-menubar-label` und `bo-menubar-separator`, um ein Menü zu gliedern. `bo-menubar-sub-trigger` öffnet ein verschachteltes Menü; sein Default-Slot enthält die verschachtelten Elemente, und sein Slot `trigger` steuert die sichtbare Beschriftung.

<ExampleFrame :code="submenuExample">
  <div class="min-h-32 w-full">
    <bo-menubar aria-label="View menu">
      <template #main>
        <bo-menubar-trigger label="View">
          <bo-menubar-label>Panels</bo-menubar-label>
          <bo-menubar-item icon="columns" value="sidebar">Sidebar</bo-menubar-item>
          <bo-menubar-separator />
          <bo-menubar-sub-trigger value="More">
            <template #trigger>More options</template>
            <bo-menubar-item value="focus">Focus mode</bo-menubar-item>
          </bo-menubar-sub-trigger>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Zustände und Darstellung von Elementen {#item-states-and-presentation}

Setze `icon`, um ein Symbol vor der Beschriftung anzuzeigen, und `shortcut`, um ein Tastenkürzel dahinter anzuzeigen. Setze `inset` für ein Element ohne Symbol, um es an den Elementen mit Symbol auszurichten. Setze `disabled` für ein Element, das nicht verfügbar ist, und `variant="destructive"` für ein Element, das Daten löscht.

<ExampleFrame :code="itemsExample">
  <div class="min-h-24 w-full">
    <bo-menubar>
      <template #main>
        <bo-menubar-trigger label="Actions">
          <bo-menubar-item icon="download" shortcut="Ctrl+D" value="download">
            Download
          </bo-menubar-item>
          <bo-menubar-item inset value="rename">Rename</bo-menubar-item>
          <bo-menubar-item inset disabled value="unavailable">Unavailable</bo-menubar-item>
          <bo-menubar-item inset variant="destructive" value="delete">Delete</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Responsives Verhalten {#responsive-behavior}

Die schwebende Leiste ist auf den Viewport begrenzt. Ihr Bereich `main` scrollt horizontal, wenn die Auslöser nicht hineinpassen; die Bereiche `start` und `end` bleiben kompakt. Füge bei Bedarf eine eigene Klasse hinzu, um eine breitere, begrenzte Leiste festzulegen.

<ExampleFrame :code="responsiveExample">
  <div class="min-h-24 w-full">
    <bo-menubar class="w-[calc(100vw-2rem)]" aria-label="Responsive menu">
      <template #start><strong class="px-2 text-sm">Brand</strong></template>
      <template #main>
        <bo-menubar-trigger label="Overview">
          <bo-menubar-item value="dashboard">Dashboard</bo-menubar-item>
          <bo-menubar-item value="activity">Activity</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Projects">
          <bo-menubar-item value="all-projects">All projects</bo-menubar-item>
          <bo-menubar-item value="new-project">New project</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Reports">
          <bo-menubar-item value="monthly">Monthly</bo-menubar-item>
          <bo-menubar-item value="yearly">Yearly</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Settings">
          <bo-menubar-item value="profile">Profile</bo-menubar-item>
          <bo-menubar-item value="billing">Billing</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Tastaturinteraktion {#keyboard-interaction}

- Auf einem Auslöser der obersten Ebene öffnet `Enter`, `Space` oder `ArrowDown` das Menü und fokussiert das erste aktivierte Element; `ArrowUp` öffnet es beim letzten Element.
- Die Leiste ist ein einzelner Tabstopp. `ArrowLeft` und `ArrowRight` verschieben den Fokus zwischen den aktivierten Auslösern der obersten Ebene und öffnen das nächste Menü, wenn bereits eines geöffnet ist. `Home` und `End` springen zum ersten und letzten Auslöser.
- Innerhalb eines Menüs wechseln `ArrowUp`, `ArrowDown`, `Home` und `End` zwischen den aktivierten Elementen. `ArrowLeft` und `ArrowRight` öffnen das vorherige oder nächste Menü.
- `Enter`, `Space` oder `ArrowRight` öffnet ein Untermenü; `ArrowLeft` oder `Escape` schließt es und gibt den Fokus an seinen Auslöser zurück.
- `Escape` schließt das aktive Menü der obersten Ebene und gibt den Fokus an seinen Auslöser zurück. `Tab` schließt es und verlässt die Leiste.
- Solange ein Menü geöffnet ist, öffnet das Zeigen auf einen anderen Auslöser dessen Menü.

<ExampleFrame :code="keyboardExample">
  <div class="min-h-24 w-full">
    <bo-menubar aria-label="Keyboard menu">
      <template #main>
        <bo-menubar-trigger label="Workspace">
          <bo-menubar-item value="overview">Overview</bo-menubar-item>
          <bo-menubar-item value="settings">Settings</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Help">
          <bo-menubar-item value="docs">Documentation</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Hinweise zur Verwendung {#usage-guidance}

- Gib der Menubar ein aussagekräftiges `aria-label`, wenn die Seite weitere Navigations-Landmarks enthält.
- Verwende Menüelemente für Befehle und Untermenüs für zusammengehörige Befehlsgruppen.
- Halte Beschriftungen kurz, damit die schwebende Leiste auch bei geringer Breite bedienbar bleibt.
- Verwende eine Menubar nicht als Ersatz für eine responsive Seitennavigation.

## API-Referenz {#api-reference}

### Props von `BoMenubar` {#bomenubar-props}

| Prop         | Typ                  | Standardwert        | Beschreibung                                          |
| ------------ | -------------------- | ------------------- | ----------------------------------------------------- |
| `id`         | `string`             | Automatisch erzeugt | Die ID der Menubar.                                   |
| `dataTestId` | `string`             | Automatisch erzeugt | Das Test-ID-Attribut.                                 |
| `ariaLabel`  | `string`             | `Menu bar`          | Zugänglicher Name der Menubar.                        |
| `placement`  | `BoMenubarPlacement` | `top`               | Rand, an dem die Leiste schwebt: `top` oder `bottom`. |

### Slots von `BoMenubar` {#bomenubar-slots}

| Name      | Beschreibung                                                 |
| --------- | ------------------------------------------------------------ |
| `start`   | Inhalt am Anfang der Leiste.                                 |
| `left`    | Alias, der verwendet wird, wenn `start` nicht angegeben ist. |
| `main`    | Auslöser der Menüs der obersten Ebene.                       |
| `default` | Fallback-Inhalt für den Bereich `main`.                      |
| `end`     | Inhalt am Ende der Leiste.                                   |
| `right`   | Alias, der verwendet wird, wenn `end` nicht angegeben ist.   |

### Props und Model von `BoMenubarTrigger` {#bomenubartrigger-props-and-model}

| Name         | Typ       | Standardwert        | Beschreibung                                       |
| ------------ | --------- | ------------------- | -------------------------------------------------- |
| `id`         | `string`  | Automatisch erzeugt | ID des Auslösers.                                  |
| `dataTestId` | `string`  | Automatisch erzeugt | Das Test-ID-Attribut.                              |
| `label`      | `string`  | -                   | Text des Auslösers, wenn der Slot `trigger` fehlt. |
| `disabled`   | `boolean` | `false`             | Verhindert das Öffnen und den Tastaturfokus.       |
| `open`       | `boolean` | `false`             | Geöffneter Zustand, verwendet von `v-model:open`.  |

| Event         | Payload   | Beschreibung                                                |
| ------------- | --------- | ----------------------------------------------------------- |
| `update:open` | `boolean` | Wird ausgelöst, wenn sich dieses Menü öffnet oder schließt. |

| Slot      | Beschreibung                                        |
| --------- | --------------------------------------------------- |
| `trigger` | Sichtbarer Inhalt des Auslösers der obersten Ebene. |
| `default` | Menüelemente und Menü-Grundbausteine.               |

### Props und Events von `BoMenubarItem` {#bomenubaritem-props-and-events}

| Prop         | Typ                          | Standardwert        | Beschreibung                                       |
| ------------ | ---------------------------- | ------------------- | -------------------------------------------------- |
| `id`         | `string`                     | Automatisch erzeugt | ID des Elements.                                   |
| `dataTestId` | `string`                     | Automatisch erzeugt | Das Test-ID-Attribut.                              |
| `value`      | `string \| number`           | -                   | Wert, der bei der Auswahl übergeben wird.          |
| `disabled`   | `boolean`                    | `false`             | Verhindert Auswahl und Fokus.                      |
| `icon`       | `Icon`                       | -                   | Symbol vor dem Inhalt des Elements.                |
| `shortcut`   | `string`                     | -                   | Tastaturhinweis am Ende des Elements.              |
| `inset`      | `boolean`                    | `false`             | Richtet das Element an Elementen mit Symbolen aus. |
| `variant`    | `'default' \| 'destructive'` | `default`           | Darstellungsvariante des Elements.                 |

| Event    | Payload                         | Beschreibung                                      |
| -------- | ------------------------------- | ------------------------------------------------- |
| `select` | `string \| number \| undefined` | Wird ausgelöst, wenn das Element ausgewählt wird. |

### Weitere Komponenten {#other-components}

| Komponente            | Props / Model                       | Slots                | Beschreibung                                 |
| --------------------- | ----------------------------------- | -------------------- | -------------------------------------------- |
| `BoMenubarSubTrigger` | `value`, `disabled`, `v-model:open` | `trigger`, `default` | Öffnet ein verschachteltes Menü.             |
| `BoMenubarLabel`      | `id`, `dataTestId`                  | `default`            | Nicht interaktive Menübeschriftung.          |
| `BoMenubarSeparator`  | `id`, `dataTestId`                  | -                    | Visuelle und semantische Trennlinie im Menü. |

`BoMenubarSubTrigger` löst außerdem `update:open` aus, wenn sich der Zustand seines verschachtelten Menüs ändert.
