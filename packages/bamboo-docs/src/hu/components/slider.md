---
title: Slider
description: Szám kiválasztása egy tartományból egy fogantyú sáv mentén történő húzásával.
category: form
tags: [slider, range, input, accessibility]
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoSlider } from '@mrksbnc/bamboo-vue';

const volume = ref(50);
const reserved = ref(35);
const level = ref(60);

const example = `<label for="volume" class="text-sm font-medium">Volume {{ volume }}%</label>
<bo-slider id="volume" v-model="volume" :step="5" />`;

const disabledExample = `<bo-slider v-model="reserved" disabled aria-label="Reserved capacity" />`;

const verticalExample = `<div class="h-48">
  <bo-slider v-model="level" orientation="vertical" aria-label="Level" />
</div>`;
</script>

# Slider

A `bo-slider` egy natív tartomány típusú beviteli mezőt foglal magába. Egy sávot rajzol, amelyen a minimumtól a fogantyúig tartó szakasz ki van töltve.

## Használat {#usage}

Az értéket a `v-model` direktívával kötheti, a tartomány leírásához pedig állítsa be a `min`, a `max` és a `step` propot. Az `id` a natív beviteli mezőre kerül, így egy hozzá illő `for` attribútummal rendelkező `label` elem megnevezi a csúszkát.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-lg gap-3">
    <label for="volume" class="text-sm font-medium">Volume {{ volume }}%</label>
    <bo-slider id="volume" v-model="volume" :step="5" />
  </div>
</ExampleFrame>

## Letiltott állapot {#disabled}

Ha beállítja a `disabled` propot, a csúszka halványabban jelenik meg, nem kerülhet fókuszba, és nem módosítható. Az értékét továbbra is megjeleníti.

<ExampleFrame :code="disabledExample">
  <div class="w-full max-w-lg">
    <bo-slider v-model="reserved" disabled aria-label="Reserved capacity" />
  </div>
</ExampleFrame>

## Függőleges tájolás {#vertical}

Ha beállítja az `orientation="vertical"` attribútumot, a csúszka kitölti a tárolója magasságát, legalább 11 rem magasságban. A minimum alul van.

<ExampleFrame :code="verticalExample">
  <div class="h-48">
    <bo-slider v-model="level" orientation="vertical" aria-label="Level" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A natív beviteli mező `slider` szerepkörű. A nyílbillentyűk egy lépéssel módosítják az értéket, a Home és az End billentyű pedig a határértékekre ugrik.
- A csúszkát látható `label` elemmel, `aria-labelledby` vagy `aria-label` attribútummal nevezze meg.
- Ha a pontos érték számít, jelenítse meg szövegként, vagy párosítsa a csúszkát egy számmezővel, hogy a felhasználóknak ne kelljen húzással beállítaniuk.

## API-referencia {#api-reference}

### Propok {#props}

| Prop              | Típus                        | Alapértelmezett        | Leírás                                                                 |
| ----------------- | ---------------------------- | ---------------------- | ---------------------------------------------------------------------- |
| `id`              | `string`                     | Automatikusan generált | A natív tartomány típusú beviteli mező azonosítója.                    |
| `dataTestId`      | `string`                     | Automatikusan generált | A gyökérelem teszt azonosítója.                                        |
| `modelValue`      | `number`                     | `0`                    | Az aktuális érték. A `v-model` direktívával kösse hozzá.               |
| `min`             | `number`                     | `0`                    | A legkisebb érték.                                                     |
| `max`             | `number`                     | `100`                  | A legnagyobb érték.                                                    |
| `step`            | `number`                     | `1`                    | Az a mennyiség, amennyivel az érték lépésenként változik.              |
| `disabled`        | `boolean`                    | `false`                | Ha `true`, a csúszka nem kerülhet fókuszba, és nem módosítható.        |
| `orientation`     | `'horizontal' \| 'vertical'` | `'horizontal'`         | A sáv iránya.                                                          |
| `name`            | `string`                     | -                      | A név, amelyet a csúszka az űrlapjával együtt elküld.                  |
| `ariaLabel`       | `string`                     | -                      | A csúszka akadálymentes neve. Akkor használja, ha nincs látható címke. |
| `ariaLabelledBy`  | `string`                     | -                      | A csúszkát megnevező elemek azonosítói.                                |
| `ariaDescribedBy` | `string`                     | -                      | A csúszkát leíró elemek azonosítói.                                    |
| `inputMode`       | `string`                     | -                      | A natív beviteli mező `inputmode` attribútuma.                         |

### Események {#events}

| Esemény             | Adat     | Leírás                                                               |
| ------------------- | -------- | -------------------------------------------------------------------- |
| `update:modelValue` | `number` | A csúszka minden alkalommal kibocsátja, amikor az érték megváltozik. |
