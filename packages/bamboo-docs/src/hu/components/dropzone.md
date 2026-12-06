---
title: Dropzone
description: Fájlok kiválasztása kattintással vagy húzással.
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

A `bo-dropzone` komponenst akkor használd, ha a felhasználók egy nagy célterületre húzzák a fájlokat, vagy tallózáshoz rákattintanak. Kompakt vezérlőhöz az [`Input`](./input) komponenst használd `type="file"` értékkel.

## Használat {#usage}

A kiválasztott fájlok olvasásához kösd hozzá a `v-model` direktívát. Ha a `multiple` ki van kapcsolva, a modell típusa `File | null`. Ha a `multiple` be van kapcsolva, a típusa `File[]`. A kiválasztott fájlok az ejtési terület alatt jelennek meg listában, mindegyik egy eltávolítás gombbal.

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

## Előre beállított fájlok {#preset-files}

A modellbe helyezett fájlok azonnal megjelennek a listában. Ha a modell később megváltozik, a lista követi.

<ExampleFrame align="start" :code="presetExample">
  <div class="w-full max-w-xl">
    <bo-dropzone v-model="presetFiles" label="Attachments" multiple />
  </div>
</ExampleFrame>

## Súgószöveg és érvényesítés {#hint-and-validation}

A `hint` kiegészítő szöveget jelenít meg az ejtési terület alatt. A korai, ügyféloldali visszajelzéshez használd az `accept`, a `max-files` és a `max-size` propot; a `max-size` értéke bájtban értendő. Ha egy kijelölés nem felel meg az érvényesítésnek, vagy ha beállítod az `error` propot, az üzenet a súgószöveg helyére kerül, és az ejtési terület érvénytelenként lesz megjelölve.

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

### Propok {#props}

| Prop          | Típus                    | Alapértelmezett                      | Leírás                                                                                        |
| ------------- | ------------------------ | ------------------------------------ | --------------------------------------------------------------------------------------------- |
| `id`          | `string`                 | Automatikusan generált               | A gyökérelem azonosítója.                                                                     |
| `dataTestId`  | `string`                 | Automatikusan generált               | A gyökérelem teszt azonosítója.                                                               |
| `modelValue`  | `File \| File[] \| null` | `null`                               | A kiválasztott fájlok. A `v-model` direktívával kösd hozzá.                                   |
| `name`        | `string`                 | -                                    | A natív beviteli mező neve, amelyet az űrlap elküldésekor használ.                            |
| `accept`      | `string`                 | -                                    | Az elfogadott MIME-típusok vagy fájlkiterjesztések.                                           |
| `multiple`    | `boolean`                | `false`                              | Ha `true`, több fájl is kiválasztható, és a modell tömb.                                      |
| `maxFiles`    | `number`                 | -                                    | A fájlok maximális száma.                                                                     |
| `maxSize`     | `number`                 | -                                    | Az egyes fájlok maximális mérete bájtban.                                                     |
| `label`       | `string`                 | `Drop files here or click to browse` | Az ejtési területen belüli felszólító szöveg.                                                 |
| `description` | `string`                 | -                                    | A felszólító szöveg alatti kiegészítő szöveg.                                                 |
| `hint`        | `string`                 | -                                    | Az ejtési terület alatti kiegészítő szöveg, ha nincs hiba.                                    |
| `error`       | `string`                 | -                                    | Az érvényesítési üzenet. Ha be van állítva, az ejtési terület érvénytelenként van megjelölve. |
| `required`    | `boolean`                | `false`                              | Ha `true`, a beviteli mező kötelező, és a felszólító szöveg csillagot jelenít meg.            |
| `disabled`    | `boolean`                | `false`                              | Ha `true`, nem lehet fájlt kiválasztani vagy behúzni.                                         |
| `ariaLabel`   | `string`                 | -                                    | A fájlbeviteli mező akadálymentes neve. Alapértelmezett értéke a `label`.                     |

### Események {#events}

| Esemény             | Adat                     | Leírás                                                                        |
| ------------------- | ------------------------ | ----------------------------------------------------------------------------- |
| `update:modelValue` | `File \| File[] \| null` | Fájlok kiválasztásakor vagy eltávolításakor kibocsátott esemény.              |
| `change`            | `File[]`                 | Kiválasztás vagy eltávolítás után kibocsátott esemény.                        |
| `error`             | `string`                 | Akkor kibocsátott esemény, ha egy kijelölés nem felel meg az érvényesítésnek. |
