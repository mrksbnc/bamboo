---
title: Pagination
description: Lapozás egy gyűjtemény oldalai között.
category: navigation
tags: [pagination, navigation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoPagination } from '@mrksbnc/bamboo-vue';

const page = ref(1);
const example = `<bo-pagination v-model:page="page" :total="42" :page-size="10" />`;
const largeExample = `<bo-pagination v-model:page="page" :total="240" :page-size="10" :sibling-count="2" />`;
</script>

# Pagination

A `bo-pagination` komponenst akkor használd, ha egy gyűjtemény különálló oldalakra van osztva. Az oldalak számát a `total` és a `page-size` értékéből számítja ki.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-pagination v-model:page="page" :total="42" :page-size="10" />
    <span class="text-sm text-bo-muted-foreground">Page {{ page }}</span>
  </div>
</ExampleFrame>

## Szomszédos oldalak {#siblings}

Ha az aktuális oldal körül több oldalt szeretnél megjeleníteni, növeld a `sibling-count` értékét.

<ExampleFrame :code="largeExample">
  <div class="grid gap-2">
    <div class="-m-1 overflow-x-auto p-1">
      <bo-pagination v-model:page="page" :total="240" :page-size="10" :sibling-count="2" />
    </div>
    <span class="text-sm text-bo-muted-foreground">Page {{ page }} of 24</span>
  </div>
</ExampleFrame>

## Előző és következő gomb {#previous-and-next-buttons}

A két gomb ikonjának és szövegének lecseréléséhez, például a fordításukhoz, használd a `previous` és a `next` slotot.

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
