---
title: Carousel
description: Billentyűzettel is jól használható körhinta egymáshoz kapcsolódó tartalmak bemutatásához.
category: display
tags:
  - carousel
  - responsive
  - interaction
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCarousel } from '@mrksbnc/bamboo-vue';

const slide = ref(0);
const compactSlide = ref(0);
const basicExample = `<bo-carousel v-model="slide">
  <template #item-0>First slide</template>
  <template #item-1>Second slide</template>
  <template #item-2>Third slide</template>
</bo-carousel>`;
const loopExample = `<bo-carousel v-model="compactSlide" loop aria-label="Release highlights">
  <template #item-0>Faster builds</template>
  <template #item-1>New integrations</template>
</bo-carousel>`;
</script>

# Carousel

A `bo-carousel` elnevezett `item-N` slotok sorozatát jeleníti meg előző/következő vezérlőkkel és vezérelt aktív indexszel. Egymáshoz kapcsolódó tartalmakhoz használja, ne kritikus navigációhoz vagy olyan tartalomhoz, amelyet a felhasználóknak egyszerre kell összehasonlítaniuk.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-2xl">
    <bo-carousel v-model="slide">
      <template #item-0><div class="rounded-xl bg-blue-100 p-12 text-center dark:bg-blue-950">Project overview</div></template>
      <template #item-1><div class="rounded-xl bg-emerald-100 p-12 text-center dark:bg-emerald-950">Team activity</div></template>
      <template #item-2><div class="rounded-xl bg-amber-100 p-12 text-center dark:bg-amber-950">Release notes</div></template>
    </bo-carousel>
    <p class="mt-3 text-center text-sm text-bo-muted-foreground">Slide {{ slide + 1 }} of 3</p>
  </div>
</ExampleFrame>

<ExampleFrame :code="loopExample">
  <div class="w-full max-w-xl">
    <bo-carousel v-model="compactSlide" loop aria-label="Release highlights">
      <template #item-0><div class="rounded-md border border-bo-border p-8 text-center">Faster builds</div></template>
      <template #item-1><div class="rounded-md border border-bo-border p-8 text-center">New integrations</div></template>
    </bo-carousel>
  </div>
</ExampleFrame>

## Gazdag diatartalom {#rich-slide-content}

A diák kártyákat, képeket és műveleteket is tartalmazhatnak. Minden dia címsora legyen egyedi, és tartalmazzon látható leírást. Ha a vezérlőket slotokon keresztül adja meg, használjon valódi gombokat akadálymentes nevekkel.

```vue
<bo-carousel v-model="slide" aria-label="Release highlights">
  <template #item-0><article><h3>Faster builds</h3><p>...</p><bo-button>Read more</bo-button></article></template>
  <template #item-1><article><h3>New integrations</h3><p>...</p></article></template>
</bo-carousel>
```

## Állapotok és viselkedés {#states-and-behavior}

- A `v-model` a nulla alapú indexszel azonosítja az aktív diát, és külső vezérlőkkel is frissíthető.
- Tiltsa le vagy rejtse el a navigációt, ha nincs előző/következő elem.
- Alapvető fontosságú tartalomhoz kerülje az automatikus lejátszást. Ha automatikus lejátszást ad hozzá, rámutatáskor/fókuszáláskor szüneteltesse, és biztosítson szüneteltető vezérlőt.
- A dia magassága maradjon állandó, hogy elkerülje az elrendezés elcsúszását.

## Akadálymentességi és reszponzív irányelvek {#accessibility-and-responsive-guidance}

Adja meg az `aria-label` attribútumot, ha a körhinta kontextusa nem egyértelmű. A tájolásnak megfelelő nyílbillentyűk a diák között lépkednek, kivéve szövegmezőben. A rejtett diák inertek. Az automatikus lejátszás szünetel, amíg a mutató vagy a fókusz a körhintán belül van. Keskeny képernyőn egy diát használjon; a diatartalom használja a `w-full` osztályt, a tárolónak pedig maximális szélességet adjon, ahelyett, hogy rögzített szélességet kényszerítene rá.

## API-referencia {#api-reference}

| Prop          | Típus                        | Alapértelmezett        | Leírás                              |
| ------------- | ---------------------------- | ---------------------- | ----------------------------------- |
| `modelValue`  | `number`                     | `0`                    | Az aktív dia indexe (`v-model`).    |
| `id`          | `string`                     | Automatikusan generált | A gyökérelem azonosítója.           |
| `ariaLabel`   | `string`                     | `Carousel`             | Akadálymentes név.                  |
| `loop`        | `boolean`                    | `false`                | Az utolsó dia után az elsőre ugrik. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'`         | A navigáció tengelye.               |

### Slotok és metódusok {#slots-and-methods}

| Slot/API      | Leírás                 |
| ------------- | ---------------------- |
| `item-N`      | Az `N`. dia tartalma.  |
| `previous()`  | Az előző diára lép.    |
| `next()`      | A következő diára lép. |
| `goTo(index)` | Egy adott diára lép.   |
