---
title: Item
description: Zeigen Sie einen Titel, eine Beschreibung, Medien und Aktionen in einer Zeile an.
category: display
tags:
  - item
  - list
  - row
outline: deep
---

<script setup lang="ts">
import { BoAvatar, BoButton, BoIcon, BoItem, BoItemGroup, BoSeparator } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-item
  variant="outline"
  title="Two-factor authentication"
  description="Confirm each sign-in with your phone."
>
  <template #actions>
    <bo-button size="sm" kind="outline">Enable</bo-button>
  </template>
</bo-item>`;

const mediaExample = `<bo-item
  variant="outline"
  media-variant="icon"
  title="Security alert"
  description="New sign-in from an unknown device."
>
  <template #media><bo-icon icon="shield" /></template>
</bo-item>`;

const linkExample = `<bo-item
  variant="outline"
  size="sm"
  title="Visit the documentation"
  href="#link"
>
  <template #actions>
    <bo-icon icon="chevron_right" size="sm" />
  </template>
</bo-item>`;

const groupExample = `<bo-item-group aria-label="Members">
  <bo-item title="Ada" description="Owner">
    <template #media><bo-avatar label="AD" /></template>
  </bo-item>
  <bo-separator decorative />
  <bo-item title="Grace" description="Editor">
    <template #media><bo-avatar label="GR" /></template>
  </bo-item>
</bo-item-group>`;
</script>

# Item

Verwenden Sie `bo-item` für eine Zeile einer Liste, eine Einstellung oder eine Benachrichtigung. Für einen Inhaltsblock mit Header und Inhaltsbereich verwenden Sie [`bo-card`](./card).

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-item
    class="max-w-md"
    variant="outline"
    title="Two-factor authentication"
    description="Confirm each sign-in with your phone."
  >
    <template #actions><bo-button size="sm" kind="outline">Enable</bo-button></template>
  </bo-item>
</ExampleFrame>

Setzen Sie `variant` auf `outline` oder `muted` für eine sichtbare Fläche und `size="sm"` für eine kompaktere Zeile.

## Medien {#media}

Setzen Sie `media-variant="icon"`, um ein Quadrat um ein Symbol zu zeichnen, oder `media-variant="image"`, um ein Bild quadratisch zuzuschneiden. Ein Avatar benötigt keine Medienvariante.

<ExampleFrame :code="mediaExample">
  <bo-item
    class="max-w-md"
    variant="outline"
    media-variant="icon"
    title="Security alert"
    description="New sign-in from an unknown device."
  >
    <template #media><bo-icon icon="shield" /></template>
  </bo-item>
</ExampleFrame>

## Link {#link}

Setzen Sie `href`, um das gesamte Element zu einem Link zu machen. Der Titel ist der Linktext, daher benötigt `href` einen Titel. Schaltflächen im Slot `actions` bleiben vom Link getrennt.

<ExampleFrame :code="linkExample">
  <bo-item class="max-w-md" variant="outline" size="sm" title="Visit the documentation" href="#link">
    <template #actions><bo-icon icon="chevron_right" size="sm" /></template>
  </bo-item>
</ExampleFrame>

## Gruppe {#group}

Umschließen Sie Elemente mit `bo-item-group`, um sie zu einer Liste zu machen.

<ExampleFrame :code="groupExample">
  <bo-item-group class="max-w-md" aria-label="Members">
    <bo-item title="Ada" description="Owner">
      <template #media><bo-avatar label="AD" /></template>
    </bo-item>
    <bo-separator decorative />
    <bo-item title="Grace" description="Editor">
      <template #media><bo-avatar label="GR" /></template>
    </bo-item>
  </bo-item-group>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- `bo-item-group` hat die Rolle `list`, und jedes Element darin hat die Rolle `listitem`. Setzen Sie `aria-label`, um die Liste zu benennen.
- Der Titel wird als Text gerendert, nicht als Überschrift. Verwenden Sie den Slot `title`, wenn die Gliederung der Seite eine Überschrift benötigt.
- Setzen Sie `decorative` auf einer Trennlinie zwischen zwei Elementen, damit die Liste nur Listenelemente enthält.
- Geben Sie einer Schaltfläche im Slot `actions` einen Namen, der das Element identifiziert, zum Beispiel „Ada bearbeiten“.

## API-Referenz {#api-reference}

### Props von `bo-item` {#bo-item-props}

| Prop           | Typ                                 | Standardwert        | Beschreibung                                                         |
| -------------- | ----------------------------------- | ------------------- | -------------------------------------------------------------------- |
| `id`           | `string`                            | Automatisch erzeugt | Element-ID.                                                          |
| `dataTestId`   | `string`                            | Automatisch erzeugt | Test-ID-Attribut.                                                    |
| `title`        | `string`                            | -                   | Titel des Elements.                                                  |
| `description`  | `string`                            | -                   | Text unter dem Titel. Er wird nach zwei Zeilen abgeschnitten.        |
| `href`         | `string`                            | -                   | Adresse, auf die das Element verlinkt. Benötigt einen Titel.         |
| `variant`      | `'default' \| 'outline' \| 'muted'` | `default`           | Fläche des Elements.                                                 |
| `size`         | `'default' \| 'sm'`                 | `default`           | Dichte des Elements.                                                 |
| `mediaVariant` | `'default' \| 'icon' \| 'image'`    | `default`           | Rahmen des Slots `media`.                                            |
| `role`         | `HTMLAttributes['role']`            | -                   | Rolle des Elements. In einer Gruppe ist der Standardwert `listitem`. |
| `ariaLabel`    | `HTMLAttributes['aria-label']`      | -                   | Zugänglicher Name des Elements.                                      |

### Slots von `bo-item` {#bo-item-slots}

| Slot      | Beschreibung                                   |
| --------- | ---------------------------------------------- |
| `header`  | Inhalt über der Zeile, über die volle Breite.  |
| `media`   | Symbol, Avatar oder Bild.                      |
| `title`   | Ersetzt den Text des Titels.                   |
| `default` | Ersetzt die Beschreibung.                      |
| `actions` | Schaltflächen oder Symbole am Ende der Zeile.  |
| `footer`  | Inhalt unter der Zeile, über die volle Breite. |

### `bo-item-group` {#bo-item-group}

| Prop / Slot  | Typ                            | Standardwert        | Beschreibung                 |
| ------------ | ------------------------------ | ------------------- | ---------------------------- |
| `id`         | `string`                       | Automatisch erzeugt | Element-ID.                  |
| `dataTestId` | `string`                       | Automatisch erzeugt | Test-ID-Attribut.            |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                   | Zugänglicher Name der Liste. |
| `default`    | Slot                           | -                   | Die Elemente.                |
