---
title: Pagination
description: Blättere durch die Seiten einer Sammlung.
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

Verwende `bo-pagination`, wenn eine Sammlung auf einzelne Seiten aufgeteilt ist. Die Komponente berechnet die Seitenanzahl aus `total` und `page-size`.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-pagination v-model:page="page" :total="42" :page-size="10" />
    <span class="text-sm text-bo-muted-foreground">Page {{ page }}</span>
  </div>
</ExampleFrame>

## Benachbarte Seiten {#siblings}

Erhöhe `sibling-count`, um mehr Seiten um die aktuelle Seite herum anzuzeigen.

<ExampleFrame :code="largeExample">
  <div class="grid gap-2">
    <div class="-m-1 overflow-x-auto p-1">
      <bo-pagination v-model:page="page" :total="240" :page-size="10" :sibling-count="2" />
    </div>
    <span class="text-sm text-bo-muted-foreground">Page {{ page }} of 24</span>
  </div>
</ExampleFrame>

## Schaltflächen „Zurück“ und „Weiter“ {#previous-and-next-buttons}

Verwende die Slots `previous` und `next`, um das Symbol und den Text der beiden Schaltflächen zu ersetzen, zum Beispiel um sie zu übersetzen.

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
