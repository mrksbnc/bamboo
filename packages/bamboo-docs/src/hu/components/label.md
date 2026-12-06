---
title: Label
description: Űrlapvezérlő megnevezése akadálymentes címkével.
category: form
tags: [label, form, accessibility]
---

<script setup lang="ts">
import { BoIcon, BoInput, BoLabel } from '@mrksbnc/bamboo-vue';

const example = `<div class="grid w-full max-w-sm gap-2">
  <bo-label for="label-docs-email" required>Email</bo-label>
  <bo-input id="label-docs-email" placeholder="you@example.com" />
</div>`;
const sizeExample = `<div class="flex flex-wrap items-center gap-4">
  <bo-label size="sm">Small</bo-label>
  <bo-label>Default</bo-label>
  <bo-label size="lg">Large</bo-label>
</div>`;
const disabledExample = `<div class="grid w-full max-w-sm gap-2">
  <bo-label for="label-docs-company" disabled>Company</bo-label>
  <bo-input id="label-docs-company" model-value="Acme Inc." disabled />
</div>`;
const iconExample = `<div class="grid w-full max-w-sm gap-2">
  <bo-label for="label-docs-password">
    <bo-icon icon="lock" aria-hidden="true" />
    Password
  </bo-label>
  <bo-input id="label-docs-password" type="password" />
</div>`;
</script>

# Label

A `bo-label` komponenssel űrlapvezérlőket nevezhetsz meg. Egy natív `<label>` elemet jelenít meg 14 px-es, közepes vastagságú szöveggel, 1-es sormagassággal, valamint 8 px-es térközzel az ikon és a szöveg között. A többi Bamboo űrlapvezérlő is ezt használja a `label` propjához, így az önálló címkék igazodnak hozzájuk.

## Használat {#usage}

A `for` értékét állítsd a vezérlő azonosítójára. Ha beállítod a `required` propot, a szöveget közvetlenül egy destruktív színű csillag követi. A csillag rejtve marad a kisegítő technológiák elől, ezért a vezérlőn is állítsd be a `required` attribútumot.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-email" required>Email</bo-label>
    <bo-input id="label-docs-email" placeholder="you@example.com" />
  </div>
</ExampleFrame>

## Méretek {#sizes}

A `size` prop `sm`, `default` vagy `lg` értéke 12, 14 vagy 16 px-es szöveget ad. A címke méretét igazítsd az általa megnevezett vezérlőhöz.

<ExampleFrame :code="sizeExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-label size="sm">Small</bo-label>
    <bo-label>Default</bo-label>
    <bo-label size="lg">Large</bo-label>
  </div>
</ExampleFrame>

## Letiltott állapot {#disabled-state}

Ha beállítod a `disabled` propot, a címke a letiltott vezérlőhöz illeszkedve halványabban jelenik meg, a kurzor pedig jelzi, hogy a művelet nem engedélyezett. A vezérlőn is állítsd be a `disabled` propot.

<ExampleFrame :code="disabledExample">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-company" disabled>Company</bo-label>
    <bo-input id="label-docs-company" model-value="Acme Inc." disabled />
  </div>
</ExampleFrame>

## Ikonnal {#with-an-icon}

Helyezz ikont a szöveg elé az alapértelmezett slotban. A címke 8 px-es térközt tesz közéjük. A dekoratív ikont rejtsd el az `aria-hidden="true"` attribútummal.

<ExampleFrame :code="iconExample">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-password">
      <bo-icon icon="lock" aria-hidden="true" />
      Password
    </bo-label>
    <bo-input id="label-docs-password" type="password" />
  </div>
</ExampleFrame>

## API {#api}

### Propok {#props}

| Prop                | Típus                 | Alapértelmezett        | Leírás                                                                                               |
| ------------------- | --------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`              | Automatikusan generált | A címke azonosítója és teszt azonosítója.                                                            |
| `for`               | `string`              | -                      | A címke által megnevezett vezérlő azonosítója.                                                       |
| `required`          | `boolean`             | `false`                | Ha `true`, a szöveget egy destruktív színű csillag követi.                                           |
| `disabled`          | `boolean`             | `false`                | Ha `true`, a címke halványabban jelenik meg, a kurzor pedig jelzi, hogy a művelet nem engedélyezett. |
| `size`              | `sm \| default \| lg` | `'default'`            | A szöveg mérete: 12 px, 14 px vagy 16 px.                                                            |
| `role`              | `string`              | -                      | A címke ARIA-szerepköre.                                                                             |
| `ariaLabel`         | `string`              | -                      | Az akadálymentes név, ha el kell térnie a látható szövegtől.                                         |

### Slotok {#slots}

| Név       | Leírás                                               |
| --------- | ---------------------------------------------------- |
| `default` | A címke szövege és egy opcionális, előtte álló ikon. |
