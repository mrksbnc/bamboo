---
title: Modal
description: Kiemelt tartalom megjelenítése fedőrétegen lévő ablakban.
category: overlay
tags: [modal, dialog, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoModal } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const footerOpen = ref(false);
const longOpen = ref(false);
const example = `<bo-button @click="open = true">Open modal</bo-button>
<bo-modal :open="open" title="Project settings" @close="open = false">
  <p>Update the name and visibility of this project.</p>
</bo-modal>`;
const footerExample = `<bo-button kind="outline" @click="footerOpen = true">Edit project</bo-button>
<bo-modal v-model:open="footerOpen" title="Edit project">
  <p>Changes apply to every member of the project.</p>
  <template #footer>
    <bo-button kind="outline" @click="footerOpen = false">Cancel</bo-button>
    <bo-button @click="footerOpen = false">Save changes</bo-button>
  </template>
</bo-modal>`;
const longExample = `<bo-button kind="outline" @click="longOpen = true">Read the terms</bo-button>
<bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
  <p v-for="section in 20" :key="section">
    Section {{ section }}. Shared content is visible to the members of your organization.
  </p>
  <template #footer>
    <bo-button @click="longOpen = false">Accept</bo-button>
  </template>
</bo-modal>`;
</script>

# Modal

A `bo-modal` olyan tartalmat jelenít meg, amelyre a felhasználónak figyelnie kell, mielőtt visszatér az oldalra. Ugyanúgy néz ki és működik, mint a [`bo-dialog`](./dialog): zárolja az oldal görgetését, a billentyűzetfókuszt a panelen belül tartja, bezáráskor pedig visszaadja a fókuszt az őt megnyitó elemnek.

## Használat {#usage}

Adja át az `open` propot, és frissítse, amikor a modális ablak kibocsátja a `close` eseményt.

<ExampleFrame :code="example">
  <bo-button @click="open = true">Open modal</bo-button>
  <bo-modal :open="open" title="Project settings" @close="open = false">
    <p>Update the name and visibility of this project.</p>
  </bo-modal>
</ExampleFrame>

## Lábléc-műveletek {#footer-actions}

A műveleteket helyezze a `footer` slotba. A modális ablak az `update:open` eseményt is kibocsátja, így a `close` kezelése helyett a `v-model:open` is használható.

<ExampleFrame :code="footerExample">
  <bo-button kind="outline" @click="footerOpen = true">Edit project</bo-button>
  <bo-modal v-model:open="footerOpen" title="Edit project">
    <p>Changes apply to every member of the project.</p>
    <template #footer>
      <bo-button kind="outline" @click="footerOpen = false">Cancel</bo-button>
      <bo-button @click="footerOpen = false">Save changes</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Hosszú tartalom {#long-content}

A panel soha nem magasabb a képernyő 16 px-es margóval csökkentett magasságánál. Ha a tartalom hosszabb, a törzs görgethetővé válik, a fejléc és a lábléc pedig látható marad.

<ExampleFrame :code="longExample">
  <bo-button kind="outline" @click="longOpen = true">Read the terms</bo-button>
  <bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
    <p v-for="section in 20" :key="section">
      Section {{ section }}. Shared content is visible to the members of your organization.
    </p>
    <template #footer>
      <bo-button @click="longOpen = false">Accept</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A panel `role="dialog"` és `aria-modal="true"` attribútummal rendelkezik. A panel címkéje a cím, leírása pedig a törzs.
- Ha a címet a `header` slottal cseréli le, állítsa be az `ariaLabel` propot, hogy a modális ablaknak megmaradjon az akadálymentes neve.
- A Tab és a Shift+Tab körkörösen végighalad a panelen belüli fókuszálható elemeken. Az Esc bezárja a modális ablakot, hacsak nem állítja a `closeOnEscape` propot `false` értékre.

## API {#api}

### Propok {#props}

| Prop              | Típus                                | Alapértelmezett        | Leírás                                                                       |
| ----------------- | ------------------------------------ | ---------------------- | ---------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatikusan generált | A modális panel azonosítója.                                                 |
| `dataTestId`      | `string`                             | Automatikusan generált | A modális panel `data-testid` attribútuma.                                   |
| `open`            | `boolean`                            | `false`                | Ha `true`, a modális ablak nyitva van.                                       |
| `title`           | `string`                             | -                      | A generált fejlécben megjelenő cím.                                          |
| `size`            | `sm \| default \| lg \| xl \| full`  | `default`              | A panel maximális szélessége az `sm` törésponttól felfelé.                   |
| `closeOnBackdrop` | `boolean`                            | `true`                 | Ha `true`, a háttérre kattintva bezárul a modális ablak.                     |
| `closeOnEscape`   | `boolean`                            | `true`                 | Ha `true`, az Esc billentyű lenyomására bezárul a modális ablak.             |
| `showClose`       | `boolean`                            | `true`                 | Ha `true`, a modális ablak jobb felső sarkában bezárás gomb jelenik meg.     |
| `closeAriaLabel`  | `string`                             | `Close`                | A bezárás gomb akadálymentes neve.                                           |
| `role`            | `HTMLAttributes['role']`             | `dialog`               | A panel ARIA-szerepköre.                                                     |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                      | A panel akadálymentes neve, ha nincs látható cím, amely címkézné.            |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                      | A panelt címkéző elem azonosítója. Felülírja a generált cím azonosítóját.    |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                      | A panelt leíró elem azonosítója. Alapértelmezés szerint a törzs azonosítója. |

### Események {#events}

| Esemény       | Adat      | Leírás                                                   |
| ------------- | --------- | -------------------------------------------------------- |
| `close`       | -         | A modális ablak akkor bocsátja ki, amikor bezárást kér.  |
| `update:open` | `boolean` | A modális ablak bezáráskor `false` értékkel bocsátja ki. |

### Slotok {#slots}

| Név       | Leírás                                        |
| --------- | --------------------------------------------- |
| `default` | A modális ablak törzse.                       |
| `header`  | A generált címet helyettesítő tartalom.       |
| `footer`  | A lábléc tartalma, általában a műveletgombok. |
