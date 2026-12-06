---
title: Pagination
description: Blättere durch die Seiten einer Sammlung.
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

Verwende `bo-pagination`, wenn eine Sammlung auf einzelne Seiten aufgeteilt ist. Die Komponente berechnet die Seitenanzahl aus `total` und `page-size`.

## Grundlegende Verwendung {#basic-usage}

Binde `v-model:page` an die aktuelle Seite und setze `total` auf die Anzahl der Elemente. Bei einer `page-size` von 10 ergeben 42 Elemente fünf Seiten.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-pagination v-model:page="page" :total="42" :page-size="10" />
    <span class="text-sm text-bo-muted-foreground">Page {{ page }}</span>
  </div>
</ExampleFrame>

## Benachbarte Seiten {#siblings}

Erhöhe `sibling-count`, um mehr Seiten um die aktuelle Seite herum anzuzeigen. Die erste und die letzte Seite bleiben immer sichtbar, und Auslassungspunkte ersetzen die Seiten dazwischen.

<ExampleFrame :code="largeExample">
  <div class="grid gap-2">
    <div class="-m-1 overflow-x-auto p-1">
      <bo-pagination v-model:page="siblingPage" :total="240" :page-size="10" :sibling-count="2" />
    </div>
    <span class="text-sm text-bo-muted-foreground">Page {{ siblingPage }} of 24</span>
  </div>
</ExampleFrame>

## Schaltflächen „Zurück“ und „Weiter“ {#previous-and-next-buttons}

Verwende die Slots `previous` und `next`, um das Symbol und den Text der beiden Schaltflächen zu ersetzen. Die Slots ändern nur den sichtbaren Inhalt. Setze daher auch `previousPage` und `nextPage` in `labels`, damit die zugänglichen Namen passen.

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

## Übersetzte Beschriftungen {#translated-labels}

Setze `labels`, um die Schaltflächen zu übersetzen. `previous` und `next` sind die sichtbaren Texte, `previousPage` und `nextPage` die zugänglichen Namen der beiden Schaltflächen, und `page` gibt den zugänglichen Namen einer Seitenschaltfläche zurück. Übersetze auch das `aria-label` der Navigation.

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

## Deaktiviert {#disabled}

Setze `disabled`, um alle Schaltflächen zu deaktivieren, zum Beispiel während die nächste Seite lädt.

<ExampleFrame :code="disabledExample">
  <bo-pagination :page="3" :total="60" disabled />
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Die Komponente rendert eine `nav`-Landmark mit dem Namen „Pagination“. Wenn eine Seite mehrere Paginierungen enthält, gib jeder ein eigenes `aria-label`.
- Die aktuelle Seite hat `aria-current="page"`.
- Die Namen der Schaltflächen sind standardmäßig englisch. Setze `labels`, um sie zu übersetzen.

## API-Referenz {#api-reference}

| Prop / Event         | Typ                           | Standardwert                | Beschreibung                                                                                |
| -------------------- | ----------------------------- | --------------------------- | ------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`  | `string`                      | Automatisch erzeugt         | Attribute der Navigation.                                                                   |
| `total`              | `number`                      | erforderlich                | Gesamtanzahl der Einträge.                                                                  |
| `page`               | `number`                      | `1`                         | Aktuelle Seite, verwendet von `v-model:page`.                                               |
| `pageSize`           | `number`                      | `10`                        | Einträge pro Seite.                                                                         |
| `siblingCount`       | `number`                      | `1`                         | Seiten, die neben der aktuellen Seite angezeigt werden.                                     |
| `labels`             | `BoPaginationLabels`          | Englisch                    | Zugängliche Namen der Schaltflächen für vorherige Seite, nächste Seite und einzelne Seiten. |
| `disabled`           | `boolean`                     | `false`                     | Deaktiviert die Seitensteuerung.                                                            |
| `role` / `ariaLabel` | native Barrierefreiheitstypen | `navigation` / `Pagination` | Semantik der Navigation.                                                                    |
| `update:page`        | Event                         | -                           | Wird ausgelöst, wenn sich die aktuelle Seite ändert.                                        |
| `previous` / `next`  | Slot                          | Symbol und Text             | Inhalt der Schaltflächen „Zurück“ und „Weiter“.                                             |
