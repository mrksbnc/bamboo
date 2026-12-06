---
title: Avatar
description: Eine grafische Darstellung eines Nutzers oder einer Entität, gerendert aus einem Bild, Initialen oder einem Fallback.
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

Eine grafische Darstellung eines Nutzers oder einer Entität, gerendert aus einem Bild, Initialen oder einem Fallback-Bild.

:::tip
Wenn weder `src` noch `label` angegeben ist, wird ein Standard-Fallback-Bild gerendert.
:::

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Avatar" />
    <bo-avatar src="../../assets/avatar.jpeg" />
    <bo-avatar />
  </div>
</ExampleFrame>

## Varianten {#variants}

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

## Größen {#sizes}

<ExampleFrame :code="sizesExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="XS" size="xs" />
    <bo-avatar label="SM" size="sm" />
    <bo-avatar label="Default" size="default" />
    <bo-avatar label="LG" size="lg" />
    <bo-avatar label="XL" size="xl" />
  </div>
</ExampleFrame>

## Formen {#shapes}

Verwende die Prop `kind`, um die Form des Avatars festzulegen.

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

## Indikatoren {#indicators}

Verwende `indicatorKind`, um einen Statusindikator auf dem Avatar anzuzeigen.

<ExampleFrame :code="indicatorsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="Online" indicator-kind="online" />
    <bo-avatar label="Offline" indicator-kind="offline" />
    <bo-avatar label="Busy" indicator-kind="busy" />
    <bo-avatar label="Away" indicator-kind="away" />
  </div>
</ExampleFrame>

## Position des Indikators {#indicator-position}

Verwende `indicatorPosition`, um den Indikator zu platzieren. Der Standardwert ist `top-right`.

<ExampleFrame :code="indicatorPositionExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="TL" indicator-position="top-left" indicator-kind="online" />
    <bo-avatar label="TR" indicator-position="top-right" indicator-kind="offline" />
    <bo-avatar label="BL" indicator-position="bottom-left" indicator-kind="busy" />
    <bo-avatar label="BR" indicator-position="bottom-right" indicator-kind="away" />
  </div>
</ExampleFrame>

## Gruppe {#group}

Platziere Avatare in einer `bo-avatar-group`, damit sie sich überlappen. Füge eine `bo-avatar-group-count` für die Avatare hinzu, die keinen Platz haben. Gib dem Zähler dieselbe `size` wie den Avataren.

<ExampleFrame :code="groupExample">
  <bo-avatar-group aria-label="Members">
    <bo-avatar label="AL" size="lg" aria-label="Ada Lovelace" />
    <bo-avatar label="GH" size="lg" aria-label="Grace Hopper" />
    <bo-avatar label="KJ" size="lg" aria-label="Katherine Johnson" />
    <bo-avatar-group-count size="lg" aria-label="3 more members">+3</bo-avatar-group-count>
  </bo-avatar-group>
</ExampleFrame>

## Eigene Farben {#custom-colors}

Verwende `customColor` und `customTextColor`, um eine beliebige Farbe festzulegen. Sie akzeptieren Hex, RGB, RGBA, OKLCH und CSS-Variablen.

<ExampleFrame :code="customColorsExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="CB" custom-color="#880808" custom-text-color="#FFFFFF" />
    <bo-avatar label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
    <bo-avatar label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
    <bo-avatar label="OL" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />
  </div>
</ExampleFrame>

## Cursor {#cursor}

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4 items-center">
    <bo-avatar label="cursor-auto" cursor="cursor-auto" />
    <bo-avatar label="cursor-pointer" cursor="cursor-pointer" />
    <bo-avatar label="cursor-not-allowed" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Ohne `src` und `label` oder wenn das Bild nicht geladen werden kann und kein `label` vorhanden ist, zeigt der Avatar ein Nutzersymbol an.
- Der Avatar hat `role="img"`. Setze `aria-label` auf den Namen der Person.
- Ein Indikator hat keinen Text. Nenne den Status in der Beschriftung, zum Beispiel `aria-label="Ada Lovelace, online"`.
- Benenne eine Gruppe mit `aria-label`, und gib in der Beschriftung eines Zählers an, was er zählt.

## API-Referenz {#api-reference}

### Props {#props}

| Prop                | Typ                            | Standardwert        | Beschreibung                                                  |
| ------------------- | ------------------------------ | ------------------- | ------------------------------------------------------------- |
| `id`                | `string`                       | Automatisch erzeugt | Die ID des Elements.                                          |
| `dataTestId`        | `string`                       | Automatisch erzeugt | Die Test-ID des Elements.                                     |
| `label`             | `string`                       | -                   | Die Initialen des Avatars.                                    |
| `src`               | `string`                       | -                   | Die Bild-URL des Avatars.                                     |
| `alt`               | `string`                       | -                   | Der Alternativtext des Avatarbilds.                           |
| `kind`              | `BoAvatarKind`                 | `'circle'`          | Die Form des Avatars.                                         |
| `size`              | `BoAvatarSize`                 | `'default'`         | Die Größe des Avatars.                                        |
| `cursor`            | `BoCursor`                     | `cursor-auto`       | Der Cursorstil des Avatars.                                   |
| `variant`           | `BoAvatarVariant`              | `'secondary'`       | Die Farbvariante des Avatars.                                 |
| `customColor`       | `string`                       | -                   | Eigene Hintergrundfarbe des Avatars.                          |
| `customTextColor`   | `string`                       | -                   | Eigene Textfarbe des Avatars.                                 |
| `indicatorKind`     | `BoAvatarIndicatorKind`        | `'none'`            | Der Typ des Statusindikators.                                 |
| `indicatorPosition` | `BoAvatarIndicatorPosition`    | `'top-right'`       | Die Position des Indikators.                                  |
| `role`              | `HTMLAttributes['role']`       | -                   | Die Rolle des Elements.                                       |
| `ariaLabel`         | `HTMLAttributes['aria-label']` | -                   | Definiert einen String, der das aktuelle Element beschriftet. |

### Props von `BoAvatarGroup` {#boavatargroup-props}

| Prop         | Typ                            | Standardwert        | Beschreibung                     |
| ------------ | ------------------------------ | ------------------- | -------------------------------- |
| `id`         | `string`                       | Automatisch erzeugt | Die ID des Elements.             |
| `dataTestId` | `string`                       | Automatisch erzeugt | Die `data-testid` des Elements.  |
| `role`       | `HTMLAttributes['role']`       | `group`             | Die ARIA-Rolle der Gruppe.       |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                   | Der zugängliche Name der Gruppe. |

### Props von `BoAvatarGroupCount` {#boavatargroupcount-props}

| Prop         | Typ                            | Standardwert        | Beschreibung                      |
| ------------ | ------------------------------ | ------------------- | --------------------------------- |
| `id`         | `string`                       | Automatisch erzeugt | Die ID des Elements.              |
| `dataTestId` | `string`                       | Automatisch erzeugt | Die `data-testid` des Elements.   |
| `size`       | `BoAvatarSize`                 | `'default'`         | Die Größe des Zählers.            |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                   | Der zugängliche Name des Zählers. |
