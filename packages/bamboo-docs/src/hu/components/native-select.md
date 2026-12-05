---
title: Native Select
description: Egy opció kiválasztása a böngésző beépített választómezőjével.
category: form
tags: [native-select, select, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoNativeSelect } from '@mrksbnc/bamboo-vue';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'grapes', label: 'Grapes', disabled: true },
];
const fruit = ref();
const city = ref('budapest');
const size = ref('m');
const example = `<div class="grid gap-2">
  <bo-native-select v-model="fruit" :options="fruits" label="Fruit" placeholder="Select a fruit" />
  <span class="text-sm text-bo-muted-foreground">Selected: {{ fruit ?? 'nothing' }}</span>
</div>`;
const slotExample = `<bo-native-select v-model="city" label="City">
  <optgroup label="Hungary">
    <option value="budapest">Budapest</option>
    <option value="debrecen">Debrecen</option>
  </optgroup>
  <optgroup label="Austria">
    <option value="vienna">Vienna</option>
  </optgroup>
</bo-native-select>`;
const stateExample = `<div class="grid w-full max-w-xs gap-4">
  <bo-native-select
    v-model="size"
    :options="[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }]"
    size="sm"
    aria-label="Size"
  />
  <bo-native-select
    :options="fruits"
    label="Fruit"
    placeholder="Select a fruit"
    error="Choose a fruit."
    full-width
  />
  <bo-native-select
    :options="fruits"
    label="Disabled"
    placeholder="Select a fruit"
    disabled
    full-width
  />
</div>`;
</script>

# Native Select

A `bo-native-select` komponenst akkor használja, ha a böngésző saját opciólistájára van szükség, például mobilon vagy hosszú űrlapokban. A zárt vezérlő 36 px magas (kis méretben 32 px), 8 px-es lekerekítéssel, a végén egy nyíllal és 2 px-es fókuszkerettel. Ha egyéni opciótartalomra vagy keresésre van szüksége, használja a `bo-select` komponenst.

## Használat {#usage}

Az `options` propot `{ value, label, disabled? }` alakú objektumokként adja át. A modell az opció eredeti értékét kapja meg, így a számok számok maradnak. Ha beállítja a `placeholder` propot, az halvány szövegként jelenik meg, amíg nincs kiválasztott érték.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-native-select v-model="fruit" :options="fruits" label="Fruit" placeholder="Select a fruit" />
    <span class="text-sm text-bo-muted-foreground">Selected: {{ fruit ?? 'nothing' }}</span>
  </div>
</ExampleFrame>

## Opciók a slotban {#options-in-the-slot}

Az alapértelmezett sloton keresztül `<option>` és `<optgroup>` elemeket is átadhat. Ezek az `options` elemei után jelennek meg.

<ExampleFrame :code="slotExample">
  <bo-native-select v-model="city" label="City">
    <optgroup label="Hungary">
      <option value="budapest">Budapest</option>
      <option value="debrecen">Debrecen</option>
    </optgroup>
    <optgroup label="Austria">
      <option value="vienna">Vienna</option>
    </optgroup>
  </bo-native-select>
</ExampleFrame>

## Méret, hibák és letiltott állapot {#size-errors-and-disabled-state}

A vezérlő olyan széles, mint a leghosszabb opciója. Ha beállítja a `full-width` attribútumot, kitölti a tárolóját. Ha beállítja az `error` propot, érvénytelen állapotú keretet kap, és beállítja az `aria-invalid="true"` attribútumot.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-xs gap-4">
    <bo-native-select v-model="size" :options="[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }]" size="sm" aria-label="Size" />
    <bo-native-select :options="fruits" label="Fruit" placeholder="Select a fruit" error="Choose a fruit." full-width />
    <bo-native-select :options="fruits" label="Disabled" placeholder="Select a fruit" disabled full-width />
  </div>
</ExampleFrame>

## API {#api}

### Propok {#props}

| Prop                                               | Típus                    | Alapértelmezett        | Leírás                                                                                              |
| -------------------------------------------------- | ------------------------ | ---------------------- | --------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`                 | Automatikusan generált | A `<select>` azonosítója és a gyökérelem teszt azonosítója.                                         |
| `modelValue`                                       | `string \| number`       | `undefined`            | A `v-model` kötéssel összekapcsolt kiválasztott érték.                                              |
| `options`                                          | `BoNativeSelectOption[]` | `[]`                   | A megjelenítendő opciók `{ value, label, disabled? }` alakú objektumokként.                         |
| `placeholder`                                      | `string`                 | -                      | A szöveg, amely akkor jelenik meg, amikor nincs kiválasztott érték.                                 |
| `size`                                             | `sm \| default`          | `'default'`            | A vezérlő magassága: 32 px vagy 36 px.                                                              |
| `fullWidth`                                        | `boolean`                | `false`                | Ha `true`, a vezérlő kitölti a tárolóját.                                                           |
| `label`                                            | `string`                 | -                      | A látható címke.                                                                                    |
| `description` / `hint`                             | `string`                 | -                      | A vezérlő alatt megjelenő kiegészítő szöveg.                                                        |
| `error`                                            | `string`                 | -                      | A hibaüzenet. Ha beállítja, a vezérlő érvénytelen lesz, és az üzenet a többi szöveg helyére kerül.  |
| `required`                                         | `boolean`                | `false`                | Ha `true`, a felhasználónak kötelező értéket választania, és a címke mellett jelölés jelenik meg.   |
| `disabled`                                         | `boolean`                | `false`                | Ha `true`, a vezérlő nem kerülhet fókuszba, nem módosítható, és halványan jelenik meg.              |
| `name` / `autocomplete`                            | `string`                 | -                      | A mező neve az űrlapban és az automatikus kitöltésre vonatkozó javaslat.                            |
| `autofocus`                                        | `boolean`                | `false`                | Ha `true`, a vezérlő csatoláskor fókuszba kerül.                                                    |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`                 | -                      | Az akadálymentes név és leírás.                                                                     |
| `ariaInvalid`                                      | `boolean \| string`      | -                      | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a vezérlő érvénytelen állapotú keretet kap. |

### Események, slotok és metódusok {#events-slots-and-methods}

| Név                         | Fajta            | Leírás                                         |
| --------------------------- | ---------------- | ---------------------------------------------- |
| `update:modelValue`         | esemény          | A kiválasztott érték megváltozott.             |
| `focus` / `blur` / `change` | esemény          | A natív választómező kibocsátotta az eseményt. |
| `default`                   | slot             | További `<option>` és `<optgroup>` elemek.     |
| `focus`                     | elérhető metódus | A natív választómezőre helyezi a fókuszt.      |
