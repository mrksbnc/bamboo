---
title: Combobox
description: Wählen Sie eine oder mehrere Optionen aus einer durchsuchbaren Liste.
category: form
tags:
  - combobox
  - autocomplete
  - select
  - search
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCombobox, BoField } from '@mrksbnc/bamboo-vue';

const framework = ref<string>();
const picked = ref(['nuxt', 'astro']);
const zone = ref('cet');

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'svelte', label: 'SvelteKit' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' },
];

const zones = [
  { value: 'cet', label: 'Budapest', description: 'UTC+1', group: 'Europe', keywords: ['Hungary'] },
  { value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
  { value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
];

const basicExample = `<bo-combobox
  v-model="framework"
  :options="[
    { value: 'next', label: 'Next.js' },
    { value: 'svelte', label: 'SvelteKit' },
    { value: 'nuxt', label: 'Nuxt' },
    { value: 'astro', label: 'Astro' },
  ]"
  clearable
  aria-label="Framework"
  placeholder="Select framework..."
  search-placeholder="Search framework..."
/>`;

const multipleExample = `<bo-combobox
  v-model="picked"
  :options="frameworks"
  multiple
  aria-label="Frameworks"
/>`;

const groupExample = `<bo-field v-slot="field" label="Time zone">
  <bo-combobox
    v-bind="field"
    v-model="zone"
    :options="[
      {
        value: 'cet',
        label: 'Budapest',
        description: 'UTC+1',
        group: 'Europe',
        keywords: ['Hungary'],
      },
      { value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
      { value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
    ]"
    full-width
  />
</bo-field>`;
</script>

# Combobox

Verwenden Sie `bo-combobox` für eine Auswahl aus einer Liste, die lang genug ist, um sie zu durchsuchen. Für eine kurze Liste verwenden Sie [`bo-select`](./select). Für Aktionen verwenden Sie [`bo-command`](./command).

## Grundlegende Verwendung {#basic-usage}

Setzen Sie `clearable`, damit Benutzer ihre Auswahl entfernen können.

<ExampleFrame :code="basicExample">
  <bo-combobox
    v-model="framework"
    :options="frameworks"
    clearable
    aria-label="Framework"
    placeholder="Select framework..."
    search-placeholder="Search framework..."
  />
</ExampleFrame>

## Mehrere Werte {#several-values}

Mit `multiple` ist der Wert eine Liste, und das Panel bleibt nach jeder Auswahl geöffnet.

<ExampleFrame :code="multipleExample">
  <bo-combobox v-model="picked" :options="frameworks" multiple aria-label="Frameworks" />
</ExampleFrame>

## Gruppen in einem Feld {#groups-in-a-field}

Optionen mit derselben `group` werden unter einer Überschrift aufgelistet. Platzieren Sie die Combobox in einem [`bo-field`](./field), um eine Beschriftung, eine Beschreibung oder einen Fehler hinzuzufügen.

<ExampleFrame :code="groupExample">
  <bo-field v-slot="field" class="max-w-xs" label="Time zone">
    <bo-combobox v-bind="field" v-model="zone" :options="zones" full-width />
  </bo-field>
</ExampleFrame>

## Suche auf einem Server {#search-on-a-server}

Setzen Sie `:should-filter="false"`, binden Sie `v-model:search` und ersetzen Sie `options` durch das Ergebnis jeder Anfrage.

## Barrierefreiheit {#accessibility}

- Der Auslöser hat die Rolle `combobox` und öffnet ein Panel mit einem Suchfeld und einer Liste. Der Fokus wechselt in das Suchfeld und kehrt zum Auslöser zurück, wenn sich das Panel schließt.
- Die Nach-oben- und die Nach-unten-Taste öffnen das Panel und wechseln zwischen den Optionen, die Eingabetaste wählt eine Option, und die Esc-Taste schließt das Panel.
- Geben Sie dem Auslöser mit einer Beschriftung oder mit `aria-label` einen Namen.

## API-Referenz {#api-reference}

### Props {#props}

| Prop                | Typ                                        | Standardwert          | Beschreibung                                                 |
| ------------------- | ------------------------------------------ | --------------------- | ------------------------------------------------------------ |
| `v-model`           | `string \| number \| (string \| number)[]` | `undefined`           | Ausgewählter Wert oder, mit `multiple`, die Liste der Werte. |
| `v-model:open`      | `boolean`                                  | `false`               | Geöffneter Zustand.                                          |
| `v-model:search`    | `string`                                   | `''`                  | Suchtext. Er wird geleert, wenn sich das Panel öffnet.       |
| `options`           | `BoComboboxOption[]`                       | Erforderlich          | Optionen, aus denen gewählt wird.                            |
| `multiple`          | `boolean`                                  | `false`               | Erlaubt mehrere Werte.                                       |
| `clearable`         | `boolean`                                  | `false`               | Entfernt die Auswahl, wenn sie erneut gewählt wird.          |
| `filter`            | `BoCommandFilter`                          | Jedes Wort            | Entscheidet, welche Optionen übereinstimmen.                 |
| `shouldFilter`      | `boolean`                                  | `true`                | Blendet die Optionen aus, die nicht übereinstimmen.          |
| `placeholder`       | `string`                                   | `'Select an option'`  | Text des Auslösers, solange nichts ausgewählt ist.           |
| `searchPlaceholder` | `string`                                   | `'Search'`            | Platzhalter und zugänglicher Name des Suchfelds.             |
| `emptyText`         | `string`                                   | `'No results found.'` | Text, wenn keine Option übereinstimmt.                       |
| `size`              | `'sm' \| 'default' \| 'lg'`                | `'default'`           | Höhe des Auslösers.                                          |
| `fullWidth`         | `boolean`                                  | `false`               | Füllt die Breite des Containers.                             |
| `disabled`          | `boolean`                                  | `false`               | Verhindert Fokus und Öffnen.                                 |
| `required`          | `boolean`                                  | `false`               | Setzt `aria-required`.                                       |
| `name`              | `string`                                   | `undefined`           | Name der verborgenen Eingabefelder, die den Wert senden.     |
| `ariaLabel`         | `string`                                   | `undefined`           | Zugänglicher Name des Auslösers.                             |
| `ariaLabelledBy`    | `string`                                   | `undefined`           | IDs der Elemente, die den Auslöser beschriften.              |
| `ariaDescribedBy`   | `string`                                   | `undefined`           | IDs der Elemente, die den Auslöser beschreiben.              |
| `ariaInvalid`       | `boolean \| 'true' \| 'false'`             | `undefined`           | Ungültiger Zustand.                                          |
| `id`                | `string`                                   | Automatisch erzeugt   | ID des Auslösers.                                            |
| `dataTestId`        | `string`                                   | Automatisch erzeugt   | Test-ID-Attribut.                                            |

### Option {#option}

| Eigenschaft   | Typ                | Beschreibung                                              |
| ------------- | ------------------ | --------------------------------------------------------- |
| `value`       | `string \| number` | Wert der Option. Er muss eindeutig sein.                  |
| `label`       | `string`           | Sichtbarer Text.                                          |
| `description` | `string`           | Ergänzender Text unter der Beschriftung.                  |
| `keywords`    | `string[]`         | Zusätzliche Wörter, über die die Suche die Option findet. |
| `group`       | `string`           | Überschrift, unter der die Option aufgelistet wird.       |
| `disabled`    | `boolean`          | Verhindert, dass die Option gewählt wird.                 |

### Slots {#slots}

| Slot     | Beschreibung                                           |
| -------- | ------------------------------------------------------ |
| `value`  | Text des Auslösers. Erhält die ausgewählten `options`. |
| `option` | Inhalt einer Option. Erhält `option` und `selected`.   |
