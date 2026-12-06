---
title: Number Field
description: Számbeviteli mező határok között működő növelő és csökkentő vezérlőkkel.
category: form
tags:
  - number-field
  - input
  - form
  - validation
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoNumberField } from '@mrksbnc/bamboo-vue';

const quantity = ref(2);
const basicExample = `<div class="grid w-full max-w-xs gap-2">
  <bo-number-field
    v-model="quantity"
    label="Quantity"
    min="1"
    max="10"
    hint="Choose between 1 and 10."
  />
  <span class="text-sm text-bo-muted-foreground">Value: {{ quantity }}</span>
</div>`;
const statesExample = `<div class="grid w-full max-w-xs gap-4">
  <bo-number-field label="Seats" min="1" step="2" description="Changes in increments of two." />
  <bo-number-field label="Read-only value" :model-value="8" read-only />
  <bo-number-field label="Invalid value" :model-value="0" error="Enter a valid quantity." />
</div>`;
</script>

# Number Field

A `bo-number-field` egy natív számbeviteli mezőt egyesít csökkentő és növelő gombokkal. A modell típusa `number | undefined`, az üres mező pedig `undefined` értéket ad. A mező elutasítja a betűket, beleértve az exponenciális jelölést is, hacsak nem állítja be az `allow-exponent` propot.

## Használat {#usage}

<ExampleFrame :code="basicExample">
  <div class="grid w-full max-w-xs gap-2">
    <bo-number-field v-model="quantity" label="Quantity" min="1" max="10" hint="Choose between 1 and 10." />
    <span class="text-sm text-bo-muted-foreground">Value: {{ quantity }}</span>
  </div>
</ExampleFrame>

## Határok és állapotok {#bounds-and-states}

A `min`, a `max` és a `step` prop korlátozza a gombokat, és egy gomb letiltott állapotba kerül, ha a következő lépés kivezetne a tartományból. Ha beállítod az `error` propot, a mező az érvénytelen állapot szegélyével jelenik meg, és beállítja az `aria-invalid="true"` attribútumot.

<ExampleFrame :code="statesExample">
  <div class="grid w-full max-w-xs gap-4">
    <bo-number-field label="Seats" min="1" step="2" description="Changes in increments of two." />
    <bo-number-field label="Read-only value" :model-value="8" read-only />
    <bo-number-field label="Invalid value" :model-value="0" error="Enter a valid quantity." />
  </div>
</ExampleFrame>

## API {#api}

### Propok {#props}

| Prop                                               | Típus                 | Alapértelmezett        | Leírás                                                                                                                  |
| -------------------------------------------------- | --------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`              | Automatikusan generált | A natív beviteli mező azonosítója és a gyökérelem teszt azonosítója.                                                    |
| `modelValue`                                       | `number \| undefined` | `undefined`            | A `v-model` direktívával kötött érték.                                                                                  |
| `min` / `max`                                      | `string`              | -                      | A natív határok. A gombok nem léptetnek túl rajtuk.                                                                     |
| `step`                                             | `string`              | `'1'`                  | Az az érték, amelyet a gombok hozzáadnak vagy kivonnak. Nulla vagy annál kisebb érték esetén az `1` érték lép érvénybe. |
| `allowExponent`                                    | `boolean`             | `false`                | Ha `true`, a mező elfogadja az exponenciális jelölést, például az `1e3` értéket.                                        |
| `placeholder` / `name`                             | `string`              | -                      | A natív helykitöltő szöveg és az űrlapmező neve.                                                                        |
| `inputMode`                                        | natív beviteli mód    | `'decimal'`            | Javaslat a virtuális billentyűzet típusára.                                                                             |
| `label`                                            | `string`              | -                      | A látható címke.                                                                                                        |
| `description` / `hint`                             | `string`              | -                      | A mező alatti kiegészítő szöveg.                                                                                        |
| `error`                                            | `string`              | -                      | A hibaüzenet. Ha beállítod, a mező érvénytelen lesz, és az üzenet felváltja a többi szöveget.                           |
| `required`                                         | `boolean`             | `false`                | Ha `true`, a mező kitöltése kötelező, és a címke jelölőt jelenít meg.                                                   |
| `disabled`                                         | `boolean`             | `false`                | Ha `true`, a mező és a gombok letiltott állapotba kerülnek, és a mező halványan jelenik meg.                            |
| `readOnly`                                         | `boolean`             | `false`                | Ha `true`, a felhasználó nem szerkesztheti és nem léptetheti az értéket.                                                |
| `autofocus`                                        | `boolean`             | `false`                | Ha `true`, a mező a komponens csatolásakor fókuszba kerül.                                                              |
| `role`                                             | `string`              | `'spinbutton'`         | A beviteli mező ARIA-szerepköre.                                                                                        |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`              | -                      | Az akadálymentes név és leírás.                                                                                         |
| `ariaInvalid`                                      | `boolean \| string`   | -                      | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a mező az érvénytelen állapot szegélyével jelenik meg.          |

### Események és metódusok {#events-and-methods}

| Név                         | Fajta            | Leírás                                          |
| --------------------------- | ---------------- | ----------------------------------------------- |
| `update:modelValue`         | esemény          | Az érték megváltozott.                          |
| `focus` / `blur` / `change` | esemény          | A natív beviteli mező kibocsátotta az eseményt. |
| `focus`                     | elérhető metódus | A natív beviteli mezőre viszi a fókuszt.        |
