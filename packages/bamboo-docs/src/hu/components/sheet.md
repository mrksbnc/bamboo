---
title: Sheet
description: Kiegészítő tartalom megjelenítése a képernyő egyik széléhez csatolt panelen.
category: overlay
tags: [sheet, drawer, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoInput, BoSheet } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const name = ref('Pedro Duarte');
const side = ref<'top' | 'bottom' | 'left' | 'right'>('right');
const sideOpen = ref(false);
const example = `<bo-button kind="outline" @click="open = true">Edit profile</bo-button>
<bo-sheet
  v-model:open="open"
  title="Edit profile"
  description="Make changes to your profile here. Click save when you're done."
>
  <bo-input v-model="name" label="Name" />
  <template #footer>
    <bo-button @click="open = false">Save changes</bo-button>
    <bo-button kind="outline" @click="open = false">Cancel</bo-button>
  </template>
</bo-sheet>`;
const sideExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="outline" @click="side = 'top'; sideOpen = true">Top</bo-button>
  <bo-button kind="outline" @click="side = 'right'; sideOpen = true">Right</bo-button>
  <bo-button kind="outline" @click="side = 'bottom'; sideOpen = true">Bottom</bo-button>
  <bo-button kind="outline" @click="side = 'left'; sideOpen = true">Left</bo-button>
</div>
<bo-sheet
  v-model:open="sideOpen"
  :side="side"
  title="Sheet side"
  description="The sheet slides in from the selected edge."
/>`;
</script>

# Sheet

A `bo-sheet` az oldalt kiegészítő tartalmat, például egy beállítási űrlapot vagy egy szűrőpanelt, a képernyő egyik széléhez csatolt panelen jelenít meg. Amíg a kicsúszó panel nyitva van, zárolja az oldal görgetését, a panelen belül tartja a billentyűzetfókuszt, és az Esc billentyű lenyomására bezárul. Bezáráskor a fókusz visszakerül arra az elemre, amely megnyitotta.

## Használat {#usage}

A kicsúszó panelt a `v-model:open` direktívával vezérelheted. A `title` és a `description` prop a fejlécet jeleníti meg, az alapértelmezett slot a törzs, a `footer` slot pedig a műveleteket tartalmazza. A fejléc, a törzs és a lábléc egyaránt 16 px-es belső margóval rendelkezik.

<ExampleFrame :code="example">
  <bo-button kind="outline" @click="open = true">Edit profile</bo-button>
  <bo-sheet
    v-model:open="open"
    title="Edit profile"
    description="Make changes to your profile here. Click save when you're done."
  >
    <bo-input v-model="name" label="Name" />
    <template #footer>
      <bo-button @click="open = false">Save changes</bo-button>
      <bo-button kind="outline" @click="open = false">Cancel</bo-button>
    </template>
  </bo-sheet>
</ExampleFrame>

## Oldal {#side}

A `side` értéke lehet `top`, `right`, `bottom` vagy `left`. A felső és az alsó panel a képernyő teljes szélességét kitölti, és a tartalmával együtt nő. A bal és a jobb oldali panel a képernyő teljes magasságát kitölti, kis képernyőn pedig a szélesség háromnegyedét foglalja el.

<ExampleFrame :code="sideExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="outline" @click="side = 'top'; sideOpen = true">Top</bo-button>
    <bo-button kind="outline" @click="side = 'right'; sideOpen = true">Right</bo-button>
    <bo-button kind="outline" @click="side = 'bottom'; sideOpen = true">Bottom</bo-button>
    <bo-button kind="outline" @click="side = 'left'; sideOpen = true">Left</bo-button>
  </div>
  <bo-sheet v-model:open="sideOpen" :side="side" title="Sheet side" description="The sheet slides in from the selected edge." />
</ExampleFrame>

## Méret {#size}

A `size` prop a bal vagy jobb oldali panel maximális szélességét adja meg az `sm` töréspont fölött: az `sm` 320 px, a `default` 384 px, az `lg` 512 px, a `full` pedig kitölti a képernyőt. A felső és az alsó panel figyelmen kívül hagyja.

## Akadálymentesség {#accessibility}

- A panel `role="dialog"` és `aria-modal="true"` attribútummal rendelkezik. Ha beállítod a `title` vagy a `description` propot, a panel az `aria-labelledby` és az `aria-describedby` attribútummal hivatkozik rájuk.
- Ha a címet a `header` slottal helyettesíti, állítsd be az `ariaLabel` propot, hogy a kicsúszó panelnek megmaradjon az akadálymentes neve.
- A Tab és a Shift+Tab a panelen belüli fókuszálható elemek között lépked körbe.

## API {#api}

### Propok {#props}

| Prop              | Típus                                | Alapértelmezett        | Leírás                                                                                              |
| ----------------- | ------------------------------------ | ---------------------- | --------------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatikusan generált | A kicsúszó panel azonosítója.                                                                       |
| `dataTestId`      | `string`                             | Automatikusan generált | A kicsúszó panel `data-testid` értéke.                                                              |
| `open`            | `boolean`                            | `false`                | Ha `true`, a kicsúszó panel nyitva van. A `v-model:open` direktívával használd.                     |
| `title`           | `string`                             | -                      | A generált fejlécben megjelenő cím.                                                                 |
| `description`     | `string`                             | -                      | A cím alatti leírás.                                                                                |
| `side`            | `top \| right \| bottom \| left`     | `right`                | A képernyő széle, ahonnan a panel becsúszik.                                                        |
| `size`            | `sm \| default \| lg \| full`        | `default`              | A bal vagy jobb oldali panel maximális szélessége. A felső és az alsó panel figyelmen kívül hagyja. |
| `closeOnBackdrop` | `boolean`                            | `true`                 | Ha `true`, a háttérrétegre való kattintás bezárja a panelt.                                         |
| `closeOnEscape`   | `boolean`                            | `true`                 | Ha `true`, az Esc billentyű lenyomása bezárja a panelt.                                             |
| `showClose`       | `boolean`                            | `true`                 | Ha `true`, a panel a jobb felső sarkában bezárás gombot jelenít meg.                                |
| `closeAriaLabel`  | `string`                             | `Close`                | A bezárás gomb akadálymentes neve.                                                                  |
| `role`            | `HTMLAttributes['role']`             | `dialog`               | A panel ARIA-szerepköre.                                                                            |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                      | A panel akadálymentes neve, ha nincs látható cím, amely megnevezi.                                  |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                      | A panelt megnevező elem azonosítója. Felülírja a generált cím azonosítóját.                         |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                      | A panelt leíró elem azonosítója. Felülírja a generált leírás azonosítóját.                          |

### Események {#events}

| Esemény       | Adat      | Leírás                                                         |
| ------------- | --------- | -------------------------------------------------------------- |
| `update:open` | `boolean` | A kicsúszó panel a megnyitásakor vagy bezárásakor bocsátja ki. |
| `close`       | -         | A kicsúszó panel a bezárásakor bocsátja ki.                    |

### Slotok {#slots}

| Név       | Leírás                                        |
| --------- | --------------------------------------------- |
| `default` | A kicsúszó panel törzse.                      |
| `header`  | A generált címet helyettesítő tartalom.       |
| `footer`  | A lábléc tartalma, általában a műveletgombok. |
