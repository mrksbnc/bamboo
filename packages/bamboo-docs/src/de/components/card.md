---
title: Card
description: Fassen Sie zusammengehörige Inhalte auf einer umrandeten Fläche zusammen.
category: layout
tags:
  - card
  - layout
  - content
outline: deep
---

<script setup lang="ts">
import { BoButton, BoCard } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-card title="Project settings" description="Manage access and notifications.">
  <p>Choose which updates you receive.</p>
  <template #footer>
    <bo-button size="sm">Save changes</bo-button>
  </template>
</bo-card>`;

const headerlessExample = `<bo-card>
  <p class="font-medium">A headerless card</p>
  <p>Use the body slot when a generated title is not needed.</p>
</bo-card>`;

const mediaOnlyExample = `<bo-card class="h-64">
  <template #media>
    <div class="h-64 bg-gradient-to-br from-blue-500 to-violet-600" />
  </template>
</bo-card>`;

const headerExample = `<bo-card>
  <template #header>
    <div class="flex items-center justify-between gap-4">
      <div>
        <p class="font-semibold">Custom header</p>
        <p class="text-sm text-bo-muted-foreground">Header content is fully controlled.</p>
      </div>
      <bo-button size="sm" kind="outline">Edit</bo-button>
    </div>
  </template>
  <p>Custom header content can contain actions or other layout.</p>
</bo-card>`;

const footerExample = `<bo-card title="Invite team">
  <p>Send an invitation to a teammate.</p>
  <template #footer>
    <bo-button kind="outline" size="sm">Cancel</bo-button>
    <bo-button size="sm">Send invite</bo-button>
  </template>
</bo-card>`;

const actionExample = `<bo-card title="Sign in" description="Enter your email address.">
  <template #action>
    <bo-button kind="link" size="sm">Sign up</bo-button>
  </template>
  <p>The form goes here.</p>
</bo-card>`;

const contentExample = `<bo-card class="max-w-sm" title="Mountain retreat" description="Three nights in the Alps.">
  <template #media>
    <div class="h-40 bg-linear-to-br from-blue-500 to-violet-600" />
  </template>
  <p>Check-in starts at 3 PM.</p>
</bo-card>`;
</script>

# Card

Verwenden Sie `bo-card` für einen in sich geschlossenen Block aus zusammengehörigen Inhalten, Metadaten, Medien oder Aktionen. Die Komponente liefert die Fläche und das Layout; über ihre Slots bestimmen Sie, wie viel Struktur Sie verwenden.

## Grundlegende Verwendung {#basic-usage}

Wenn Sie `title` und `description` übergeben, wird der Standard-Header erzeugt. Der Standard-Slot wird zum Hauptteil, und `footer` platziert Inhalt darunter.

<ExampleFrame :code="basicExample">
  <bo-card title="Project settings" description="Manage access and notifications.">
    <p>Choose which updates you receive.</p>
    <template #footer>
      <bo-button size="sm">Save changes</bo-button>
    </template>
  </bo-card>
</ExampleFrame>

## Card ohne Header {#headerless-card}

Lassen Sie `title` und `description` weg, wenn der Inhalt für sich allein stehen kann. Der Header wird nur gerendert, wenn eine dieser Props oder der Slot `header` vorhanden ist.

<ExampleFrame :code="headerlessExample">
  <bo-card>
    <p class="font-medium">A headerless card</p>
    <p>Use the body slot when a generated title is not needed.</p>
  </bo-card>
</ExampleFrame>

## Card, deren oberer Bereich nur aus Medien besteht {#media-only-top-filling-card}

Der Slot `media` wird vor dem Hauptteil gerendert und an die Fläche der Card zugeschnitten. Geben Sie der Card und dem Medieninhalt eine explizite Höhe, wenn das Medium den oberen Bereich füllen soll. Wenn der Standard-Slot leer ist, wird kein leerer Wrapper für den Hauptteil gerendert.

<ExampleFrame :code="mediaOnlyExample">
  <bo-card class="h-64">
    <template #media>
      <div class="h-64 bg-gradient-to-br from-blue-500 to-violet-600" />
    </template>
  </bo-card>
</ExampleFrame>

## Medien mit Inhalt {#media-with-content}

Verwenden Sie Medien zusammen mit einem erzeugten Header und Inhalt im Hauptteil für Vorschauen, Zusammenfassungen und andere visuelle Cards.

<ExampleFrame :code="contentExample">
  <bo-card class="max-w-sm" title="Mountain retreat" description="Three nights in the Alps.">
    <template #media>
      <div class="h-40 bg-linear-to-br from-blue-500 to-violet-600" />
    </template>
    <p>Check-in starts at 3 PM.</p>
  </bo-card>
</ExampleFrame>

## Header-Aktion {#header-action}

Verwenden Sie den Slot `action` für ein Steuerelement in der oberen Ecke des Headers, neben dem Titel und der Beschreibung.

<ExampleFrame :code="actionExample">
  <bo-card title="Sign in" description="Enter your email address.">
    <template #action>
      <bo-button kind="link" size="sm">Sign up</bo-button>
    </template>
    <p>The form goes here.</p>
  </bo-card>
</ExampleFrame>

## Header-Slot {#header-slot}

Der Slot `header` ersetzt den erzeugten Titel und die Beschreibung gemeinsam. Verwenden Sie ihn, wenn der Header Aktionen, eine eigene Hierarchie oder ein anderes Layout benötigt.

<ExampleFrame :code="headerExample">
  <bo-card>
    <template #header>
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="font-semibold">Custom header</p>
          <p class="text-sm text-bo-muted-foreground">Header content is fully controlled.</p>
        </div>
        <bo-button size="sm" kind="outline">Edit</bo-button>
      </div>
    </template>
    <p>Custom header content can contain actions or other layout.</p>
  </bo-card>
</ExampleFrame>

## Footer {#footer}

Der Slot `footer` wird nur gerendert, wenn er angegeben ist. Halten Sie zusammengehörige Aktionen beieinander und vermitteln Sie ihre Priorität über Button-Varianten.

<ExampleFrame :code="footerExample">
  <bo-card title="Invite team">
    <p>Send an invitation to a teammate.</p>
    <template #footer>
      <bo-button kind="outline" size="sm">Cancel</bo-button>
      <bo-button size="sm">Send invite</bo-button>
    </template>
  </bo-card>
</ExampleFrame>

## Eigener Inhalt {#custom-content}

Der Standard-Slot akzeptiert beliebigen Inhalt. Cards geben für den Hauptteil weder ein Datenmodell noch ein Interaktionsmuster vor.

## Hinweise zur Verwendung {#usage-guidance}

- Verwenden Sie einen knappen Titel, wenn die Card eine sichtbare Überschrift benötigt; verwenden Sie den Slot `header` für komplexere Überschriften.
- Beschränken Sie den Standard-Slot auf ein zusammenhängendes Thema oder eine Aufgabe.
- Verwenden Sie `media` für Inhalt, der an die Ränder der Card reichen soll, und `footer` für Aktionen unter dem Hauptteil.
- Verwenden Sie eine Card nicht als Ersatz für einen Seitenabschnitt, wenn der Inhalt keine sinnvolle Abgrenzung hat.

## Barrierefreiheit {#accessibility}

- Eine Card hat standardmäßig keine Rolle. Setzen Sie `role="region"` und `aria-label`, wenn die Card ein Abschnitt ist, zu dem Benutzer navigieren.
- Der Titel wird als Text gerendert, nicht als Überschrift. Verwenden Sie den Header-Slot, wenn die Gliederung der Seite eine Überschrift benötigt.

## API-Referenz {#api-reference}

### Props {#props}

| Prop          | Typ                            | Standardwert        | Beschreibung                                   |
| ------------- | ------------------------------ | ------------------- | ---------------------------------------------- |
| `id`          | `string`                       | Automatisch erzeugt | Die ID der Card.                               |
| `dataTestId`  | `string`                       | Automatisch erzeugt | Das Test-ID-Attribut.                          |
| `title`       | `string`                       | -                   | Titel, der im erzeugten Header gerendert wird. |
| `description` | `string`                       | -                   | Ergänzender Text im erzeugten Header.          |
| `role`        | `HTMLAttributes['role']`       | -                   | Barrierefreiheitsrolle des Wurzelelements.     |
| `ariaLabel`   | `HTMLAttributes['aria-label']` | -                   | Zugänglicher Name der Card.                    |

### Slots {#slots}

| Name      | Beschreibung                                                                   |
| --------- | ------------------------------------------------------------------------------ |
| `header`  | Ersetzt den erzeugten Header aus Titel und Beschreibung.                       |
| `action`  | Ein Steuerelement in der oberen Ecke des Headers.                              |
| `media`   | Inhalt, der über dem Hauptteil gerendert wird.                                 |
| `default` | Inhalt des Hauptteils der Card.                                                |
| `footer`  | Inhalt, der unter dem Hauptteil gerendert wird, meist Aktionen oder Metadaten. |
