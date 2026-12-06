---
title: Tooltip
description: Rövid kiegészítő információt ad egy interaktív elemhez.
category: overlay
tags: [tooltip, overlay, help]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoSwitch, BoTooltip } from '@mrksbnc/bamboo-vue';

const tipVisible = ref(false);

const basicExample = `<bo-tooltip content="More information">
  <bo-button>Hover or focus</bo-button>
</bo-tooltip>`;
const placementExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="Shown above" placement="top">
    <bo-button kind="outline">Top</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown on the right" placement="right">
    <bo-button kind="outline">Right</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown below" placement="bottom">
    <bo-button kind="outline">Bottom</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown on the left" placement="left">
    <bo-button kind="outline">Left</bo-button>
  </bo-tooltip>
</div>`;
const arrowExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="No arrow" :arrow="false">
    <bo-button kind="outline">Without arrow</bo-button>
  </bo-tooltip>
  <bo-tooltip content="16px from the trigger" :offset="16">
    <bo-button kind="outline">Larger offset</bo-button>
  </bo-tooltip>
</div>`;
const contentExample = `<bo-tooltip>
  <bo-button kind="outline">Save</bo-button>
  <template #content>
    <span class="flex items-center gap-2">
      Save changes
      <span class="opacity-70">Ctrl+S</span>
    </span>
  </template>
</bo-tooltip>`;
const triggerExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="Opens on click" trigger="click">
    <bo-button kind="outline">Click</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Opens on focus" trigger="focus">
    <bo-button kind="outline">Focus</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Opens without a delay" :show-delay="0" :hide-delay="0">
    <bo-button kind="outline">Instant</bo-button>
  </bo-tooltip>
</div>`;
const manualExample = `<div class="flex items-center gap-6">
  <bo-tooltip content="Controlled by the switch" trigger="manual" :visible="tipVisible">
    <bo-button kind="outline">Manual</bo-button>
  </bo-tooltip>
  <bo-switch v-model="tipVisible" label="Show the tooltip" />
</div>`;
</script>

# Tooltip

A `bo-tooltip` komponenssel rövid, nem interaktív kiegészítő információt csatolhatsz egy vezérlőhöz.

## Alapvető használat {#basic-usage}

Csomagold a kiváltó elemet a `bo-tooltip` komponensbe, és állítsd be a `content` propot. A tooltip 100 ms-mal azután nyílik meg, hogy a mutató a kiváltó elem fölé ér, vagy a kiváltó elem fókuszt kap.

<ExampleFrame :code="basicExample">
  <bo-tooltip content="More information">
    <bo-button>Hover or focus</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Elhelyezés {#placement}

Válassz az oldal és az igazítás szerinti elhelyezések közül. Az alapértelmezett elhelyezés a `top`. A felső és az alsó oldalon a `start` és az `end` a szövegirányt követi, ezért jobbról balra írt szövegben tükröződik.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Shown above" placement="top">
      <bo-button kind="outline">Top</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown on the right" placement="right">
      <bo-button kind="outline">Right</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown below" placement="bottom">
      <bo-button kind="outline">Bottom</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown on the left" placement="left">
      <bo-button kind="outline">Left</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Nyíl és távolság {#arrow-and-offset}

A nyíl a kiváltó elemre mutat. Az elrejtéséhez állítsd be az `:arrow="false"` értéket. Az `offset` a kiváltó elem és a tooltip közötti távolságot adja meg pixelben, alapértéke 10.

<ExampleFrame :code="arrowExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="No arrow" :arrow="false">
      <bo-button kind="outline">Without arrow</bo-button>
    </bo-tooltip>
    <bo-tooltip content="16px from the trigger" :offset="16">
      <bo-button kind="outline">Larger offset</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Formázott tartalom {#rich-content}

Formázott szöveghez, például egy művelethez és a billentyűparancsához, használd a `content` slotot. A tartalom legyen rövid és ne legyen interaktív, mert a tooltip bezárul, amikor a fókusz elhagyja a kiváltó elemet.

<ExampleFrame :code="contentExample">
  <bo-tooltip>
    <bo-button kind="outline">Save</bo-button>
    <template #content>
      <span class="flex items-center gap-2">
        Save changes
        <span class="opacity-70">Ctrl+S</span>
      </span>
    </template>
  </bo-tooltip>
</ExampleFrame>

## Kiváltó események és késleltetések {#triggers-and-delays}

Az alapértelmezett kiváltó esemény a `hover`, amely fókuszra is megnyitja a tooltipet. A `focus` csak fókuszra nyitja meg, a `click` pedig minden kattintásra nyitja vagy zárja. A `show-delay` és a `hide-delay` értéke ezredmásodpercben értendő, mindkettő alapértéke 100.

<ExampleFrame :code="triggerExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Opens on click" trigger="click">
      <bo-button kind="outline">Click</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Opens on focus" trigger="focus">
      <bo-button kind="outline">Focus</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Opens without a delay" :show-delay="0" :hide-delay="0">
      <bo-button kind="outline">Instant</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Kézi vezérlés {#manual-trigger}

Állítsd be a `trigger="manual"` értéket, és kösd a `visible` propot a saját állapotodhoz, hogy te nyisd és zárd a tooltipet, például ha bevezetés közben egy vezérlőre szeretnéd felhívni a figyelmet. A kézi tooltipet a mutató, a fókusz, a kattintás és az <kbd>Escape</kbd> nem változtatja meg.

<ExampleFrame :code="manualExample">
  <div class="flex items-center gap-6">
    <bo-tooltip content="Controlled by the switch" trigger="manual" :visible="tipVisible">
      <bo-button kind="outline">Manual</bo-button>
    </bo-tooltip>
    <bo-switch v-model="tipVisible" label="Show the tooltip" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Az alapértelmezett kiváltó eseménnyel az elemleírás rámutatáskor és billentyűzetes fókuszáláskor nyílik meg. Ne helyezz el benne nélkülözhetetlen információt.
- Az elemleírás nyitva marad, amíg a mutató felette van, és az <kbd>Escape</kbd> billentyű bezárja.
- Amíg nyitva van, az elemleírás hozzáadja az azonosítóját a kiváltó elem `aria-describedby` attribútumához. A saját magad által beállított azonosítók megmaradnak.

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
| `offset`                  | `number`                            | `10`                   | Távolság a kiváltó elemtől.                                     |
| `arrow`                   | `boolean`                           | `true`                 | Megjeleníti a kiváltó elemre mutató nyilat.                     |
| `role`                    | `HTMLAttributes['role']`            | `tooltip`              | Az elemleírás szemantikája.                                     |
| `show` / `hide`           | esemény                             | -                      | A komponens akkor bocsátja ki, amikor a láthatóság megváltozik. |
| `default`                 | slot                                | -                      | A kiváltó elem interaktív tartalma.                             |
| `content`                 | slot                                | -                      | Formázott tartalom a szöveges prop mellett.                     |
