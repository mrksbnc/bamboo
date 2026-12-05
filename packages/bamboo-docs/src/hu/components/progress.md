---
title: Progress
description: Meghatározott értékű folyamatjelző változatokkal és értékkijelzéssel.
category: feedback
tags:
  - progress
  - loading
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoProgress } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-progress :value="65" label="Uploading" show-value />`;

const variantsExample = `<bo-progress :value="25" variant="primary" />
<bo-progress :value="40" variant="secondary" />
<bo-progress :value="55" variant="destructive" />
<bo-progress :value="70" variant="warning" />
<bo-progress :value="85" variant="success" />`;

const sizesExample = `<div class="grid w-full max-w-xl gap-4">
  <bo-progress :value="45" size="sm" label="Small" />
  <bo-progress :value="60" size="default" label="Default" />
  <bo-progress :value="75" size="lg" label="Large" />
</div>`;

const maxExample = `<bo-progress :value="75" :max="150" label="Processing records" show-value />
<bo-progress :value="-10" label="Clamped to zero" />
<bo-progress :value="120" label="Clamped to one hundred" />`;
</script>

# Progress

A `bo-progress` egy meghatározott értéket jelenít meg a `max` százalékában. Nem határozatlan ideig forgó betöltésjelző: olyan értéket adjon meg, amely mérhető előrehaladást fejez ki.

## Alapvető használat {#basic-usage}

A `max` alapértelmezett értéke `100`. Látható kontextushoz adja meg a `label` propot, és ha a százalékérték hasznos a felhasználónak, a `showValue` propot is.

<ExampleFrame :code="basicExample">
  <bo-progress :value="65" label="Uploading" show-value />
</ExampleFrame>

## Változatok {#variants}

A jelző mind az öt `BoProgressVariant` értéket támogatja.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-xl gap-3">
    <bo-progress :value="25" variant="primary" />
    <bo-progress :value="40" variant="secondary" />
    <bo-progress :value="55" variant="destructive" />
    <bo-progress :value="70" variant="warning" />
    <bo-progress :value="85" variant="success" />
  </div>
</ExampleFrame>

## Méretek {#sizes}

A sáv magasságát az `sm`, a `default` vagy az `lg` értékkel választhatja ki.

<ExampleFrame :code="sizesExample">
  <div class="grid w-full max-w-xl gap-4">
    <bo-progress :value="45" size="sm" label="Small" />
    <bo-progress :value="60" size="default" label="Default" />
    <bo-progress :value="75" size="lg" label="Large" />
  </div>
</ExampleFrame>

## Maximum és értékkorlátozás {#max-and-clamping}

A százalékérték számítása a `value / max * 100` képlettel történik, a legközelebbi egész számra kerekítve. A nulla alatti és a `max` feletti értékek vizuálisan `0%`-ra, illetve `100%`-ra korlátozódnak; az ARIA-érték ettől függetlenül az eredeti `value` és `max` értéket kapja.

<ExampleFrame :code="maxExample">
  <div class="grid w-full max-w-xl gap-4">
    <bo-progress :value="75" :max="150" label="Processing records" show-value />
    <bo-progress :value="-10" label="Clamped to zero" />
    <bo-progress :value="120" label="Clamped to one hundred" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

A sáv a `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"` és `aria-valuemax` attribútumokat használja. Akadálymentes címkeként a látható `label` szolgál, hacsak az `ariaLabel` felül nem írja. Ha egyik sincs megadva, éles környezetben adja meg az `ariaLabel` propot. A `0` és `max` közötti tartományon kívül eső `value` értéket a komponens a tartomány határára korlátozza.

## Használati útmutató {#usage-guidance}

- A munka előrehaladtával frissítse a `value` értékét, a `max` értéke pedig a művelet alatt maradjon állandó.
- Használja a `showValue` propot, ha a felhasználóknak hasznos a pontos százalékérték, nem csak a vizuális jelzés.
- A `variant="destructive"` beállítást sikertelen vagy veszélyes állapotokhoz csak akkor használja, ha a környező felület elmagyarázza a jelentését.
- Ha a munkához nem tartozik értelmezhető százalékérték, használjon forgó betöltésjelzőt.

## API-referencia {#api-reference}

### Propok {#props}

| Prop         | Típus                          | Alapértelmezett        | Leírás                                                                          |
| ------------ | ------------------------------ | ---------------------- | ------------------------------------------------------------------------------- |
| `id`         | `string`                       | Automatikusan generált | A folyamatjelző gyökérelemének azonosítója.                                     |
| `dataTestId` | `string`                       | Automatikusan generált | A teszt azonosító attribútum.                                                   |
| `value`      | `number`                       | `0`                    | Az aktuális előrehaladási érték.                                                |
| `max`        | `number`                       | `100`                  | A maximális előrehaladási érték.                                                |
| `variant`    | `BoProgressVariant`            | `primary`              | A jelző színe: `primary`, `secondary`, `destructive`, `warning` vagy `success`. |
| `size`       | `BoProgressSize`               | `default`              | A sáv mérete: `sm`, `default` vagy `lg`.                                        |
| `label`      | `string`                       | -                      | A látható címke és az alapértelmezett akadálymentes név.                        |
| `showValue`  | `boolean`                      | `false`                | Megjeleníti a kiszámított, kerekített százalékértéket.                          |
| `role`       | `HTMLAttributes['role']`       | `progressbar`          | A sáv ARIA-szerepköre.                                                          |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                      | Az akadálymentes címke felülírása.                                              |
