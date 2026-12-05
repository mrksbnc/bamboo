---
title: Kbd
description: Billentyűt vagy billentyűparancsot jelenít meg.
category: display
tags:
  - kbd
  - keyboard
  - shortcut
outline: deep
---

<script setup lang="ts">
import { BoButton, BoKbd, BoKbdGroup } from '@mrksbnc/bamboo-vue';

const basicExample = `<p>Press <bo-kbd>Esc</bo-kbd> to close the dialog.</p>`;

const groupExample = `<bo-kbd-group>
  <bo-kbd>Ctrl</bo-kbd>
  <bo-kbd>K</bo-kbd>
</bo-kbd-group>`;

const buttonExample = `<bo-button kind="outline">
  Accept <bo-kbd>⏎</bo-kbd>
</bo-button>`;
</script>

# Kbd

A `bo-kbd` komponenssel megjelenítheti a lenyomandó billentyűt. A komponens csak megjeleníti a billentyűt: a billentyűparancsot az alkalmazásnak kell kezelnie.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <p class="text-sm">Press <bo-kbd>Esc</bo-kbd> to close the dialog.</p>
</ExampleFrame>

## Billentyűparancs {#shortcut}

Egy billentyűparancs billentyűit foglalja egy `bo-kbd-group` elembe.

<ExampleFrame :code="groupExample">
  <bo-kbd-group>
    <bo-kbd>Ctrl</bo-kbd>
    <bo-kbd>K</bo-kbd>
  </bo-kbd-group>
</ExampleFrame>

## Gombban {#in-a-button}

<ExampleFrame :code="buttonExample">
  <bo-button kind="outline">Accept <bo-kbd>⏎</bo-kbd></bo-button>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Mindkét komponens `kbd` elemet renderel, így a csoport egy olyan `kbd` elem, amely minden billentyűhöz egy-egy `kbd` elemet tartalmaz.
- Az olyan szimbólumokat, mint a `⌘`, nem minden képernyőolvasó olvassa fel ugyanúgy. Ha a billentyűparancsot máshol nem magyarázza el, adja hozzá a billentyű nevét rejtett szövegként a [`bo-visually-hidden`](./visually-hidden) komponenssel.

## API-referencia {#api-reference}

### Propok {#props}

A `bo-kbd` és a `bo-kbd-group` propjai megegyeznek.

| Prop         | Típus    | Alapértelmezett        | Leírás                      |
| ------------ | -------- | ---------------------- | --------------------------- |
| `id`         | `string` | Automatikusan generált | Az elem azonosítója.        |
| `dataTestId` | `string` | Automatikusan generált | Teszt azonosító attribútum. |

### Slotok {#slots}

| Komponens      | Slot      | Leírás                                      |
| -------------- | --------- | ------------------------------------------- |
| `bo-kbd`       | `default` | Egy billentyű neve, szimbóluma vagy ikonja. |
| `bo-kbd-group` | `default` | Egy billentyűparancs `bo-kbd` elemei.       |
