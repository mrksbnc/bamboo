---
title: Avatar
description: Egy felhasználó vagy entitás grafikus megjelenítése képből, monogramból vagy tartalékképből.
category: display
tags:
  - avatar
  - profile
  - user
  - image
  - initials
outline: deep
---

<script setup lang="ts">
import { BoAvatar, BoAvatarGroup, BoAvatarGroupCount } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-avatar label="Avatar" />
<bo-avatar src="../../assets/avatar.jpeg" />
<bo-avatar />`;

const variantsExample = `<bo-avatar label="Primary" variant="primary" />
<bo-avatar label="Secondary" variant="secondary" />
<bo-avatar label="Destructive" variant="destructive" />
<bo-avatar label="Warning" variant="warning" />
<bo-avatar label="Success" variant="success" />
<bo-avatar label="Dark" variant="dark" />`;

const sizesExample = `<bo-avatar label="XS" size="xs" />
<bo-avatar label="SM" size="sm" />
<bo-avatar label="Default" size="default" />
<bo-avatar label="LG" size="lg" />
<bo-avatar label="XL" size="xl" />`;

const shapesExample = `<bo-avatar label="Default" kind="default" />
<bo-avatar label="Flat" kind="flat" />
<bo-avatar label="Circle" kind="circle" />
<bo-avatar label="Outline" kind="outline" />
<bo-avatar label="Outline Flat" kind="outline-flat" />
<bo-avatar label="Outline Circle" kind="outline-circle" />`;

const indicatorsExample = `<bo-avatar label="Online" indicator-kind="online" />
<bo-avatar label="Offline" indicator-kind="offline" />
<bo-avatar label="Busy" indicator-kind="busy" />
<bo-avatar label="Away" indicator-kind="away" />`;

const indicatorPositionExample = `<bo-avatar label="TL" indicator-position="top-left" indicator-kind="online" />
<bo-avatar label="TR" indicator-position="top-right" indicator-kind="offline" />
<bo-avatar label="BL" indicator-position="bottom-left" indicator-kind="busy" />
<bo-avatar label="BR" indicator-position="bottom-right" indicator-kind="away" />`;

const customColorsExample = `<bo-avatar label="CB" custom-color="#880808" custom-text-color="#FFFFFF" />
<bo-avatar label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
<bo-avatar label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
<bo-avatar label="OL" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />`;

const cursorExample = `<bo-avatar label="cursor-auto" cursor="cursor-auto" />
<bo-avatar label="cursor-pointer" cursor="cursor-pointer" />
<bo-avatar label="cursor-not-allowed" cursor="cursor-not-allowed" />`;

const groupExample = `<bo-avatar-group aria-label="Members">
  <bo-avatar label="AL" size="lg" aria-label="Ada Lovelace" />
  <bo-avatar label="GH" size="lg" aria-label="Grace Hopper" />
  <bo-avatar label="KJ" size="lg" aria-label="Katherine Johnson" />
  <bo-avatar-group-count size="lg" aria-label="3 more members">+3</bo-avatar-group-count>
</bo-avatar-group>`;
</script>

# Avatar

Egy felhasználó vagy entitás grafikus megjelenítése képből, monogramból vagy tartalékképből.

:::tip
Ha sem az `src`, sem a `label` nincs megadva, egy alapértelmezett tartalékkép jelenik meg.
:::

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Avatar" />
    <bo-avatar src="../../assets/avatar.jpeg" />
    <bo-avatar />
  </div>
</ExampleFrame>

## Változatok {#variants}

<ExampleFrame :code="variantsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Primary" variant="primary" />
    <bo-avatar label="Secondary" variant="secondary" />
    <bo-avatar label="Destructive" variant="destructive" />
    <bo-avatar label="Warning" variant="warning" />
    <bo-avatar label="Success" variant="success" />
    <bo-avatar label="Dark" variant="dark" />
  </div>
</ExampleFrame>

## Méretek {#sizes}

<ExampleFrame :code="sizesExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="XS" size="xs" />
    <bo-avatar label="SM" size="sm" />
    <bo-avatar label="Default" size="default" />
    <bo-avatar label="LG" size="lg" />
    <bo-avatar label="XL" size="xl" />
  </div>
</ExampleFrame>

## Formák {#shapes}

Az avatar alakját a `kind` proppal szabályozhatod.

<ExampleFrame :code="shapesExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Default" kind="default" />
    <bo-avatar label="Flat" kind="flat" />
    <bo-avatar label="Circle" kind="circle" />
    <bo-avatar label="Outline" kind="outline" />
    <bo-avatar label="Outline Flat" kind="outline-flat" />
    <bo-avatar label="Outline Circle" kind="outline-circle" />
  </div>
</ExampleFrame>

## Jelzők {#indicators}

Az `indicatorKind` proppal állapotjelzőt jeleníthetsz meg az avataron.

<ExampleFrame :code="indicatorsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Online" indicator-kind="online" />
    <bo-avatar label="Offline" indicator-kind="offline" />
    <bo-avatar label="Busy" indicator-kind="busy" />
    <bo-avatar label="Away" indicator-kind="away" />
  </div>
</ExampleFrame>

## A jelző helyzete {#indicator-position}

A jelző elhelyezéséhez használd az `indicatorPosition` propot. Alapértelmezett értéke `top-right`.

<ExampleFrame :code="indicatorPositionExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="TL" indicator-position="top-left" indicator-kind="online" />
    <bo-avatar label="TR" indicator-position="top-right" indicator-kind="offline" />
    <bo-avatar label="BL" indicator-position="bottom-left" indicator-kind="busy" />
    <bo-avatar label="BR" indicator-position="bottom-right" indicator-kind="away" />
  </div>
</ExampleFrame>

## Csoport {#group}

Az avatarokat helyezd egy `bo-avatar-group` elembe, hogy átfedjék egymást. Az el nem férő avatarokhoz adj hozzá egy `bo-avatar-group-count` elemet. A számlálónak ugyanazt a `size` értéket add, mint az avataroknak.

<ExampleFrame :code="groupExample">
  <bo-avatar-group aria-label="Members">
    <bo-avatar label="AL" size="lg" aria-label="Ada Lovelace" />
    <bo-avatar label="GH" size="lg" aria-label="Grace Hopper" />
    <bo-avatar label="KJ" size="lg" aria-label="Katherine Johnson" />
    <bo-avatar-group-count size="lg" aria-label="3 more members">+3</bo-avatar-group-count>
  </bo-avatar-group>
</ExampleFrame>

## Egyéni színek {#custom-colors}

A `customColor` és a `customTextColor` proppal bármilyen színt beállíthatsz. Hexadecimális, RGB, RGBA és OKLCH értékeket, valamint CSS-változókat fogadnak el.

<ExampleFrame :code="customColorsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="CB" custom-color="#880808" custom-text-color="#FFFFFF" />
    <bo-avatar label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
    <bo-avatar label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
    <bo-avatar label="OL" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />
  </div>
</ExampleFrame>

## Kurzor {#cursor}

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="cursor-auto" cursor="cursor-auto" />
    <bo-avatar label="cursor-pointer" cursor="cursor-pointer" />
    <bo-avatar label="cursor-not-allowed" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Ha nincs megadva sem `src`, sem `label`, vagy a kép nem töltődik be, és nincs `label`, az avatar egy felhasználóikont jelenít meg.
- Az avatar `role="img"` attribútummal rendelkezik. Az `aria-label` értékét állítsd a személy nevére.
- A jelzőnek nincs szövege. Az állapotot a címkében nevezd meg, például: `aria-label="Ada Lovelace, online"`.
- A csoportot az `aria-label` attribútummal nevezd meg, a számláló címkéjében pedig add meg, hogy mit számlál.

## API-referencia {#api-reference}

### Propok {#props}

| Prop                | Típus                          | Alapértelmezett        | Leírás                                     |
| ------------------- | ------------------------------ | ---------------------- | ------------------------------------------ |
| `id`                | `string`                       | Automatikusan generált | Az elem azonosítója.                       |
| `dataTestId`        | `string`                       | Automatikusan generált | Az elem teszt azonosítója.                 |
| `label`             | `string`                       | -                      | Az avatar monogramcímkéje.                 |
| `src`               | `string`                       | -                      | Az avatar képének URL-je.                  |
| `alt`               | `string`                       | -                      | Az avatarkép helyettesítő szövege.         |
| `kind`              | `BoAvatarKind`                 | `'circle'`             | Az avatar alakja.                          |
| `size`              | `BoAvatarSize`                 | `'default'`            | Az avatar mérete.                          |
| `cursor`            | `BoCursor`                     | `cursor-auto`          | Az avatar kurzorstílusa.                   |
| `variant`           | `BoAvatarVariant`              | `'secondary'`          | Az avatar színváltozata.                   |
| `customColor`       | `string`                       | -                      | Az avatar egyéni háttérszíne.              |
| `customTextColor`   | `string`                       | -                      | Az avatar egyéni szövegszíne.              |
| `indicatorKind`     | `BoAvatarIndicatorKind`        | `'none'`               | Az állapotjelző típusa.                    |
| `indicatorPosition` | `BoAvatarIndicatorPosition`    | `'top-right'`          | A jelző helyzete.                          |
| `role`              | `HTMLAttributes['role']`       | -                      | Az elem szerepköre.                        |
| `ariaLabel`         | `HTMLAttributes['aria-label']` | -                      | Az aktuális elemet megnevező karakterlánc. |

### `BoAvatarGroup` propok {#boavatargroup-props}

| Prop         | Típus                          | Alapértelmezett        | Leírás                        |
| ------------ | ------------------------------ | ---------------------- | ----------------------------- |
| `id`         | `string`                       | Automatikusan generált | Az elem azonosítója.          |
| `dataTestId` | `string`                       | Automatikusan generált | Az elem `data-testid` értéke. |
| `role`       | `HTMLAttributes['role']`       | `group`                | A csoport ARIA-szerepköre.    |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                      | A csoport akadálymentes neve. |

### `BoAvatarGroupCount` propok {#boavatargroupcount-props}

| Prop         | Típus                          | Alapértelmezett        | Leírás                         |
| ------------ | ------------------------------ | ---------------------- | ------------------------------ |
| `id`         | `string`                       | Automatikusan generált | Az elem azonosítója.           |
| `dataTestId` | `string`                       | Automatikusan generált | Az elem `data-testid` értéke.  |
| `size`       | `BoAvatarSize`                 | `'default'`            | A számláló mérete.             |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                      | A számláló akadálymentes neve. |
