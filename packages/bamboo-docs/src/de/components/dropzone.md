---
title: Dropzone
description: Wählen Sie Dateien per Klick oder per Drag-and-drop aus.
category: form
tags: [dropzone, upload, files]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoDropzone } from '@mrksbnc/bamboo-vue';

const files = ref<File | File[] | null>(null);
const presetFiles = ref<File | File[] | null>([
  new File(['report'], 'quarterly-report.pdf', { type: 'application/pdf' }),
  new File(['logo'], 'logo.png', { type: 'image/png' }),
]);

const example = `<bo-dropzone
  v-model="files"
  label="Upload documents"
  description="PDF files up to 5 MB"
  accept=".pdf"
  multiple
  :max-files="3"
/>`;
const presetExample = `<bo-dropzone v-model="presetFiles" label="Attachments" multiple />`;
const validationExample = `<bo-dropzone
  label="Images"
  hint="PNG or JPG, up to 5 MB"
  accept="image/*"
  :max-size="5242880"
  required
/>`;
</script>

# Dropzone

Verwenden Sie `bo-dropzone`, wenn Nutzer Dateien in einen großen Zielbereich ziehen oder darauf klicken, um Dateien zu durchsuchen. Für ein kompaktes Bedienelement verwenden Sie [`Input`](./input) mit `type="file"`.

## Verwendung {#usage}

Binden Sie `v-model`, um die ausgewählten Dateien zu lesen. Wenn `multiple` deaktiviert ist, ist das Model `File | null`. Wenn `multiple` aktiviert ist, ist es `File[]`. Die ausgewählten Dateien werden unter dem Ablagebereich aufgelistet, jede mit einer Schaltfläche zum Entfernen.

<ExampleFrame :code="example">
  <div class="w-full max-w-xl">
    <bo-dropzone
      v-model="files"
      label="Upload documents"
      description="PDF files up to 5 MB"
      accept=".pdf"
      multiple
      :max-files="3"
    />
  </div>
</ExampleFrame>

## Vorausgewählte Dateien {#preset-files}

Dateien, die Sie in das Model eintragen, werden sofort aufgelistet. Wenn sich das Model später ändert, folgt die Liste ihm.

<ExampleFrame :code="presetExample">
  <div class="w-full max-w-xl">
    <bo-dropzone v-model="presetFiles" label="Attachments" multiple />
  </div>
</ExampleFrame>

## Hinweis und Validierung {#hint-and-validation}

`hint` zeigt einen ergänzenden Text unter dem Ablagebereich an. Verwenden Sie `accept`, `max-files` und `max-size` für frühes clientseitiges Feedback; `max-size` wird in Byte gemessen. Wenn eine Auswahl die Validierung nicht besteht oder wenn Sie `error` setzen, ersetzt die Meldung den Hinweis, und der Ablagebereich wird als ungültig markiert.

<ExampleFrame :code="validationExample">
  <div class="w-full max-w-xl">
    <bo-dropzone
      label="Images"
      hint="PNG or JPG, up to 5 MB"
      accept="image/*"
      :max-size="5242880"
      required
    />
  </div>
</ExampleFrame>

## API {#api}

### Props {#props}

| Prop          | Typ                      | Standardwert                         | Beschreibung                                                                                 |
| ------------- | ------------------------ | ------------------------------------ | -------------------------------------------------------------------------------------------- |
| `id`          | `string`                 | Automatisch erzeugt                  | Die ID des Wurzelelements.                                                                   |
| `dataTestId`  | `string`                 | Automatisch erzeugt                  | Die Test-ID des Wurzelelements.                                                              |
| `modelValue`  | `File \| File[] \| null` | `null`                               | Die ausgewählten Dateien. Binden Sie sie mit `v-model`.                                      |
| `name`        | `string`                 | -                                    | Der Name des nativen Eingabefelds, der beim Absenden des Formulars verwendet wird.           |
| `accept`      | `string`                 | -                                    | Die akzeptierten MIME-Typen oder Dateiendungen.                                              |
| `multiple`    | `boolean`                | `false`                              | Bei `true` können mehrere Dateien ausgewählt werden, und das Model ist ein Array.            |
| `maxFiles`    | `number`                 | -                                    | Die maximale Anzahl von Dateien.                                                             |
| `maxSize`     | `number`                 | -                                    | Die maximale Größe jeder Datei in Byte.                                                      |
| `label`       | `string`                 | `Drop files here or click to browse` | Die Aufforderung im Ablagebereich.                                                           |
| `description` | `string`                 | -                                    | Der ergänzende Text unter der Aufforderung.                                                  |
| `hint`        | `string`                 | -                                    | Der ergänzende Text unter dem Ablagebereich, wenn kein Fehler vorliegt.                      |
| `error`       | `string`                 | -                                    | Die Validierungsmeldung. Wenn sie gesetzt ist, wird der Ablagebereich als ungültig markiert. |
| `required`    | `boolean`                | `false`                              | Bei `true` ist das Eingabefeld erforderlich, und die Aufforderung zeigt ein Sternchen an.    |
| `disabled`    | `boolean`                | `false`                              | Bei `true` kann keine Datei ausgewählt oder abgelegt werden.                                 |
| `ariaLabel`   | `string`                 | -                                    | Der zugängliche Name des Dateieingabefelds. Der Standardwert ist `label`.                    |

### Events {#events}

| Event               | Payload                  | Beschreibung                                                     |
| ------------------- | ------------------------ | ---------------------------------------------------------------- |
| `update:modelValue` | `File \| File[] \| null` | Wird ausgelöst, wenn Dateien ausgewählt oder entfernt werden.    |
| `change`            | `File[]`                 | Wird nach einer Auswahl oder einem Entfernen ausgelöst.          |
| `error`             | `string`                 | Wird ausgelöst, wenn eine Auswahl die Validierung nicht besteht. |
