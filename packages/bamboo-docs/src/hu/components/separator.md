---
title: Separator
description: Vizuális vagy szemantikai elválasztó tartalomcsoportok között.
category: layout
tags:
  - separator
  - layout
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoSeparator } from '@mrksbnc/bamboo-vue';

const basicExample = `<div class="grid w-full max-w-sm gap-4">
  <div class="grid gap-1">
    <span class="text-sm font-medium">Profile</span>
    <span class="text-sm text-bo-muted-foreground">Your name, photo, and bio.</span>
  </div>
  <bo-separator />
  <div class="grid gap-1">
    <span class="text-sm font-medium">Notifications</span>
    <span class="text-sm text-bo-muted-foreground">Email and push preferences.</span>
  </div>
</div>`;
const verticalExample = `<div class="flex h-5 items-center gap-4 text-sm">
  <span>Blog</span>
  <bo-separator orientation="vertical" />
  <span>Docs</span>
  <bo-separator orientation="vertical" />
  <span>Source</span>
</div>`;
const labeledExample = `<div class="grid w-full max-w-sm gap-6">
  <bo-separator label="or continue with" />
  <div class="flex h-16 items-center justify-center gap-4 text-sm">
    <span>Sign in</span>
    <bo-separator orientation="vertical" label="or" />
    <span>Create an account</span>
  </div>
</div>`;
</script>

# Separator

A `bo-separator` határt jelöl a tartalmak között. Alapértelmezés szerint dekoratív, ezért rejtve marad a kisegítő technológiák elől, hacsak nem állítod be a `:decorative="false"` értéket.

## Vízszintes elválasztó {#horizontal-separator}

Alapértelmezés szerint az elválasztó egy 1 px vastag vízszintes vonal, amely kitölti a tárolója szélességét. Egymáshoz tartozó tartalmak csoportjai közé tedd, például egy beállítási oldal szakaszai közé.

<ExampleFrame :code="basicExample">
  <div class="grid w-full max-w-sm gap-4">
    <div class="grid gap-1">
      <span class="text-sm font-medium">Profile</span>
      <span class="text-sm text-bo-muted-foreground">Your name, photo, and bio.</span>
    </div>
    <bo-separator />
    <div class="grid gap-1">
      <span class="text-sm font-medium">Notifications</span>
      <span class="text-sm text-bo-muted-foreground">Email and push preferences.</span>
    </div>
  </div>
</ExampleFrame>

## Függőleges elválasztó {#vertical-separator}

Egy sor elemeinek elválasztásához állítsd be az `orientation="vertical"` értéket. A függőleges elválasztó a tárolója teljes magasságát kitölti, ezért adj magasságot a sornak, például `h-5`.

<ExampleFrame :code="verticalExample">
  <div class="flex h-5 items-center gap-4 text-sm">
    <span>Blog</span>
    <bo-separator orientation="vertical" />
    <span>Docs</span>
    <bo-separator orientation="vertical" />
    <span>Source</span>
  </div>
</ExampleFrame>

## Címke {#label}

A `label` látható szöveget helyez el az elválasztó közepén, mindkét oldalán egy-egy vonallal. Mindkét tájolásban működik. A címkével ellátott függőleges elválasztónak olyan magas tárolóra van szüksége, amelyben a szöveg és mindkét vonal elfér.

<ExampleFrame :code="labeledExample">
  <div class="grid w-full max-w-sm gap-6">
    <bo-separator label="or continue with" />
    <div class="flex h-16 items-center justify-center gap-4 text-sm">
      <span>Sign in</span>
      <bo-separator orientation="vertical" label="or" />
      <span>Create an account</span>
    </div>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A dekoratív elválasztó `role="none"` attribútummal rendelkezik. Ha a határnak jelentése van, állítsd be a `:decorative="false"` értéket, amely a `role="separator"` és az `aria-orientation` attribútumot állítja be.
- A nem dekoratív elválasztó akadálymentes neve is a `label`. Felülírásához állítsd be az `aria-label` attribútumot.

## API-referencia {#api-reference}

| Prop          | Típus                        | Alapértelmezett        | Leírás                                               |
| ------------- | ---------------------------- | ---------------------- | ---------------------------------------------------- |
| `id`          | `string`                     | Automatikusan generált | Az elem azonosítója.                                 |
| `dataTestId`  | `string`                     | Automatikusan generált | Teszt azonosító.                                     |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal`           | Az elválasztó iránya.                                |
| `decorative`  | `boolean`                    | `true`                 | Elrejti az elválasztót a kisegítő technológiák elől. |
| `label`       | `string`                     | -                      | Látható, középre igazított címke.                    |
| `role`        | `HTMLAttributes['role']`     | -                      | Opcionális ARIA-szerepkör.                           |
| `ariaLabel`   | `string`                     | -                      | Akadálymentes címke.                                 |
