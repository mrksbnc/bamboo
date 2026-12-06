---
title: Pagination
description: Lapozás egy gyűjtemény oldalai között.
category: navigation
tags: [pagination, navigation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoPagination } from '@mrksbnc/bamboo-vue';

const page = ref(1);
const siblingPage = ref(12);
const postsPage = ref(2);
const translatedPage = ref(1);

const example = `<div class="grid gap-2">
  <bo-pagination v-model:page="page" :total="42" :page-size="10" />
  <span class="text-sm text-bo-muted-foreground">Page {{ page }}</span>
</div>`;
const largeExample = `<div class="grid gap-2">
  <div class="-m-1 overflow-x-auto p-1">
    <bo-pagination v-model:page="siblingPage" :total="240" :page-size="10" :sibling-count="2" />
  </div>
  <span class="text-sm text-bo-muted-foreground">Page {{ siblingPage }} of 24</span>
</div>`;
const slotsExample = `<bo-pagination
  v-model:page="postsPage"
  :total="60"
  :labels="{ previousPage: 'Newer posts', nextPage: 'Older posts' }"
>
  <template #previous>
    <bo-icon icon="arrow_left" size="sm" variant="inherit" />
    <span>Newer</span>
  </template>
  <template #next>
    <span>Older</span>
    <bo-icon icon="arrow_right" size="sm" variant="inherit" />
  </template>
</bo-pagination>`;
const translatedExample = `<bo-pagination
  v-model:page="translatedPage"
  :total="42"
  :labels="{
    previous: 'Zurück',
    next: 'Weiter',
    previousPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    page: (value) => 'Seite ' + value,
  }"
  aria-label="Seitennummerierung"
/>`;
const disabledExample = `<bo-pagination :page="3" :total="60" disabled />`;
</script>

# Pagination

A `bo-pagination` komponenst akkor használd, ha egy gyűjtemény különálló oldalakra van osztva. Az oldalak számát a `total` és a `page-size` értékéből számítja ki.

## Alapvető használat {#basic-usage}

Kösd a `v-model:page` direktívát az aktuális oldalhoz, a `total` értékét pedig állítsd az elemek számára. 10-es `page-size` mellett 42 elem öt oldalt ad.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-pagination v-model:page="page" :total="42" :page-size="10" />
    <span class="text-sm text-bo-muted-foreground">Page {{ page }}</span>
  </div>
</ExampleFrame>

## Szomszédos oldalak {#siblings}

Ha az aktuális oldal körül több oldalt szeretnél megjeleníteni, növeld a `sibling-count` értékét. Az első és az utolsó oldal mindig látható marad, a köztük lévő oldalak helyén pedig három pont jelenik meg.

<ExampleFrame :code="largeExample">
  <div class="grid gap-2">
    <div class="-m-1 overflow-x-auto p-1">
      <bo-pagination v-model:page="siblingPage" :total="240" :page-size="10" :sibling-count="2" />
    </div>
    <span class="text-sm text-bo-muted-foreground">Page {{ siblingPage }} of 24</span>
  </div>
</ExampleFrame>

## Előző és következő gomb {#previous-and-next-buttons}

A két gomb ikonjának és szövegének lecseréléséhez használd a `previous` és a `next` slotot. A slotok csak a látható tartalmat változtatják meg, ezért a `labels` `previousPage` és `nextPage` értékét is állítsd be, hogy az akadálymentes nevek is illeszkedjenek.

<ExampleFrame :code="slotsExample">
  <bo-pagination
    v-model:page="postsPage"
    :total="60"
    :labels="{ previousPage: 'Newer posts', nextPage: 'Older posts' }"
  >
    <template #previous>
      <bo-icon icon="arrow_left" size="sm" variant="inherit" />
      <span>Newer</span>
    </template>
    <template #next>
      <span>Older</span>
      <bo-icon icon="arrow_right" size="sm" variant="inherit" />
    </template>
  </bo-pagination>
</ExampleFrame>

## Lefordított feliratok {#translated-labels}

A gombok fordításához állítsd be a `labels` propot. A `previous` és a `next` a látható szöveg, a `previousPage` és a `nextPage` a két gomb akadálymentes neve, a `page` pedig egy oldalgomb akadálymentes nevét adja vissza. A navigáció `aria-label` értékét is fordítsd le.

<ExampleFrame :code="translatedExample">
  <bo-pagination
    v-model:page="translatedPage"
    :total="42"
    :labels="{
      previous: 'Zurück',
      next: 'Weiter',
      previousPage: 'Vorherige Seite',
      nextPage: 'Nächste Seite',
      page: (value) => 'Seite ' + value,
    }"
    aria-label="Seitennummerierung"
  />
</ExampleFrame>

## Letiltott állapot {#disabled}

A `disabled` beállításával az összes gombot letilthatod, például amíg a következő oldal betöltődik.

<ExampleFrame :code="disabledExample">
  <bo-pagination :page="3" :total="60" disabled />
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A komponens egy „Pagination” nevű `nav` landmarkot jelenít meg. Ha egy oldalon több lapozóvezérlő is van, adj mindegyiknek eltérő `aria-label` attribútumot.
- Az aktuális oldal `aria-current="page"` attribútummal rendelkezik.
- A gombok neve alapértelmezés szerint angol. A fordításukhoz állítsd be a `labels` propot.

## API-referencia {#api-reference}

| Prop / esemény       | Típus                           | Alapértelmezett             | Leírás                                                      |
| -------------------- | ------------------------------- | --------------------------- | ----------------------------------------------------------- |
| `id` / `dataTestId`  | `string`                        | Automatikusan generált      | A navigációs elem attribútumai.                             |
| `total`              | `number`                        | kötelező                    | Az elemek teljes száma.                                     |
| `page`               | `number`                        | `1`                         | Az aktuális oldal, a `v-model:page` használja.              |
| `pageSize`           | `number`                        | `10`                        | Az oldalankénti elemek száma.                               |
| `siblingCount`       | `number`                        | `1`                         | Az aktuális oldal mellett megjelenített oldalak száma.      |
| `labels`             | `BoPaginationLabels`            | Angol                       | Az előző, a következő és az oldalgombok akadálymentes neve. |
| `disabled`           | `boolean`                       | `false`                     | Letiltja a lapozóvezérlőket.                                |
| `role` / `ariaLabel` | natív akadálymentességi típusok | `navigation` / `Pagination` | A navigáció szemantikája.                                   |
| `update:page`        | esemény                         | -                           | Az aktuális oldal megváltozásakor bocsátja ki.              |
| `previous` / `next`  | slot                            | ikon és szöveg              | Az előző és a következő gomb tartalma.                      |
