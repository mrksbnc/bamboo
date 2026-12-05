---
title: Tooltip
description: Rövid kiegészítő információt ad egy interaktív elemhez.
category: overlay
tags: [tooltip, overlay, help]
---

<script setup lang="ts">
import { BoButton, BoTooltip } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-tooltip content="More information">
  <bo-button>Hover or focus</bo-button>
</bo-tooltip>`;
const placementExample = `<bo-tooltip content="Shown above" placement="top" :arrow="false">
  <bo-button>Top tooltip</bo-button>
</bo-tooltip>`;
const triggerExample = `<bo-tooltip content="Click for details" trigger="click">
  <bo-button>Click</bo-button>
</bo-tooltip>`;
</script>

# Tooltip

A `bo-tooltip` komponenssel rövid, nem interaktív kiegészítő információt csatolhat egy vezérlőhöz.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-tooltip content="More information">
    <bo-button>Hover or focus</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Elhelyezés {#placement}

Válasszon az oldal és az igazítás szerinti elhelyezések közül. Az alapértelmezett elhelyezés a `top`. A felső és az alsó oldalon a `start` és az `end` a szövegirányt követi, ezért jobbról balra írt szövegben tükröződik.

<ExampleFrame :code="placementExample">
  <bo-tooltip content="Shown above" placement="top" :arrow="false">
    <bo-button>Top tooltip</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Kiváltó események és késleltetések {#triggers-and-delays}

Az alapértelmezett kiváltó esemény a `hover`. Használja a `focus`, a `click` vagy a `manual` értéket a `visible` proppal együtt. A `show-delay` és a `hide-delay` értéke ezredmásodpercben értendő.

<ExampleFrame :code="triggerExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Click for details" trigger="click">
      <bo-button>Click</bo-button>
    </bo-tooltip>
    <bo-tooltip content="No delay" :show-delay="0" :hide-delay="0">
      <bo-button variant="secondary">Instant</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Az alapértelmezett kiváltó eseménnyel az elemleírás rámutatáskor és billentyűzetes fókuszáláskor nyílik meg. Ne helyezzen el benne nélkülözhetetlen információt.
- Az elemleírás nyitva marad, amíg a mutató felette van, és az <kbd>Escape</kbd> billentyű bezárja.
- Amíg nyitva van, az elemleírás hozzáadja az azonosítóját a kiváltó elem `aria-describedby` attribútumához. A saját maga által beállított azonosítók megmaradnak.

## API-referencia {#api-reference}

| Prop / esemény / slot     | Típus                               | Alapértelmezett        | Leírás                                                          |
| ------------------------- | ----------------------------------- | ---------------------- | --------------------------------------------------------------- |
| `id` / `dataTestId`       | `string`                            | Automatikusan generált | Az elemleírás attribútumai.                                     |
| `content`                 | `string`                            | -                      | Az elemleírás egyszerű szöveges tartalma.                       |
| `placement`               | `BoTooltipPlacement`                | `top`                  | Helyzet a kiváltó elem mellett.                                 |
| `trigger`                 | `hover \| focus \| click \| manual` | `hover`                | A láthatóságot kiváltó esemény.                                 |
| `visible`                 | `boolean`                           | `false`                | Láthatóság kézi kiváltás esetén.                                |
| `disabled`                | `boolean`                           | `false`                | Megakadályozza az elemleírás megjelenítését.                    |
| `showDelay` / `hideDelay` | `number`                            | `100`                  | Megjelenítési és elrejtési késleltetés ezredmásodpercben.       |
| `offset`                  | `number`                            | `8`                    | Távolság a kiváltó elemtől.                                     |
| `arrow`                   | `boolean`                           | `true`                 | Megjeleníti a kiváltó elemre mutató nyilat.                     |
| `role`                    | `HTMLAttributes['role']`            | `tooltip`              | Az elemleírás szemantikája.                                     |
| `show` / `hide`           | esemény                             | -                      | A komponens akkor bocsátja ki, amikor a láthatóság megváltozik. |
| `default`                 | slot                                | -                      | A kiváltó elem interaktív tartalma.                             |
| `content`                 | slot                                | -                      | Formázott tartalom a szöveges prop mellett.                     |
