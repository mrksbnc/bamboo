---
title: Field
description: Vezérlő elrendezése a címkéjével, leírásával és hibáival együtt.
category: form
tags:
  - field
  - form
  - label
  - fieldset
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCheckbox, BoField, BoFieldGroup, BoFieldSeparator, BoFieldSet, BoInput, BoSwitch } from '@mrksbnc/bamboo-vue';

const name = ref('');
const digest = ref(true);
const terms = ref(false);
const street = ref('');
const errors = ['Use at least 8 characters.', 'Use at least one number.'];

const basicExample = `<bo-field
  v-slot="field"
  label="Display name"
  description="Other members see this name."
>
  <bo-input v-bind="field" v-model="name" full-width />
</bo-field>`;

const errorExample = `<bo-field
  v-slot="field"
  label="Password"
  :error="['Use at least 8 characters.', 'Use at least one number.']"
>
  <bo-input v-bind="field" type="password" full-width />
</bo-field>`;

const horizontalExample = `<bo-field-group>
  <bo-field
    v-slot="field"
    orientation="horizontal"
    label="Weekly digest"
    description="One email each Monday."
  >
    <bo-switch v-bind="field" v-model="digest" />
  </bo-field>
  <bo-field
    v-slot="field"
    orientation="horizontal"
    control-position="start"
    label="Accept the terms"
  >
    <bo-checkbox v-bind="field" v-model="terms" />
  </bo-field>
</bo-field-group>`;

const setExample = `<bo-field-set
  legend="Delivery address"
  description="Where the order goes."
>
  <bo-field-group>
    <bo-field v-slot="field" label="Street">
      <bo-input v-bind="field" v-model="street" full-width />
    </bo-field>
    <bo-field-separator label="Or pick up" />
    <bo-field v-slot="field" label="Store">
      <bo-input v-bind="field" full-width />
    </bo-field>
  </bo-field-group>
</bo-field-set>`;
</script>

# Field

A `bo-field` komponenssel egy vezérlőt rendezhet el a címkéjével, leírásával és hibáival együtt. A mezőket a `bo-field-group`, a `bo-field-set` és a `bo-field-separator` komponenssel kombinálhatja.

A [`bo-form-field`](./form) az egymás alatti, függőleges mezők rövidebb megoldása. Vízszintes és reszponzív elrendezésekhez, több hibához és csoportcímmel (legend) ellátott csoportokhoz használja a `bo-field` komponenst.

## Alapvető használat {#basic-usage}

Az alapértelmezett slot megkapja az `id`, `ariaDescribedBy`, `ariaInvalid` és `disabled` értéket. Kösse ezeket a vezérlőhöz a `v-bind` segítségével, hogy a címke rá mutasson, a kisegítő technológiák pedig bejelentsék a leírását és a hibáit.

<ExampleFrame :code="basicExample">
  <bo-field v-slot="field" class="max-w-sm" label="Display name" description="Other members see this name.">
    <bo-input v-bind="field" v-model="name" full-width />
  </bo-field>
</ExampleFrame>

## Hibák {#errors}

Az `error` propnak egy üzenetet vagy üzenetek listáját adhatja meg. Több üzenet listaként jelenik meg. A komponens figyelmen kívül hagyja az üres és az ismétlődő üzeneteket.

<ExampleFrame :code="errorExample">
  <bo-field v-slot="field" class="max-w-sm" label="Password" :error="errors">
    <bo-input v-bind="field" type="password" full-width />
  </bo-field>
</ExampleFrame>

## Tájolás {#orientation}

Az `orientation="horizontal"` beállítással a vezérlő a címkéje mellé kerül, a `control-position="start"` beállítással pedig elé. Az `orientation="responsive"` beállítás esetén a vezérlő akkor kerül a címke mellé, ha az őt tartalmazó `bo-field-group` legalább 28 rem széles.

<ExampleFrame :code="horizontalExample">
  <bo-field-group class="max-w-sm">
    <bo-field v-slot="field" orientation="horizontal" label="Weekly digest" description="One email each Monday.">
      <bo-switch v-bind="field" v-model="digest" />
    </bo-field>
    <bo-field v-slot="field" orientation="horizontal" control-position="start" label="Accept the terms">
      <bo-checkbox v-bind="field" v-model="terms" />
    </bo-field>
  </bo-field-group>
</ExampleFrame>

## Mezőcsoport {#field-set}

Az összetartozó vezérlőkhöz, például egy postai címhez vagy jelölőnégyzetek listájához használja a `bo-field-set` komponenst. A csoportot a csoportcíme (legend) nevezi meg. Kisebb csoporthoz állítsa be a `legend-variant="label"` értéket.

<ExampleFrame :code="setExample">
  <bo-field-set class="max-w-sm" legend="Delivery address" description="Where the order goes.">
    <bo-field-group>
      <bo-field v-slot="field" label="Street">
        <bo-input v-bind="field" v-model="street" full-width />
      </bo-field>
      <bo-field-separator label="Or pick up" />
      <bo-field v-slot="field" label="Store">
        <bo-input v-bind="field" full-width />
      </bo-field>
    </bo-field-group>
  </bo-field-set>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A címke a `for` attribútummal mutat a vezérlőre, a vezérlő pedig a `<id>-control` azonosítót kapja.
- A leírás és a hibák a dokumentumban a vezérlő előtt helyezkednek el, és az `aria-describedby` attribútumon keresztül írják le a vezérlőt.
- A hibák `alert` szerepkörűek, így a kisegítő technológiák bejelentik a megjelenő hibát.
- A `bo-field-set` egy `legend` elemmel ellátott `fieldset` elemet renderel. Ha rajta beállítja a `disabled` propot, a benne lévő összes vezérlő letiltott lesz.
- A `bo-field` komponensen beállított `disabled` elhalványítja a címkét, és a slot propjain keresztül jut el a vezérlőhöz. Azt a vezérlőt, amely nem köti ezeket, nem tiltja le.

## API-referencia {#api-reference}

### `bo-field` propok {#bo-field-props}

| Prop              | Típus                                        | Alapértelmezett        | Leírás                                                        |
| ----------------- | -------------------------------------------- | ---------------------- | ------------------------------------------------------------- |
| `id`              | `string`                                     | Automatikusan generált | A mező azonosítója. A vezérlő azonosítója `<id>-control`.     |
| `dataTestId`      | `string`                                     | Automatikusan generált | Teszt azonosító attribútum.                                   |
| `label`           | `string`                                     | -                      | Látható címke.                                                |
| `description`     | `string`                                     | -                      | Kiegészítő szöveg.                                            |
| `error`           | `string \| string[]`                         | -                      | Egy vagy több hibaüzenet.                                     |
| `required`        | `boolean`                                    | `false`                | Megjeleníti a kötelező mező jelölését.                        |
| `disabled`        | `boolean`                                    | `false`                | Elhalványítja a címkét, és letiltja a kötött vezérlőt.        |
| `orientation`     | `'vertical' \| 'horizontal' \| 'responsive'` | `vertical`             | A vezérlő helyzete.                                           |
| `controlPosition` | `'start' \| 'end'`                           | `end`                  | Az oldal, amelyen a vezérlő a címkéje mellett helyezkedik el. |

### `bo-field` slotok {#bo-field-slots}

| Slot      | Propok                                             | Leírás     |
| --------- | -------------------------------------------------- | ---------- |
| `default` | `id`, `ariaDescribedBy`, `ariaInvalid`, `disabled` | A vezérlő. |

### `bo-field-group` propok {#bo-field-group-props}

`id` és `dataTestId`. Az alapértelmezett slot tartalmazza a mezőket.

### `bo-field-set` propok {#bo-field-set-props}

| Prop            | Típus                          | Alapértelmezett        | Leírás                                  |
| --------------- | ------------------------------ | ---------------------- | --------------------------------------- |
| `id`            | `string`                       | Automatikusan generált | Az elem azonosítója.                    |
| `dataTestId`    | `string`                       | Automatikusan generált | Teszt azonosító attribútum.             |
| `legend`        | `string`                       | -                      | A csoport akadálymentes neve.           |
| `legendVariant` | `'legend' \| 'label'`          | `legend`               | A csoportcím mérete.                    |
| `description`   | `string`                       | -                      | A csoportcím alatti szöveg.             |
| `disabled`      | `boolean`                      | `false`                | Letiltja a csoport összes vezérlőjét.   |
| `ariaLabel`     | `HTMLAttributes['aria-label']` | -                      | Akadálymentes név, ha nincs csoportcím. |

### `bo-field-separator` propok {#bo-field-separator-props}

| Prop         | Típus    | Alapértelmezett        | Leírás                            |
| ------------ | -------- | ---------------------- | --------------------------------- |
| `id`         | `string` | Automatikusan generált | Az elem azonosítója.              |
| `dataTestId` | `string` | Automatikusan generált | Teszt azonosító attribútum.       |
| `label`      | `string` | -                      | A vonal közepén megjelenő szöveg. |
