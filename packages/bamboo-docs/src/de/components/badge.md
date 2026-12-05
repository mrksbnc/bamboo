---
title: Badge
description: Eine kleine Kennzeichnung, die Status, Kategorie oder Metadaten an einem Element anzeigt.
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
  <bo-badge label="CB" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />
</div>`;

const cursorExample = `<div class="flex gap-4">
  <bo-badge label="cursor-auto" cursor="cursor-auto" />
  <bo-badge label="cursor-pointer" cursor="cursor-pointer" />
  <bo-badge label="cursor-not-allowed" cursor="cursor-not-allowed" />
</div>`;
</script>

# Badge

Ein Badge ist eine kleine Kennzeichnung, die einen Status, eine Kategorie oder andere Metadaten anzeigt.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-badge label="Badge" />
</ExampleFrame>

Sie können den Inhalt auch in den Standard-Slot setzen:

<ExampleFrame :code="slotExample">
  <bo-badge>apple</bo-badge>
</ExampleFrame>

## Arten {#kinds}

Badges gibt es in vier Arten. Der Standardwert ist `default`.

- `default`: Ein gefüllter Hintergrund.
- `outline`: Ein transparenter Hintergrund mit Rahmen. Mit `variant="secondary"` ist das Outline-Badge neutral.
- `ghost`: Kein Hintergrund und kein Rahmen. Innerhalb eines Links erhält es beim Darüberfahren einen Hintergrund.
- `link`: Text in der Farbe der Variante. Innerhalb eines Links wird es beim Darüberfahren unterstrichen.

<ExampleFrame :code="kindsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Default" kind="default" />
    <bo-badge label="Outline" kind="outline" variant="secondary" />
    <bo-badge label="Ghost" kind="ghost" variant="secondary" />
    <bo-badge label="Link" kind="link" />
  </div>
</ExampleFrame>

## Varianten {#variants}

### Gefüllt {#filled}

Die Varianten `light` und `black` behalten in beiden Themes dieselben Farben.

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

### Outline {#outline}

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

## Größen {#sizes}

Die Größe `default` verwendet 12px große Schrift. Die Größe `lg` verwendet 14px große Schrift.

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Small" size="sm" />
    <bo-badge label="Default" size="default" />
    <bo-badge label="Large" size="lg" />
  </div>
</ExampleFrame>

## Formen {#shapes}

Die verfügbaren Formen sind `default`, `pill`, `flat` und `circle`.

:::warning
Um ein kreisförmiges Badge zu rendern, setzen Sie `shape="circle"`, setzen Sie ein `prefixIcon` oder `suffixIcon` und lassen Sie `label` weg. Wenn Sie beide Icons setzen, zeigt der Kreis das Präfix-Icon.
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

## Icons {#icons}

Verwenden Sie `prefixIcon` und `suffixIcon`, um Icons vor oder nach der Beschriftung anzuzeigen. Icons sind 12px groß, in `lg`-Badges 14px. Ein Badge ohne Beschriftung zeigt das Icon, das Sie gesetzt haben. Geben Sie ihm mit `ariaLabel` einen zugänglichen Namen.

<ExampleFrame :code="iconsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="Verified" prefix-icon="check" variant="success" />
    <bo-badge label="Remove" suffix-icon="x" variant="secondary" />
    <bo-badge suffix-icon="zap" variant="warning" aria-label="Fast" />
  </div>
</ExampleFrame>

## Eigene Farben {#custom-colors}

Verwenden Sie `customColor` und `customTextColor`, um eine beliebige Farbe festzulegen. Sie akzeptieren Hex, RGB, RGBA, OKLCH und CSS-Variablen.

<ExampleFrame :code="customColorsExample">
  <div class="flex items-center gap-4">
    <bo-badge label="CB" custom-color="#880808" />
    <bo-badge label="CB" custom-color="rgb(34, 197, 94)" custom-text-color="#FFFFFF" />
    <bo-badge label="CB" custom-color="oklch(84.5% 0.143 164.978)" custom-text-color="#000000" />
    <bo-badge label="CB" kind="outline" custom-color="oklch(84.5% 0.143 164.978)" />
  </div>
</ExampleFrame>

## Cursor {#cursor}

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4">
    <bo-badge label="cursor-auto" cursor="cursor-auto" />
    <bo-badge label="cursor-pointer" cursor="cursor-pointer" />
    <bo-badge label="cursor-not-allowed" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## API-Referenz {#api-reference}

### Props {#props}

| Prop              | Typ                            | Standardwert        | Beschreibung                                                                                                        |
| ----------------- | ------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `id`              | `string`                       | Automatisch erzeugt | Die ID des Elements.                                                                                                |
| `dataTestId`      | `string`                       | Automatisch erzeugt | Die Test-ID des Elements.                                                                                           |
| `label`           | `string`                       | -                   | Der Text des Badges.                                                                                                |
| `kind`            | `BoBadgeKind`                  | `default`           | Die Art des Badges: `default` (gefüllt), `outline`, `ghost` oder `link`.                                            |
| `size`            | `BoBadgeSize`                  | `default`           | Die Größe des Badges: `sm`, `default` oder `lg`.                                                                    |
| `shape`           | `BoBadgeShape`                 | `default`           | Die Form des Badges: `default`, `pill`, `flat` oder `circle`.                                                       |
| `variant`         | `BoBadgeVariant`               | `primary`           | Die Farbvariante des Badges.                                                                                        |
| `cursor`          | `BoCursor`                     | `cursor-auto`       | Der Cursor des Badges.                                                                                              |
| `customColor`     | `string`                       | -                   | Die eigene Hintergrundfarbe, die Rahmenfarbe eines Outline-Badges oder die Textfarbe eines Ghost- oder Link-Badges. |
| `customTextColor` | `string`                       | -                   | Die eigene Textfarbe.                                                                                               |
| `prefixIcon`      | `Icon`                         | -                   | Das Icon vor der Beschriftung.                                                                                      |
| `suffixIcon`      | `Icon`                         | -                   | Das Icon nach der Beschriftung.                                                                                     |
| `role`            | `HTMLAttributes['role']`       | `status`            | Die ARIA-Rolle des Elements.                                                                                        |
| `ariaLabel`       | `HTMLAttributes['aria-label']` | -                   | Der zugängliche Name. Setzen Sie ihn bei Badges, die nur ein Icon zeigen.                                           |

### Slots {#slots}

| Name      | Beschreibung                                                                               |
| --------- | ------------------------------------------------------------------------------------------ |
| `default` | Der Inhalt des Badges. Er ersetzt `label`; `prefixIcon` und `suffixIcon` gelten weiterhin. |
