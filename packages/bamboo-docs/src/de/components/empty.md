---
title: Empty
description: Weise darauf hin, dass eine Sammlung noch keine Inhalte hat.
category: feedback
tags: [empty, placeholder, state]
---

<script setup lang="ts">
import { BoButton, BoEmpty, BoIcon } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-empty title="No projects yet" description="Create a project to get started.">
  <template #media><bo-icon icon="folder" size="lg" aria-hidden="true" /></template>
  <template #action><bo-button>Create project</bo-button></template>
</bo-empty>`;
const iconExample = `<bo-empty
  media-variant="icon"
  title="No projects yet"
  description="Create a project to get started."
>
  <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
</bo-empty>`;
const borderExample = `<bo-empty class="border" title="Drop files here" description="Upload PDF or image files up to 10 MB.">
  <template #media><bo-icon icon="upload" size="lg" aria-hidden="true" /></template>
  <template #action><bo-button kind="outline">Choose files</bo-button></template>
</bo-empty>`;
const actionsExample = `<bo-empty media-variant="icon" title="No invoices" description="Create an invoice or import one from a file.">
  <template #media><bo-icon icon="file_text" aria-hidden="true" /></template>
  <template #action>
    <bo-button>Create invoice</bo-button>
    <bo-button kind="outline">Import</bo-button>
  </template>
</bo-empty>`;
const customExample = `<bo-empty>
  <template #default>
    <p class="font-medium">Nothing matches this filter.</p>
    <p class="text-sm text-bo-muted-foreground">Try a broader search.</p>
  </template>
  <template #action><bo-button kind="outline">Clear filters</bo-button></template>
</bo-empty>`;
</script>

# Empty

Verwende `bo-empty` für eine Sammlung, eine Suche oder eine Ansicht ohne aktuelle Inhalte.

## Grundlegende Verwendung {#basic-usage}

Setze `title` und `description`, und füge ein Icon im Slot `media` und eine Schaltfläche im Slot `action` hinzu.

<ExampleFrame :code="basicExample">
  <bo-empty title="No projects yet" description="Create a project to get started.">
    <template #media><bo-icon icon="folder" size="lg" aria-hidden="true" /></template>
    <template #action><bo-button>Create project</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Icon-Kachel {#icon-tile}

Setze `mediaVariant` auf `icon`, um das Icon auf einer kleinen, abgeschwächten Kachel zu platzieren.

<ExampleFrame :code="iconExample">
  <bo-empty
    media-variant="icon"
    title="No projects yet"
    description="Create a project to get started."
  >
    <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
  </bo-empty>
</ExampleFrame>

## Gestrichelter Rahmen {#dashed-border}

Der leere Zustand hat einen gestrichelten Rahmenstil, aber keine Rahmenbreite. Füge die Klasse `border` hinzu, um den Rahmen anzuzeigen, zum Beispiel um eine Ablagefläche.

<ExampleFrame :code="borderExample">
  <bo-empty class="border" title="Drop files here" description="Upload PDF or image files up to 10 MB.">
    <template #media><bo-icon icon="upload" size="lg" aria-hidden="true" /></template>
    <template #action><bo-button kind="outline">Choose files</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Mehrere Aktionen {#several-actions}

Der Slot `action` ordnet seine Inhalte in einer Zeile mit 8 px Abstand an. Setze die Hauptaktion an den Anfang.

<ExampleFrame :code="actionsExample">
  <bo-empty media-variant="icon" title="No invoices" description="Create an invoice or import one from a file.">
    <template #media><bo-icon icon="file_text" aria-hidden="true" /></template>
    <template #action>
      <bo-button>Create invoice</bo-button>
      <bo-button kind="outline">Import</bo-button>
    </template>
  </bo-empty>
</ExampleFrame>

## Benutzerdefinierter Inhalt {#custom-content}

Der Standard-Slot ersetzt den erzeugten Titel und die Beschreibung.

<ExampleFrame :code="customExample">
  <bo-empty>
    <template #default>
      <p class="font-medium">Nothing matches this filter.</p>
      <p class="text-sm text-bo-muted-foreground">Try a broader search.</p>
    </template>
    <template #action><bo-button kind="outline">Clear filters</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Titel wird als Text gerendert, nicht als Überschrift. Verwende den Standard-Slot, wenn die Gliederung der Seite eine Überschrift benötigt.
- Setze `role="status"`, wenn der leere Zustand nach einer Suche die Ergebnisse ersetzt, damit assistive Technologien ihn ansagen.
- Blende ein dekoratives Icon im Slot `media` mit `aria-hidden="true"` aus.

## API-Referenz {#api-reference}

| Prop / Slot             | Typ                   | Standardwert        | Beschreibung                               |
| ----------------------- | --------------------- | ------------------- | ------------------------------------------ |
| `id` / `dataTestId`     | `string`              | Automatisch erzeugt | Attribute des Wurzelelements.              |
| `title` / `description` | `string`              | -                   | Erzeugter Titel und ergänzender Text.      |
| `mediaVariant`          | `'default' \| 'icon'` | `default`           | Das Aussehen der Medien.                   |
| `role` / `ariaLabel`    | `string`              | -                   | Semantik des Wurzelelements.               |
| `media`                 | Slot                  | -                   | Icon, Bild oder anderes visuelles Element. |
| `default`               | Slot                  | -                   | Ersetzt den erzeugten Text.                |
| `action`                | Slot                  | -                   | Primäre oder sekundäre Aktionen.           |
