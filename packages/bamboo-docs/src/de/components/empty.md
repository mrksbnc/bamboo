---
title: Empty
description: Weisen Sie darauf hin, dass eine Sammlung noch keine Inhalte hat.
category: feedback
tags: [empty, placeholder, state]
---

<script setup lang="ts">
import { BoButton, BoEmpty, BoIcon } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-empty title="No projects yet" description="Create a project to get started.">
  <template #media><bo-icon icon="folder" size="lg" /></template>
  <template #action><bo-button>Create project</bo-button></template>
</bo-empty>`;
const iconExample = `<bo-empty
  media-variant="icon"
  title="No projects yet"
  description="Create a project to get started."
>
  <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
</bo-empty>`;
const customExample = `<bo-empty>
  <template #default>
    <strong>Nothing matches this filter.</strong>
    <p>Try a broader search.</p>
  </template>
  <template #action><bo-button kind="outline">Clear filters</bo-button></template>
</bo-empty>`;
</script>

# Empty

Verwenden Sie `bo-empty` für eine Sammlung, eine Suche oder eine Ansicht ohne aktuelle Inhalte.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-empty title="No projects yet" description="Create a project to get started.">
    <template #media><bo-icon icon="folder" size="lg" /></template>
    <template #action><bo-button>Create project</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Icon-Kachel {#icon-tile}

Setzen Sie `mediaVariant` auf `icon`, um das Icon auf einer kleinen, abgeschwächten Kachel zu platzieren.

<ExampleFrame :code="iconExample">
  <bo-empty
    media-variant="icon"
    title="No projects yet"
    description="Create a project to get started."
  >
    <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
  </bo-empty>
</ExampleFrame>

## Benutzerdefinierter Inhalt {#custom-content}

Der Standard-Slot ersetzt den erzeugten Titel und die Beschreibung.

<ExampleFrame :code="customExample">
  <bo-empty>
    <template #default>
      <strong>Nothing matches this filter.</strong>
      <p>Try a broader search.</p>
    </template>
    <template #action><bo-button kind="outline">Clear filters</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Titel wird als Text gerendert, nicht als Überschrift. Verwenden Sie den Standard-Slot, wenn die Gliederung der Seite eine Überschrift benötigt.
- Setzen Sie `role="status"`, wenn der leere Zustand nach einer Suche die Ergebnisse ersetzt, damit assistive Technologien ihn ansagen.
- Blenden Sie ein dekoratives Icon im Slot `media` mit `aria-hidden="true"` aus.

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
