---
title: Visually Hidden
description: A kisegítő technológiák számára elérhető tartalom vizuális megjelenítés nélkül.
category: accessibility
tags: [visually-hidden, accessibility, screen-reader]
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoIcon, BoVisuallyHidden } from '@mrksbnc/bamboo-vue';

const invoices = ['INV001', 'INV002', 'INV003'];
const added = ref(0);

const contextExample = `<ul class="grid w-full max-w-xs gap-2">
  <li v-for="invoice in invoices" :key="invoice" class="flex items-center justify-between gap-4">
    <span class="text-sm">{{ invoice }}</span>
    <bo-button kind="outline" size="sm">
      Download
      <bo-visually-hidden>{{ invoice }}</bo-visually-hidden>
    </bo-button>
  </li>
</ul>`;
const labelExample = `<button type="button" class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-bo-border">
  <bo-visually-hidden>Close dialog</bo-visually-hidden>
  <bo-icon icon="x" aria-hidden="true" />
</button>`;
const statusExample = `<div class="flex items-center gap-3">
  <bo-button kind="outline" @click="added++">Add to cart</bo-button>
  <span class="min-w-6 text-sm tabular-nums" aria-hidden="true">{{ added }}</span>
  <bo-visually-hidden role="status">{{ added }} items in the cart</bo-visually-hidden>
</div>`;
</script>

# Visually Hidden

A `bo-visually-hidden` komponenst olyan szöveghez használd, amelynek elérhetőnek kell maradnia a kisegítő technológiák számára, de nem foglalhat helyet a képernyőn.

## Kiegészítő kontextus {#additional-context}

Adj hozzá rejtett szöveget, ha egy látható felirat csak a környezetében érthető. A listában minden gomb a Download feliratot mutatja, a képernyőolvasók pedig a Download INV001, Download INV002 stb. szöveget olvassák fel.

<ExampleFrame :code="contextExample">
  <ul class="grid w-full max-w-xs gap-2">
    <li v-for="invoice in invoices" :key="invoice" class="flex items-center justify-between gap-4">
      <span class="text-sm">{{ invoice }}</span>
      <bo-button kind="outline" size="sm">
        Download
        <bo-visually-hidden>{{ invoice }}</bo-visually-hidden>
      </bo-button>
    </li>
  </ul>
</ExampleFrame>

## Csak ikont tartalmazó vezérlők {#icon-only-controls}

A csak ikont mutató gombnak is szüksége van névre. Írd a nevet a `bo-visually-hidden` komponensbe, az ikont pedig rejtsd el az `aria-hidden="true"` attribútummal.

<ExampleFrame :code="labelExample">
  <button type="button" class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-bo-border">
    <bo-visually-hidden>Close dialog</bo-visually-hidden>
    <bo-icon icon="x" aria-hidden="true" />
  </button>
</ExampleFrame>

Ne használj vizuálisan rejtett szöveget a látható útmutatás helyett, ha az információra minden felhasználónak szüksége van.

## Állapotüzenetek {#status-messages}

A látható változást egészítsd ki egy rejtett állapotüzenettel. Ebben a példában a gomb melletti szám rejtve marad a kisegítő technológiák elől, a `role="status"` attribútumú rejtett szöveg pedig minden kattintás után bemondja az új darabszámot. Az állapotelemet még azelőtt jelenítsd meg, hogy a szövege megváltozna, így a képernyőolvasók észlelik a frissítést.

<ExampleFrame :code="statusExample">
  <div class="flex items-center gap-3">
    <bo-button kind="outline" @click="added++">Add to cart</bo-button>
    <span class="min-w-6 text-sm tabular-nums" aria-hidden="true">{{ added }}</span>
    <bo-visually-hidden role="status">{{ added }} items in the cart</bo-visually-hidden>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A szöveg az akadálymentességi fában és az olvasási sorrendben is megmarad.
- Ne kombináld ugyanazon a vezérlőn az `aria-label` attribútummal. Az `aria-label` lecseréli a szöveget.
- Ne helyezz bele fókuszálható elemeket, mert a fókusz nem látható.

## API-referencia {#api-reference}

| Prop / slot  | Típus                    | Alapértelmezett        | Leírás                      |
| ------------ | ------------------------ | ---------------------- | --------------------------- |
| `id`         | `string`                 | Automatikusan generált | Az elem azonosítója.        |
| `dataTestId` | `string`                 | Automatikusan generált | Teszt azonosító attribútum. |
| `role`       | `HTMLAttributes['role']` | -                      | Az elem szerepköre.         |
| `default`    | slot                     | -                      | A rejtett tartalom.         |
