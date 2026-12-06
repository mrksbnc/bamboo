---
title: Item
description: Zeige einen Titel, eine Beschreibung, Medien und Aktionen in einer Zeile an.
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


const variantsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-item title="Default" description="No border and no background." />
  <bo-item variant="outline" title="Outline" description="A border around the item." />
  <bo-item variant="muted" title="Muted" description="A muted background." />
</div>`;

const sizesExample = `<div class="grid w-full max-w-md gap-3">
  <bo-item variant="outline" title="Default size" description="16px of padding on every side.">
    <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
  </bo-item>
  <bo-item variant="outline" size="sm" title="Small size" description="12px of padding above and below.">
    <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
  </bo-item>
</div>`;
</script>

# Item

Verwende `bo-item` für eine Zeile einer Liste, eine Einstellung oder eine Benachrichtigung. Für einen Inhaltsblock mit Header und Inhaltsbereich verwendest du [`bo-card`](./card).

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

## Varianten {#variants}

Die Variante `default` hat weder Rahmen noch Hintergrund, sodass das Element mit seinem Container verschmilzt. Verwende sie in einer Gruppe oder einer Karte, die schon eine Fläche zeichnet. Die Variante `outline` fügt einen Rahmen hinzu, die Variante `muted` einen gedämpften Hintergrund.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-item title="Default" description="No border and no background." />
    <bo-item variant="outline" title="Outline" description="A border around the item." />
    <bo-item variant="muted" title="Muted" description="A muted background." />
  </div>
</ExampleFrame>

## Größen {#sizes}

Die Größe `default` hat einen Innenabstand von 16 px und einen Abstand von 16 px zwischen Medien, Text und Aktionen. Die Größe `sm` hat einen vertikalen Innenabstand von 12 px und einen Abstand von 10 px, für eine kompaktere Liste.

<ExampleFrame :code="sizesExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-item variant="outline" title="Default size" description="16px of padding on every side.">
      <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
    </bo-item>
    <bo-item variant="outline" size="sm" title="Small size" description="12px of padding above and below.">
      <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
    </bo-item>
  </div>
</ExampleFrame>

## Medien {#media}

Setze `media-variant="icon"`, um ein Quadrat um ein Symbol zu zeichnen, oder `media-variant="image"`, um ein Bild quadratisch zuzuschneiden. Ein Avatar benötigt keine Medienvariante.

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

Setze `href`, um das gesamte Element zu einem Link zu machen. Der Titel ist der Linktext, daher benötigt `href` einen Titel. Schaltflächen im Slot `actions` bleiben vom Link getrennt.

<ExampleFrame :code="linkExample">
  <bo-item class="max-w-md" variant="outline" size="sm" title="Visit the documentation" href="#link">
    <template #actions><bo-icon icon="chevron_right" size="sm" /></template>
  </bo-item>
</ExampleFrame>

## Gruppe {#group}

Umschließe Elemente mit `bo-item-group`, um sie zu einer Liste zu machen.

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

- `bo-item-group` hat die Rolle `list`, und jedes Element darin hat die Rolle `listitem`. Setze `aria-label`, um die Liste zu benennen.
- Der Titel wird als Text gerendert, nicht als Überschrift. Verwende den Slot `title`, wenn die Gliederung der Seite eine Überschrift benötigt.
- Setze `decorative` auf einer Trennlinie zwischen zwei Elementen, damit die Liste nur Listenelemente enthält.
- Gib einer Schaltfläche im Slot `actions` einen Namen, der das Element identifiziert, zum Beispiel „Ada bearbeiten“.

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
