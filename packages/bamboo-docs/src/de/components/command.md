---
title: Command
description: Durchsuchen Sie eine Liste von Befehlen, und führen Sie einen davon mit der Tastatur aus.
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

Verwenden Sie `bo-command` für eine Liste von Aktionen, die Benutzer durchsuchen, zum Beispiel eine Befehlspalette. Um einen Formularwert aus einer durchsuchbaren Liste auszuwählen, verwenden Sie [`bo-combobox`](./combobox).

## Grundlegende Verwendung {#basic-usage}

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

## Dialog {#dialog}

Verwenden Sie `bo-command-dialog`, um das Menü über der Seite anzuzeigen. Setzen Sie `autofocus` auf das Suchfeld, damit Benutzer sofort tippen können. Ihre Anwendung öffnet den Dialog, zum Beispiel über ein Tastenkürzel.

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

## Suche {#search}

Ein Element passt, wenn sein `value` und seine `keywords` jedes Wort des Suchtexts enthalten. Groß-/Kleinschreibung und Akzente spielen keine Rolle. Gruppen ohne Treffer werden ausgeblendet, ebenso Trennlinien während einer Suche.

Um zu ändern, wie Elemente abgeglichen werden, setzen Sie `filter`. Um auf einem Server zu suchen, setzen Sie `:should-filter="false"`, binden Sie `v-model:search`, und rendern Sie die Elemente, die Ihr Server zurückgibt.

## Barrierefreiheit {#accessibility}

- Das Suchfeld hat die Rolle `combobox` und behält den Fokus. `aria-activedescendant` verweist auf das hervorgehobene Element.
- Die Nach-oben- und die Nach-unten-Taste wechseln zwischen den Elementen, Pos1 und Ende springen zum ersten und zum letzten Element, und die Eingabetaste führt das Element aus.
- Setzen Sie `aria-label`, um das Suchfeld und die Liste zu benennen.
- Der Dialog hält den Fokus fest, schließt sich mit der Esc-Taste und setzt den Fokus zurück auf das Element, das ihn geöffnet hat.

## API-Referenz {#api-reference}

### Props {#props}

`bo-command` und `bo-command-dialog`:

| Prop             | Typ                                                              | Standardwert        | Beschreibung                                                               |
| ---------------- | ---------------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------- |
| `v-model:search` | `string`                                                         | `''`                | Suchtext.                                                                  |
| `filter`         | `(value: string, search: string, keywords: string[]) => boolean` | Jedes Wort          | Entscheidet, welche Elemente passen.                                       |
| `shouldFilter`   | `boolean`                                                        | `true`              | Blendet die Elemente aus, die nicht passen.                                |
| `loop`           | `boolean`                                                        | `false`             | Lässt die Pfeiltasten am Ende der Liste zum Anfang springen und umgekehrt. |
| `ariaLabel`      | `string`                                                         | `'Commands'`        | Zugänglicher Name.                                                         |
| `id`             | `string`                                                         | Automatisch erzeugt | Element-ID.                                                                |
| `dataTestId`     | `string`                                                         | Automatisch erzeugt | Test-ID-Attribut.                                                          |

`bo-command-dialog` hat außerdem:

| Prop              | Typ       | Standardwert | Beschreibung                                       |
| ----------------- | --------- | ------------ | -------------------------------------------------- |
| `v-model:open`    | `boolean` | `false`      | Öffnungszustand.                                   |
| `closeOnBackdrop` | `boolean` | `true`       | Schließt sich bei einem Klick auf den Hintergrund. |
| `closeOnEscape`   | `boolean` | `true`       | Schließt sich, wenn jemand die Esc-Taste drückt.   |

`bo-command-input`:

| Prop          | Typ       | Standardwert | Beschreibung                                       |
| ------------- | --------- | ------------ | -------------------------------------------------- |
| `placeholder` | `string`  | `undefined`  | Platzhalter des Suchfelds.                         |
| `disabled`    | `boolean` | `false`      | Deaktiviert das Suchfeld.                          |
| `autofocus`   | `boolean` | `false`      | Fokussiert das Suchfeld, wenn es eingebunden wird. |

`bo-command-group`:

| Prop      | Typ      | Standardwert | Beschreibung                                  |
| --------- | -------- | ------------ | --------------------------------------------- |
| `heading` | `string` | `undefined`  | Überschrift und zugänglicher Name der Gruppe. |

`bo-command-item`:

| Prop       | Typ        | Standardwert | Beschreibung                                                              |
| ---------- | ---------- | ------------ | ------------------------------------------------------------------------- |
| `value`    | `string`   | Erforderlich | Text, mit dem die Suche vergleicht.                                       |
| `keywords` | `string[]` | `[]`         | Zusätzliche Wörter, über die die Suche das Element findet.                |
| `disabled` | `boolean`  | `false`      | Verhindert, dass das Element hervorgehoben und ausgewählt wird.           |
| `selected` | `boolean`  | `undefined`  | Markiert die aktuelle Auswahl in einer Liste, die eine Auswahl speichert. |

Jede Komponente hat außerdem `id` und `dataTestId`.

### Events {#events}

| Komponente        | Event    | Payload  | Beschreibung                       |
| ----------------- | -------- | -------- | ---------------------------------- |
| `bo-command-item` | `select` | `string` | Jemand hat das Element ausgewählt. |

### Slots {#slots}

| Komponente                        | Slot      | Beschreibung                                                    |
| --------------------------------- | --------- | --------------------------------------------------------------- |
| `bo-command`, `bo-command-dialog` | `default` | Das Suchfeld und die Liste. Erhält `search` und `visibleCount`. |
| `bo-command-empty`                | `default` | Die Meldung, wenn nichts passt.                                 |
| `bo-command-item`                 | `default` | Der Inhalt des Elements. Standardmäßig ist das sein `value`.    |
| `bo-command-shortcut`             | `default` | Das Tastenkürzel des Elements.                                  |
