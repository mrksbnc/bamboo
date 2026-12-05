---
title: File Input
description: Egy vagy több fájl kiválasztása natív fájlvezérlővel.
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

A `bo-file-input` komponenst kompakt fájlkiválasztáshoz használja. Egy szaggatott szegélyű ejtési terület mögött natív `<input type="file">` elemet renderel, listázza a kiválasztott fájlokat, ellenőrzi az elfogadott típusokat és a korlátokat, és lehetővé teszi a fájlok eltávolítását. Nagyobb fogd és vidd területhez használja a [`Dropzone`](./dropzone) komponenst.

## Használat {#usage}

A mező kezdetben üres. Ha a `multiple` ki van kapcsolva, a `v-model` típusa `File | null`. Ha a `multiple` be van kapcsolva, a típusa `File[]`.

<ExampleFrame :code="emptyExample">
  <div class="w-full max-w-xl">
    <bo-file-input label="Attachments" description="Choose a file to attach." />
  </div>
</ExampleFrame>

## Kiválasztott fájl {#selected-file}

A kiválasztott fájl olvasásához kösse a `v-model` direktívát. Kiválasztás után a komponens egy eltávolítás gombbal együtt listázza a fájl nevét.

<ExampleFrame :code="selectedExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="selectedFile"
      label="Selected file"
      accept=".pdf,.png"
    />
  </div>
</ExampleFrame>

## Előre beállított fájlok {#preset-files}

A modellbe helyezett fájlok, például a korábban feltöltött fájlok, azonnal megjelennek a listában. Ha a modell később megváltozik, a lista követi.

<ExampleFrame :code="presetExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="presetFiles"
      label="Attachments"
      multiple
    />
  </div>
</ExampleFrame>

## Több fájl {#multiple-files}

Több fájl engedélyezéséhez állítsa be a `multiple` propot. A `maxFiles` a fájlok maximális számát adja meg.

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

## Elfogadott típusok {#accepted-types}

A fájlválasztó korlátozásához állítsa be az `accept` propot. Vesszővel elválasztott MIME-típusokat, helyettesítő karaktereket, például `image/*`, valamint fájlkiterjesztéseket fogad el.

<ExampleFrame :code="acceptedExample">
  <div class="w-full max-w-xl">
    <bo-file-input
      v-model="imageFile"
      label="Profile image"
      accept="image/*"
    />
  </div>
</ExampleFrame>

## Letiltott és hibás állapot {#disabled-and-error}

Ha beállítja a `disabled` propot, nem lehet fájlt kiválasztani. Ha beállítja az `error` propot, az üzenet felváltja a segítő szöveget, és a mező érvénytelenként lesz megjelölve. A `required` beállítja a natív kötelező állapotot, és csillagot ad a címkéhez.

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

## Korlátok és validálás {#limits-and-validation}

A `maxSize` értéke bájtban értendő. Ha egy kiválasztás megsérti az `accept`, a `maxFiles` vagy a `maxSize` korlátot, a komponens megtartja a korábbi fájlokat, megjeleníti a validálási üzenetet, és kibocsátja az `error` eseményt. Szerveroldali validáláshoz használja az `error` propot.

## Használati irányelvek {#usage-guidance}

- Adjon minden fájlbeviteli mezőnek látható `label` vagy `ariaLabel` értéket.
- Még a fájlválasztó megnyitása előtt tájékoztassa a felhasználókat az elfogadott formátumokról és méretekről.
- A `multiple` propot csak akkor használja, ha a fogadó munkafolyamat képes fájltömböt kezelni.
- A fájlok tartalmát és a jogosultságokat a böngésző mellett a szerveren is ellenőrizze.

## API-referencia {#api-reference}

### Propok {#props}

| Prop          | Típus                          | Alapértelmezett        | Leírás                                                                             |
| ------------- | ------------------------------ | ---------------------- | ---------------------------------------------------------------------------------- |
| `id`          | `string`                       | Automatikusan generált | A natív fájlbeviteli mező azonosítója.                                             |
| `dataTestId`  | `string`                       | Automatikusan generált | A natív fájlbeviteli mező teszt azonosítója.                                       |
| `modelValue`  | `File \| File[] \| null`       | `null`                 | A kiválasztott fájlok. Kösse a `v-model` direktívával.                             |
| `name`        | `string`                       | -                      | A natív beviteli mező neve, amelyet az űrlap beküldésekor használ a böngésző.      |
| `accept`      | `string`                       | -                      | Az elfogadott MIME-típusok vagy fájlkiterjesztések.                                |
| `multiple`    | `boolean`                      | `false`                | Ha `true`, több fájl is kiválasztható, és a modell egy tömb.                       |
| `maxFiles`    | `number`                       | -                      | A fájlok maximális száma.                                                          |
| `maxSize`     | `number`                       | -                      | Az egyes fájlok maximális mérete bájtban.                                          |
| `label`       | `string`                       | -                      | A látható címke.                                                                   |
| `description` | `string`                       | -                      | A címke alatti kiegészítő szöveg.                                                  |
| `error`       | `string`                       | -                      | A validálási üzenet. Ha meg van adva, a mező érvénytelenként lesz megjelölve.      |
| `hint`        | `string`                       | -                      | A vezérlő alatti kiegészítő szöveg, ha nincs hiba.                                 |
| `required`    | `boolean`                      | `false`                | Ha `true`, a mező kitöltése kötelező, és a címke csillagot jelenít meg.            |
| `disabled`    | `boolean`                      | `false`                | Ha `true`, nem lehet fájlt kiválasztani.                                           |
| `fullWidth`   | `boolean`                      | `false`                | A vezérlő mindig kitölti a tárolóját, ezért ennek a propnak nincs vizuális hatása. |
| `ariaLabel`   | `HTMLAttributes['aria-label']` | -                      | Az akadálymentes név, ha nincs látható címke.                                      |

### Események {#events}

| Esemény             | Átadott érték            | Leírás                                                                      |
| ------------------- | ------------------------ | --------------------------------------------------------------------------- |
| `update:modelValue` | `File \| File[] \| null` | Fájlok kiválasztásakor vagy eltávolításakor kibocsátott esemény.            |
| `change`            | `File[]`                 | Kiválasztás vagy eltávolítás után kibocsátott esemény.                      |
| `error`             | `string`                 | Akkor kibocsátott esemény, ha egy kiválasztás nem felel meg a validálásnak. |

### Elérhető metódusok {#exposed-methods}

| Metódus | Szignatúra   | Leírás                                  |
| ------- | ------------ | --------------------------------------- |
| `focus` | `() => void` | A natív fájlválasztót megnyitó metódus. |
| `reset` | `() => void` | A kiválasztott fájlokat törlő metódus.  |
