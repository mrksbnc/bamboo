---
title: Switch
description: Egy beállítás be- vagy kikapcsolása.
category: form
tags: [switch, form, input]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoSwitch } from '@mrksbnc/bamboo-vue';

const enabled = ref(true);
const locked = true;

const example = `<bo-switch
  v-model="enabled"
  label="Email notifications"
  description="Receive project updates by email."
/>`;

const controlledExample = `<bo-switch :model-value="locked" label="Required by your organization" />
<bo-switch :default-value="true" label="Starts on, then manages itself" />`;

const sizesExample = `<bo-switch v-model="enabled" size="sm" label="Small" />
<bo-switch v-model="enabled" label="Default" />`;

const statesExample = `<bo-switch v-model="enabled" label="Vertical" orientation="vertical" />
<bo-switch label="Unavailable" disabled />
<bo-switch v-model="enabled" custom-color="#16a34a" label="Custom color" />`;
</script>

# Switch

A `bo-switch` komponenst azonnal érvénybe lépő beállításokhoz használja, opcionális címkével és leírással.

## Használat {#usage}

Az állapotot a `v-model` direktívával kötheti. A címkére kattintva a kapcsoló átvált.

<ExampleFrame :code="example">
  <bo-switch
    v-model="enabled"
    label="Email notifications"
    description="Receive project updates by email."
  />
</ExampleFrame>

## Vezérelt és nem vezérelt használat {#controlled-and-uncontrolled}

Ha átadja a `modelValue` értékét, akár `v-model` direktívával, akár egyirányú `:model-value` kötéssel, a kapcsolót a szülőkomponens vezérli: egy kattintás kibocsátja az `update:modelValue` eseményt, és a kapcsoló csak akkor jeleníti meg az új állapotot, amikor a szülőkomponens visszaadja azt. Ha nem adja át a `modelValue` értékét, a kapcsoló saját állapotot tart fenn, amely a `defaultValue` értékéből indul.

<ExampleFrame :code="controlledExample">
  <div class="grid gap-3">
    <bo-switch :model-value="locked" label="Required by your organization" />
    <bo-switch :default-value="true" label="Starts on, then manages itself" />
  </div>
</ExampleFrame>

## Méretek {#sizes}

Sűrű elrendezésekhez, például egy felugró panelen belüli beállításlistához, állítsa be a `size="sm"` attribútumot.

<ExampleFrame :code="sizesExample">
  <div class="grid gap-3">
    <bo-switch v-model="enabled" size="sm" label="Small" />
    <bo-switch v-model="enabled" label="Default" />
  </div>
</ExampleFrame>

## Tájolás és állapotok {#orientation-and-states}

Ha a címkét a vezérlő alá szeretné helyezni, állítsa be az `orientation="vertical"` attribútumot. Ha beállítja a `disabled` propot, a vezérlő és a címkéje halványabban jelenik meg. A bekapcsolt sáv színének lecseréléséhez adjon meg egy színt a `custom-color` propban, vagy adjon meg egy objektumot, ha részenként és állapotonként szeretné beállítani a színeket.

<ExampleFrame :code="statesExample">
  <div class="grid gap-4">
    <bo-switch v-model="enabled" label="Vertical" orientation="vertical" />
    <bo-switch label="Unavailable" disabled />
    <bo-switch v-model="enabled" custom-color="#16a34a" label="Custom color" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A vezérlő egy `switch` szerepkörű, `aria-checked` attribútummal rendelkező gomb. A Szóköz és az Enter billentyű átváltja.
- A `label` a gombhoz tartozó natív `label` elem, a `description` pedig az `aria-describedby` attribútumon keresztül kapcsolódik.
- Ha nincs látható címke, állítsa be az `aria-label` attribútumot.

## API-referencia {#api-reference}

### Propok {#props}

| Prop               | Típus                            | Alapértelmezett        | Leírás                                                                    |
| ------------------ | -------------------------------- | ---------------------- | ------------------------------------------------------------------------- |
| `id`               | `string`                         | Automatikusan generált | A kapcsológomb azonosítója.                                               |
| `dataTestId`       | `string`                         | Automatikusan generált | A gyökérelem teszt azonosítója.                                           |
| `modelValue`       | `boolean`                        | -                      | A bekapcsolt állapot. Ha átadja, a kapcsolót a szülőkomponens vezérli.    |
| `defaultValue`     | `boolean`                        | `false`                | A kezdeti állapot, ha nem adja át a `modelValue` értékét.                 |
| `orientation`      | `'horizontal' \| 'vertical'`     | `'horizontal'`         | A vezérlő és a címkéje elrendezésének iránya.                             |
| `size`             | `'sm' \| 'default'`              | `'default'`            | A sáv és a fogantyú mérete.                                               |
| `label`            | `string`                         | -                      | A látható címke. A rá való kattintás átváltja a kapcsolót.                |
| `description`      | `string`                         | -                      | A címke alatti kiegészítő szöveg.                                         |
| `disabled`         | `boolean`                        | `false`                | Ha `true`, a kapcsoló nem kerülhet fókuszba, és nem váltható át.          |
| `required`         | `boolean`                        | `false`                | Ha `true`, a kapcsoló kötelezőként van megjelölve.                        |
| `name`             | `string`                         | -                      | A kapcsológomb `name` attribútuma.                                        |
| `value`            | `string`                         | -                      | A kapcsológomb `value` attribútuma.                                       |
| `customColor`      | `string \| BoSwitchCustomColors` | -                      | A bekapcsolt sáv egyéni színe, vagy részenkénti és állapotonkénti színek. |
| `customThumbColor` | `string`                         | -                      | A fogantyú színe mindkét állapotban.                                      |
| `role`             | `string`                         | `'switch'`             | A gomb ARIA-szerepköre.                                                   |
| `ariaLabel`        | `string`                         | -                      | A kapcsoló akadálymentes neve. Akkor használja, ha nincs látható címke.   |
| `ariaLabelledBy`   | `string`                         | -                      | A kapcsolót megnevező elemek azonosítói.                                  |
| `ariaDescribedBy`  | `string`                         | -                      | A kapcsolót leíró további elemek azonosítói.                              |
| `ariaInvalid`      | `boolean \| string`              | -                      | Hibaüzenet nélkül érvénytelenként jelöli meg a kapcsolót.                 |

A `BoSwitchCustomColors` a következő opcionális mezőkkel rendelkezik: `background`, `checkedBackground`, `border`, `thumb`, `checkedThumb` és `text`.

### Események {#events}

| Esemény             | Adat      | Leírás                                  |
| ------------------- | --------- | --------------------------------------- |
| `update:modelValue` | `boolean` | A kapcsoló az átváltásakor bocsátja ki. |

### Slotok {#slots}

| Név       | Leírás                                       |
| --------- | -------------------------------------------- |
| `default` | A címke és a leírás alatti további tartalom. |
