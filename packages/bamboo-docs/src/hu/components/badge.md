---
title: Badge
description: Kis címke, amely állapotot, kategóriát vagy metaadatot jelez egy elemen.
category: display
tags:
  - badge
  - status
  - tag
outline: deep
---

<script setup lang="ts">
import { BoBadge } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-badge label="Badge" />`;

const slotExample = `<bo-badge>apple</bo-badge>`;

const kindsExample = `<div class="flex items-center gap-4">
  <bo-badge label="Default" kind="default" />
  <bo-badge label="Outline" kind="outline" variant="secondary" />
  <bo-badge label="Ghost" kind="ghost" variant="secondary" />
  <bo-badge label="Link" kind="link" />
</div>`;

const filledVariantsExample = `<div class="flex flex-wrap items-center gap-4">
  <bo-badge label="Primary" variant="primary" />
  <bo-badge label="Secondary" variant="secondary" />
  <bo-badge label="Success" variant="success" />
  <bo-badge label="Warning" variant="warning" />
  <bo-badge label="Destructive" variant="destructive" />
  <bo-badge label="Light" variant="light" />
  <bo-badge label="Black" variant="black" />
</div>`;

const outlineVariantsExample = `<div class="flex flex-wrap items-center gap-4">
  <bo-badge label="Primary" kind="outline" variant="primary" />
  <bo-badge label="Secondary" kind="outline" variant="secondary" />
  <bo-badge label="Success" kind="outline" variant="success" />
  <bo-badge label="Warning" kind="outline" variant="warning" />
  <bo-badge label="Destructive" kind="outline" variant="destructive" />
  <bo-badge label="Light" kind="outline" variant="light" />
  <bo-badge label="Black" kind="outline" variant="black" />
</div>`;

const sizesExample = `<div class="flex items-center gap-4">
  <bo-badge label="Small" size="sm" />
  <bo-badge label="Default" size="default" />
  <bo-badge label="Large" size="lg" />
</div>`;

const shapesExample = `<div class="flex items-center gap-4">
  <bo-badge label="Default" shape="default" />
  <bo-badge label="Pill" shape="pill" />
  <bo-badge label="Flat" shape="flat" />
  <bo-badge prefix-icon="x_octagon" shape="circle" aria-label="Blocked" />
  <bo-badge prefix-icon="x_octagon" shape="circle" kind="outline" aria-label="Blocked" />
</div>`;

const iconsExample = `<div class="flex items-center gap-4">
  <bo-badge label="Verified" prefix-icon="check" variant="success" />
  <bo-badge label="Remove" suffix-icon="x" variant="secondary" />
  <bo-badge suffix-icon="zap" variant="warning" aria-label="Fast" />
</div>`;

const customColorsExample = `<div class="flex items-center gap-4">
  <bo-badge label="CB" custom-color="#880808" />
  <bo-badge label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
  <bo-badge label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
  <bo-badge label="CB" kind="outline" custom-color="oklch(59.6% 0.145 163.225)" />
</div>`;

const cursorExample = `<div class="flex flex-wrap gap-4">
  <bo-badge label="cursor-auto" cursor="cursor-auto" />
  <bo-badge label="cursor-pointer" cursor="cursor-pointer" />
  <bo-badge label="cursor-not-allowed" cursor="cursor-not-allowed" />
</div>`;
</script>

# Badge

A jelvény (badge) kis címke, amely állapotot, kategóriát vagy egyéb metaadatot jelenít meg.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-badge label="Badge" />
</ExampleFrame>

A tartalmat az alapértelmezett slotba is elhelyezheted:

<ExampleFrame :code="slotExample">
  <bo-badge>apple</bo-badge>
</ExampleFrame>

## Fajták {#kinds}

A jelvénynek négy fajtája van. Az alapértelmezett a `default`.

- `default`: kitöltött háttér.
- `outline`: átlátszó háttér szegéllyel. A `variant="secondary"` beállítással a körvonalas jelvény semleges színű.
- `ghost`: nincs háttér és szegély. Hivatkozáson belül rámutatáskor hátteret kap.
- `link`: a változat színével megegyező szöveg. Hivatkozáson belül rámutatáskor aláhúzottá válik.

<ExampleFrame :code="kindsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Default" kind="default" />
    <bo-badge label="Outline" kind="outline" variant="secondary" />
    <bo-badge label="Ghost" kind="ghost" variant="secondary" />
    <bo-badge label="Link" kind="link" />
  </div>
</ExampleFrame>

## Változatok {#variants}

### Kitöltött {#filled}

A `light` és a `black` változat mindkét témában ugyanazokat a színeket tartja meg.

<ExampleFrame :code="filledVariantsExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-badge label="Primary" variant="primary" />
    <bo-badge label="Secondary" variant="secondary" />
    <bo-badge label="Success" variant="success" />
    <bo-badge label="Warning" variant="warning" />
    <bo-badge label="Destructive" variant="destructive" />
    <bo-badge label="Light" variant="light" />
    <bo-badge label="Black" variant="black" />
  </div>
</ExampleFrame>

### Körvonalas {#outline}

<ExampleFrame :code="outlineVariantsExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-badge label="Primary" kind="outline" variant="primary" />
    <bo-badge label="Secondary" kind="outline" variant="secondary" />
    <bo-badge label="Success" kind="outline" variant="success" />
    <bo-badge label="Warning" kind="outline" variant="warning" />
    <bo-badge label="Destructive" kind="outline" variant="destructive" />
    <bo-badge label="Light" kind="outline" variant="light" />
    <bo-badge label="Black" kind="outline" variant="black" />
  </div>
</ExampleFrame>

## Méretek {#sizes}

A `default` méret 12 px-es szöveget használ. Az `lg` méret 14 px-es szöveget használ.

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Small" size="sm" />
    <bo-badge label="Default" size="default" />
    <bo-badge label="Large" size="lg" />
  </div>
</ExampleFrame>

## Alakzatok {#shapes}

Az elérhető alakzatok: `default`, `pill`, `flat` és `circle`.

:::warning
Kör alakú jelvény rendereléséhez állítsd be a `shape="circle"` értéket, adj meg egy `prefixIcon` vagy `suffixIcon` értéket, és hagyd el a `label` propot. Ha mindkét ikont beállítod, a kör az előtagikont jeleníti meg.
:::

<ExampleFrame :code="shapesExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Default" shape="default" />
    <bo-badge label="Pill" shape="pill" />
    <bo-badge label="Flat" shape="flat" />
    <bo-badge prefix-icon="x_octagon" shape="circle" aria-label="Blocked" />
    <bo-badge prefix-icon="x_octagon" shape="circle" kind="outline" aria-label="Blocked" />
  </div>
</ExampleFrame>

## Ikonok {#icons}

A `prefixIcon` és a `suffixIcon` proppal ikonokat jeleníthetsz meg a címke előtt vagy után. Az ikonok 12 px-esek, az `lg` méretű jelvényekben 14 px-esek. A címke nélküli jelvény azt az ikont jeleníti meg, amelyet beállított. Adj neki akadálymentes nevet az `ariaLabel` proppal.

<ExampleFrame :code="iconsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Verified" prefix-icon="check" variant="success" />
    <bo-badge label="Remove" suffix-icon="x" variant="secondary" />
    <bo-badge suffix-icon="zap" variant="warning" aria-label="Fast" />
  </div>
</ExampleFrame>

## Egyéni színek {#custom-colors}

A `customColor` és a `customTextColor` proppal bármilyen színt beállíthatsz. Hexadecimális, RGB, RGBA és OKLCH értékeket, valamint CSS-változókat fogadnak el.

<ExampleFrame :code="customColorsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="CB" custom-color="#880808" />
    <bo-badge label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
    <bo-badge label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
    <bo-badge label="CB" kind="outline" custom-color="oklch(59.6% 0.145 163.225)" />
  </div>
</ExampleFrame>

## Kurzor {#cursor}

<ExampleFrame :code="cursorExample">
  <div class="flex flex-wrap gap-4">
    <bo-badge label="cursor-auto" cursor="cursor-auto" />
    <bo-badge label="cursor-pointer" cursor="cursor-pointer" />
    <bo-badge label="cursor-not-allowed" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## API-referencia {#api-reference}

### Propok {#props}

| Prop              | Típus                          | Alapértelmezett        | Leírás                                                                                                               |
| ----------------- | ------------------------------ | ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `id`              | `string`                       | Automatikusan generált | Az elem azonosítója.                                                                                                 |
| `dataTestId`      | `string`                       | Automatikusan generált | Az elem teszt azonosítója.                                                                                           |
| `label`           | `string`                       | -                      | A jelvény szövege.                                                                                                   |
| `kind`            | `BoBadgeKind`                  | `default`              | A jelvény fajtája: `default` (kitöltött), `outline`, `ghost` vagy `link`.                                            |
| `size`            | `BoBadgeSize`                  | `default`              | A jelvény mérete: `sm`, `default` vagy `lg`.                                                                         |
| `shape`           | `BoBadgeShape`                 | `default`              | A jelvény alakja: `default`, `pill`, `flat` vagy `circle`.                                                           |
| `variant`         | `BoBadgeVariant`               | `primary`              | A jelvény színváltozata.                                                                                             |
| `cursor`          | `BoCursor`                     | `cursor-auto`          | A jelvény kurzora.                                                                                                   |
| `customColor`     | `string`                       | -                      | Egyéni háttérszín, körvonalas jelvény esetén a szegély színe, ghost vagy link fajtájú jelvény esetén a szöveg színe. |
| `customTextColor` | `string`                       | -                      | Egyéni szövegszín.                                                                                                   |
| `prefixIcon`      | `Icon`                         | -                      | A címke előtti ikon.                                                                                                 |
| `suffixIcon`      | `Icon`                         | -                      | A címke utáni ikon.                                                                                                  |
| `role`            | `HTMLAttributes['role']`       | `status`               | Az elem ARIA-szerepköre.                                                                                             |
| `ariaLabel`       | `HTMLAttributes['aria-label']` | -                      | Az akadálymentes név. Állítsd be a csak ikont megjelenítő jelvényeken.                                               |

### Slotok {#slots}

| Név       | Leírás                                                                                                 |
| --------- | ------------------------------------------------------------------------------------------------------ |
| `default` | A jelvény tartalma. Felváltja a `label` propot; a `prefixIcon` és a `suffixIcon` továbbra is érvényes. |
