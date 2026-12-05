---
title: File Input
description: Wählen Sie mit einem nativen Dateisteuerelement eine oder mehrere Dateien aus.
category: form
tags:
  - file-input
  - upload
  - files
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoFileInput } from '@mrksbnc/bamboo-vue';

const selectedFile = ref<File | File[] | null>(null);
const multipleFiles = ref<File | File[] | null>(null);
const imageFile = ref<File | File[] | null>(null);
const presetFiles = ref<File | File[] | null>([
  new File(['report'], 'quarterly-report.pdf', { type: 'application/pdf' }),
  new File(['logo'], 'logo.png', { type: 'image/png' }),
]);

const emptyExample = `<bo-file-input label="Attachments" description="Choose a file to attach." />`;

const selectedExample = `<bo-file-input
  v-model="selectedFile"
  label="Selected file"
  accept=".pdf,.png"
/>`;

const presetExample = `<bo-file-input
  v-model="presetFiles"
  label="Attachments"
  multiple
/>`;

const multipleExample = `<bo-file-input
  v-model="multipleFiles"
  label="Attachments"
  description="Up to four PDF or PNG files"
  accept=".pdf,.png"
  multiple
  :max-files="4"
/>`;

const acceptedExample = `<bo-file-input
  v-model="imageFile"
  label="Profile image"
  accept="image/*"
/>`;

const stateExample = `<bo-file-input label="Disabled input" disabled />
<bo-file-input
  label="Required upload"
  required
  error="A project document is required."
/>`;
</script>

# File Input

Verwenden Sie `bo-file-input` für eine kompakte Dateiauswahl. Die Komponente rendert ein natives `<input type="file">` hinter einer gestrichelten Ablagefläche, listet die ausgewählten Dateien auf, prüft zulässige Typen und Grenzwerte und lässt Benutzer Dateien entfernen. Für eine größere Drag-and-drop-Fläche verwenden Sie [`Dropzone`](./dropzone).

## Verwendung {#usage}

Das Eingabefeld ist anfangs leer. Wenn `multiple` deaktiviert ist, ist `v-model` vom Typ `File | null`. Wenn `multiple` aktiviert ist, ist es `File[]`.

<ExampleFrame :code="emptyExample">
  <div class="w-full max-w-xl">
    <bo-file-input label="Attachments" description="Choose a file to attach." />
  </div>
</ExampleFrame>

## Ausgewählte Datei {#selected-file}

Binden Sie `v-model`, um die ausgewählte Datei zu lesen. Nach einer Auswahl listet die Komponente den Dateinamen mit einem Button zum Entfernen auf.

<ExampleFrame :code="selectedExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="selectedFile"
      label="Selected file"
      accept=".pdf,.png"
    />
  </div>
</ExampleFrame>

## Vorbelegte Dateien {#preset-files}

Dateien, die Sie in das Model legen, werden sofort aufgelistet, zum Beispiel bereits hochgeladene Dateien. Wenn sich das Model später ändert, folgt die Liste ihm.

<ExampleFrame :code="presetExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="presetFiles"
      label="Attachments"
      multiple
    />
  </div>
</ExampleFrame>

## Mehrere Dateien {#multiple-files}

Setzen Sie `multiple`, um mehr als eine Datei zuzulassen. `maxFiles` legt die maximale Anzahl an Dateien fest.

<ExampleFrame :code="multipleExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="multipleFiles"
      label="Attachments"
      description="Up to four PDF or PNG files"
      accept=".pdf,.png"
      multiple
      :max-files="4"
    />
  </div>
</ExampleFrame>

## Zulässige Typen {#accepted-types}

Setzen Sie `accept`, um die Dateiauswahl einzuschränken. Die Prop nimmt MIME-Typen, Platzhalter wie `image/*` und Dateierweiterungen an, durch Kommas getrennt.

<ExampleFrame :code="acceptedExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="imageFile"
      label="Profile image"
      accept="image/*"
    />
  </div>
</ExampleFrame>

## Deaktiviert und Fehler {#disabled-and-error}

Wenn Sie `disabled` setzen, kann keine Datei ausgewählt werden. Wenn Sie `error` setzen, ersetzt die Meldung den Hinweis, und das Eingabefeld wird als ungültig markiert. `required` setzt den nativen Pflichtzustand und fügt der Beschriftung ein Sternchen hinzu.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-xl gap-4">
    <bo-file-input label="Disabled input" disabled />
    <bo-file-input
      label="Required upload"
      required
      error="A project document is required."
    />
  </div>
</ExampleFrame>

## Grenzwerte und Validierung {#limits-and-validation}

`maxSize` wird in Byte gemessen. Wenn eine Auswahl gegen `accept`, `maxFiles` oder `maxSize` verstößt, behält die Komponente die vorherigen Dateien, zeigt die Validierungsmeldung an und löst `error` aus. Verwenden Sie die Prop `error` für die serverseitige Validierung.

## Hinweise zur Verwendung {#usage-guidance}

- Geben Sie jedem Dateieingabefeld ein sichtbares `label` oder ein `ariaLabel`.
- Teilen Sie Benutzern mit, welche Formate und Größen zulässig sind, bevor sie die Dateiauswahl öffnen.
- Verwenden Sie `multiple` nur, wenn der nachfolgende Ablauf ein Array von Dateien verarbeiten kann.
- Prüfen Sie Dateiinhalt und Berechtigungen nicht nur im Browser, sondern auch auf dem Server.

## API-Referenz {#api-reference}

### Props {#props}

| Prop          | Typ                            | Standardwert        | Beschreibung                                                                                  |
| ------------- | ------------------------------ | ------------------- | --------------------------------------------------------------------------------------------- |
| `id`          | `string`                       | Automatisch erzeugt | Die ID des nativen Dateieingabefelds.                                                         |
| `dataTestId`  | `string`                       | Automatisch erzeugt | Die Test-ID des nativen Dateieingabefelds.                                                    |
| `modelValue`  | `File \| File[] \| null`       | `null`              | Die ausgewählten Dateien. Binden Sie sie mit `v-model`.                                       |
| `name`        | `string`                       | -                   | Der Name des nativen Eingabefelds, der beim Absenden des Formulars verwendet wird.            |
| `accept`      | `string`                       | -                   | Die zulässigen MIME-Typen oder Dateierweiterungen.                                            |
| `multiple`    | `boolean`                      | `false`             | Bei `true` kann mehr als eine Datei ausgewählt werden, und das Model ist ein Array.           |
| `maxFiles`    | `number`                       | -                   | Die maximale Anzahl an Dateien.                                                               |
| `maxSize`     | `number`                       | -                   | Die maximale Größe jeder Datei in Byte.                                                       |
| `label`       | `string`                       | -                   | Die sichtbare Beschriftung.                                                                   |
| `description` | `string`                       | -                   | Der ergänzende Text unter der Beschriftung.                                                   |
| `error`       | `string`                       | -                   | Die Validierungsmeldung. Wenn sie gesetzt ist, wird das Eingabefeld als ungültig markiert.    |
| `hint`        | `string`                       | -                   | Der ergänzende Text unter dem Steuerelement, wenn kein Fehler vorliegt.                       |
| `required`    | `boolean`                      | `false`             | Bei `true` ist das Eingabefeld erforderlich, und die Beschriftung zeigt ein Sternchen.        |
| `disabled`    | `boolean`                      | `false`             | Bei `true` kann keine Datei ausgewählt werden.                                                |
| `fullWidth`   | `boolean`                      | `false`             | Das Steuerelement füllt immer seinen Container, daher hat diese Prop keine sichtbare Wirkung. |
| `ariaLabel`   | `HTMLAttributes['aria-label']` | -                   | Der zugängliche Name, falls es keine sichtbare Beschriftung gibt.                             |

### Events {#events}

| Event               | Payload                  | Beschreibung                                                                    |
| ------------------- | ------------------------ | ------------------------------------------------------------------------------- |
| `update:modelValue` | `File \| File[] \| null` | Das Event, das ausgelöst wird, wenn Dateien ausgewählt oder entfernt werden.    |
| `change`            | `File[]`                 | Das Event, das nach einer Auswahl oder einem Entfernen ausgelöst wird.          |
| `error`             | `string`                 | Das Event, das ausgelöst wird, wenn eine Auswahl die Validierung nicht besteht. |

### Bereitgestellte Methoden {#exposed-methods}

| Methode | Signatur     | Beschreibung                                        |
| ------- | ------------ | --------------------------------------------------- |
| `focus` | `() => void` | Die Methode, die die native Dateiauswahl öffnet.    |
| `reset` | `() => void` | Die Methode, die die ausgewählten Dateien entfernt. |
