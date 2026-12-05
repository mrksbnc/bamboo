---
title: Textarea
description: Többsoros szöveg bekérése űrlapállapotokkal.
category: form
tags: [textarea, form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTextarea } from '@mrksbnc/bamboo-vue';

const message = ref('');
const notes = ref('');
const basicExample = `<div class="w-full max-w-md">
  <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
</div>`;
const stateExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Description" description="Keep it short." />
  <bo-textarea label="Comment" error="Comment is required." required />
</div>`;
const sizingExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Two rows" :rows="2" resizable />
  <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
</div>`;
</script>

# Textarea

A `bo-textarea` komponenst többsoros értékekhez használja. Legalább 64 px magas, 12 px-es vízszintes és 8 px-es függőleges belső margóval, 8 px-es lekerekítéssel és 2 px-es fókuszkerettel.

## Használat {#usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-md">
    <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
  </div>
</ExampleFrame>

## Üzenetek és validálás {#messages-and-validation}

A `description`, az `error` és a `hint` szövege a szövegmező alatt jelenik meg. Ha beállítja az `error` propot, a szövegmező az érvénytelen állapot szegélyével jelenik meg, és beállítja az `aria-invalid="true"` attribútumot akkor is, ha a `state` értéke nem `invalid`.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Description" description="Keep it short." />
    <bo-textarea label="Comment" error="Comment is required." required />
  </div>
</ExampleFrame>

## Méretezés {#sizing}

Ha beállítja a `rows` propot, a szövegmező pontosan annyi sor magas; ellenkező esetben legalább 64 px magas. Ha az `auto-resize` propot állítja be, a szövegmező ehelyett a tartalmával együtt nő. A `resizable` proppal lehetővé teheti, hogy a felhasználó húzással állítsa be a magasságot; rögzített elrendezésekhez használja a `height`, a `max-height` vagy az `expand` propot.

<ExampleFrame :code="sizingExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Two rows" :rows="2" resizable />
    <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
  </div>
</ExampleFrame>

## API {#api}

### Propok {#props}

| Prop                                     | Típus                         | Alapértelmezett        | Leírás                                                                                                               |
| ---------------------------------------- | ----------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                      | `string`                      | Automatikusan generált | A natív szövegmező azonosítója és teszt azonosítója.                                                                 |
| `modelValue`                             | `string`                      | `''`                   | A `v-model` direktívával kötött szöveg.                                                                              |
| `label`                                  | `string`                      | -                      | A látható címke.                                                                                                     |
| `description` / `hint`                   | `string`                      | -                      | A szövegmező alatti kiegészítő szöveg.                                                                               |
| `error`                                  | `string`                      | -                      | A hibaüzenet. Ha beállítja, a szövegmező érvénytelen lesz, és az üzenet felváltja a `hint` szövegét.                 |
| `state`                                  | `default \| valid \| invalid` | `'default'`            | A validálási állapot megjelenése.                                                                                    |
| `variant`                                | `default \| filled`           | `'default'`            | A felület: átlátszó vagy visszafogott kitöltésű.                                                                     |
| `placeholder` / `name`                   | `string`                      | -                      | A natív helykitöltő szöveg és az űrlapmező neve.                                                                     |
| `rows`                                   | `number`                      | -                      | A látható sorok száma. Ha nincs beállítva, a szövegmező legalább 64 px magas.                                        |
| `maxLength`                              | `number`                      | -                      | A karakterek maximális száma.                                                                                        |
| `autoResize`                             | `boolean`                     | `false`                | Ha `true`, a szövegmező a tartalmával együtt nő.                                                                     |
| `resizable`                              | `boolean`                     | `false`                | Ha `true`, a felhasználó húzással állíthatja be a magasságot.                                                        |
| `expand`                                 | `boolean`                     | `false`                | Ha `true`, a szövegmező kitölti a tárolóját.                                                                         |
| `height` / `maxHeight`                   | `number \| string`            | -                      | A CSS-magasság és a maximális magasság. A számok képpontban értendők.                                                |
| `required`                               | `boolean`                     | `false`                | Ha `true`, a szövegmező kitöltése kötelező, és a címke jelölőt jelenít meg.                                          |
| `disabled` / `readOnly`                  | `boolean`                     | `false`                | Ha `true`, a szövegmező letiltott vagy csak olvasható.                                                               |
| `autofocus`                              | `boolean`                     | `false`                | Ha `true`, a szövegmező a komponens csatolásakor fókuszba kerül.                                                     |
| `prefixIcon` / `suffixIcon`              | `Icon`                        | -                      | A felső sarkokban lévő ikonok.                                                                                       |
| `role` / `ariaLabel` / `ariaDescribedBy` | `string`                      | -                      | Az ARIA-szerepkör, az akadálymentes név és a leírás.                                                                 |
| `ariaInvalid`                            | `boolean \| string`           | -                      | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a szövegmező az érvénytelen állapot szegélyével jelenik meg. |

### Események és metódusok {#events-and-methods}

| Név                         | Fajta            | Leírás                                       |
| --------------------------- | ---------------- | -------------------------------------------- |
| `update:modelValue`         | esemény          | A szöveg megváltozott.                       |
| `focus` / `blur` / `change` | esemény          | A natív szövegmező kibocsátotta az eseményt. |
| `focus`                     | elérhető metódus | A natív szövegmezőre viszi a fókuszt.        |
