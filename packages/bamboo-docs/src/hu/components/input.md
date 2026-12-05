---
title: Input
description: Egysoros szöveg és űrlapértékek bekérése.
category: form
tags: [input, form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoInput } from '@mrksbnc/bamboo-vue';

const password = ref('secret');
const basicExample = `<div class="w-full max-w-sm">
  <bo-input label="Email" placeholder="you@example.com" />
</div>`;
const descriptionExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-input label="Username" description="Choose a public name." />
  <bo-input label="Invite code" error="Code not found." />
</div>`;
const typeExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-input label="Email" type="email" required />
  <bo-input v-model="password" label="Password" type="password" reveal-password />
</div>`;
const iconExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-input prefix-icon="search" placeholder="Search" aria-label="Search" />
  <bo-input label="Disabled" model-value="Locked value" disabled />
</div>`;
</script>

# Input

A `bo-input` komponenst egysoros értékekhez használja. Címkét, natív beviteli mezőt, opcionális ikonokat és segítő szöveget renderel. A beviteli mező 36 px magas, 8 px-es lekerekítéssel és 2 px-es fókuszkerettel.

## Használat {#usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-sm">
    <bo-input label="Email" placeholder="you@example.com" />
  </div>
</ExampleFrame>

## Leírás és validálás {#description-and-validation}

Kiegészítő szöveghez használja a `description` propot. Ha beállítja az `error` propot, a beviteli mező megjeleníti az üzenetet, érvénytelen állapotot jelző szegélyt kap, és beállítja az `aria-invalid="true"` attribútumot; a `state="invalid"` beállítására nincs szükség.

<ExampleFrame :code="descriptionExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-input label="Username" description="Choose a public name." />
    <bo-input label="Invite code" error="Code not found." />
  </div>
</ExampleFrame>

## Típusok {#types}

A `type` prop a natív beviteli mező típusának felel meg. Ha egy jelszómezőn beállítja a `reveal-password` propot, az értéket megjelenítő és elrejtő gomb akkor jelenik meg, amikor a mezőnek már van értéke. A kötelező mező jelölője a címke szövegét követi.

<ExampleFrame :code="typeExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-input label="Email" type="email" required />
    <bo-input v-model="password" label="Password" type="password" reveal-password />
  </div>
</ExampleFrame>

## Ikonok és letiltott állapot {#icons-and-disabled-state}

<ExampleFrame :code="iconExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-input prefix-icon="search" placeholder="Search" aria-label="Search" />
    <bo-input label="Disabled" model-value="Locked value" disabled />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A beviteli mező megtartja a `type` értékéből adódó implicit szerepkört, így a képernyőolvasók a szöveges beviteli mezőt szövegdobozként jelentik be.
- A `description`, a `hint` és az `error` szövege az `aria-describedby` attribútumon keresztül kapcsolódik a mezőhöz; az `error` ezenfelül az `aria-errormessage` attribútumon keresztül is.
- Egy `bo-form-field` elemen belül kösse a slot `ariaInvalid` értékét az `aria-invalid` attribútumhoz, hogy a beviteli mező az érvénytelen állapot szegélyével jelenjen meg.

## API {#api}

### Propok {#props}

| Prop                                    | Típus                         | Alapértelmezett        | Leírás                                                                                                                    |
| --------------------------------------- | ----------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                     | `string`                      | Automatikusan generált | A natív beviteli mező azonosítója és teszt azonosítója.                                                                   |
| `modelValue`                            | `string`                      | `''`                   | A `v-model` direktívával kötött érték.                                                                                    |
| `type`                                  | natív beviteli típus          | `'text'`               | A natív beviteli mező típusa.                                                                                             |
| `label`                                 | `string`                      | -                      | A látható címke.                                                                                                          |
| `placeholder` / `name` / `autocomplete` | `string`                      | -                      | A natív helykitöltő szöveg, az űrlapmező neve és az automatikus kitöltésre vonatkozó javaslat.                            |
| `state`                                 | `default \| valid \| invalid` | `'default'`            | A validálási állapot megjelenése.                                                                                         |
| `description` / `hint`                  | `string`                      | -                      | A beviteli mező alatti kiegészítő szöveg. Ha mindkettőt beállítja, a `description` jelenik meg.                           |
| `error`                                 | `string`                      | -                      | A hibaüzenet. Ha beállítja, a beviteli mező érvénytelen lesz, és az üzenet felváltja a többi szöveget.                    |
| `required`                              | `boolean`                     | `false`                | Ha `true`, a mező kitöltése kötelező, és a címke jelölőt jelenít meg.                                                     |
| `disabled` / `readOnly`                 | `boolean`                     | `false`                | Ha `true`, a beviteli mező letiltott vagy csak olvasható. A letiltott beviteli mező a címkéjét is halványan jeleníti meg. |
| `autofocus`                             | `boolean`                     | `false`                | Ha `true`, a beviteli mező a komponens csatolásakor fókuszba kerül.                                                       |
| `prefixIcon` / `suffixIcon`             | `Icon`                        | -                      | A beviteli mezőn belüli ikonok az érték előtt és után.                                                                    |
| `revealPassword`                        | `boolean`                     | `false`                | Ha `true`, a jelszómező láthatósági kapcsolót jelenít meg, amint van értéke.                                              |
| `fullWidth`                             | `boolean`                     | `false`                | Ha `true`, a beviteli mező kitölti a rendelkezésre álló szélességet.                                                      |
| `role`                                  | `string`                      | -                      | A natív beviteli mező ARIA-szerepköre. Az implicit szerepkör megtartásához hagyja beállítatlanul.                         |
| `ariaLabel` / `ariaDescribedBy`         | `string`                      | -                      | Az akadálymentes név és leírás. Az `ariaDescribedBy` felváltja a segítő szövegre mutató generált hivatkozást.             |
| `ariaInvalid`                           | `boolean \| string`           | -                      | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a beviteli mező az érvénytelen állapot szegélyével jelenik meg.   |

### Események, slotok és metódusok {#events-slots-and-methods}

| Név                                   | Fajta            | Leírás                                                    |
| ------------------------------------- | ---------------- | --------------------------------------------------------- |
| `update:modelValue`                   | esemény          | Az érték megváltozott.                                    |
| `focus` / `blur` / `change`           | esemény          | A natív beviteli mező kibocsátotta az eseményt.           |
| `prefixIconClick` / `suffixIconClick` | esemény          | A felhasználó az előtag- vagy az utótagikonra kattintott. |
| `topRightContent`                     | slot             | A címkesor végén megjelenő tartalom.                      |
| `focus`                               | elérhető metódus | A natív beviteli mezőre viszi a fókuszt.                  |
