---
title: Hover Card
description: Előnézetet jelenít meg, amikor a felhasználó egy kiváltó elemre mutat, vagy ráviszi a fókuszt.
category: overlay
tags:
  - hover card
  - overlay
  - preview
outline: deep
---

<script setup lang="ts">
import { BoButton, BoHoverCard, BoHoverCardContent, BoHoverCardTrigger } from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const open = ref(false);

const basicExample = `<bo-hover-card>
  <bo-hover-card-trigger>
    <bo-button kind="link">@bamboo</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>
    <p class="font-semibold">Bamboo</p>
    <p class="text-sm">A typed component library for Vue.</p>
  </bo-hover-card-content>
</bo-hover-card>`;

const placementExample = `<bo-hover-card placement="top">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Top</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Shown above the trigger.</bo-hover-card-content>
</bo-hover-card>

<bo-hover-card placement="right" :offset="12">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Right</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Shown 12 px from the trigger.</bo-hover-card-content>
</bo-hover-card>`;

const delayExample = `<bo-hover-card :open-delay="100" :close-delay="100">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Open quickly</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Opens after 100 ms.</bo-hover-card-content>
</bo-hover-card>`;

const controlledExample = `<bo-hover-card v-model:open="open">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">{{ open ? 'Open' : 'Closed' }}</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>The label follows the open state.</bo-hover-card-content>
</bo-hover-card>`;
</script>

# Hover Card

A `bo-hover-card` komponenssel előnézetet jeleníthet meg arról, ami egy hivatkozás mögött található, például egy profilról vagy egy fájlról. A tartalom késleltetéssel nyílik meg, amikor a felhasználó a kiváltó elemre mutat, vagy ráviszi a fókuszt.

Ne helyezzen el az előnézeti kártyában olyan információt vagy műveletet, amely máshol nem érhető el. Az érintőképernyős eszközök felhasználói talán sosem látják. Kattintásra megnyíló tartalomhoz használja a [Popover](./popover) komponenst. Rövid szöveges címkéhez használja a [Tooltip](./tooltip) komponenst.

## Alapvető használat {#basic-usage}

Foglalja a kiváltó elemet és a tartalmat egy `bo-hover-card` elembe. A kiváltó elembe fókuszálható elemet helyezzen, például hivatkozást vagy gombot.

<ExampleFrame :code="basicExample">
  <bo-hover-card>
    <bo-hover-card-trigger>
      <bo-button kind="link">@bamboo</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>
      <p class="font-semibold">Bamboo</p>
      <p class="text-sm">A typed component library for Vue.</p>
    </bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Elhelyezés {#placement}

Az oldalt a `placement`, a távolságot képpontban az `offset` proppal állíthatja be. Az oldal görgetésekor vagy átméretezésekor a tartalom együtt mozog a kiváltó elemmel. Ha nincs elég hely, nem vált át a másik oldalra.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap gap-3">
    <bo-hover-card placement="top">
      <bo-hover-card-trigger>
        <bo-button kind="outline" variant="secondary">Top</bo-button>
      </bo-hover-card-trigger>
      <bo-hover-card-content>Shown above the trigger.</bo-hover-card-content>
    </bo-hover-card>
    <bo-hover-card placement="right" :offset="12">
      <bo-hover-card-trigger>
        <bo-button kind="outline" variant="secondary">Right</bo-button>
      </bo-hover-card-trigger>
      <bo-hover-card-content>Shown 12 px from the trigger.</bo-hover-card-content>
    </bo-hover-card>
  </div>
</ExampleFrame>

## Késleltetések {#delays}

Az `openDelay` és a `closeDelay` értéke ezredmásodpercben értendő. A bezárási késleltetés időt ad a felhasználóknak arra, hogy a mutatót a kiváltó elemről a tartalomra vigyék.

<ExampleFrame :code="delayExample">
  <bo-hover-card :open-delay="100" :close-delay="100">
    <bo-hover-card-trigger>
      <bo-button kind="outline" variant="secondary">Open quickly</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>Opens after 100 ms.</bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## A nyitott állapot vezérlése {#control-the-open-state}

A nyitott állapot olvasásához vagy módosításához kösse a `v-model:open` direktívát.

<ExampleFrame :code="controlledExample">
  <bo-hover-card v-model:open="open">
    <bo-hover-card-trigger>
      <bo-button kind="outline" variant="secondary">{{ open ? 'Open' : 'Closed' }}</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>The label follows the open state.</bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Ha a kiváltó elem fókuszba kerül, a tartalom megnyílik, ha pedig a fókusz elkerül róla, bezárul. Az <kbd>Escape</kbd> billentyű azonnal bezárja.
- A fókusz nem kerül át a tartalomba. Ne helyezzen el benne hivatkozásokat és gombokat.
- A tartalom alapértelmezés szerint `role="dialog"` attribútummal rendelkezik, és nincs akadálymentes neve. Ha egy másik szerepkör jobban leírja a tartalmat, állítson be más `role` értéket a `bo-hover-card-content` elemen.

## API-referencia {#api-reference}

### BoHoverCard propok {#bohovercard-props}

| Prop         | Típus                | Alapértelmezett | Leírás                                                    |
| ------------ | -------------------- | --------------- | --------------------------------------------------------- |
| `open`       | `boolean`            | `false`         | Láthatóság, a `v-model:open` használja.                   |
| `placement`  | `BoPopoverPlacement` | `bottom`        | A kiváltó elemhez viszonyított tizenkét pozíció egyike.   |
| `offset`     | `number`             | `4`             | Távolság a kiváltó elemtől képpontban.                    |
| `openDelay`  | `number`             | `700`           | A tartalom megnyílása előtti várakozás ezredmásodpercben. |
| `closeDelay` | `number`             | `300`           | A tartalom bezárulása előtti várakozás ezredmásodpercben. |

### BoHoverCardContent propok {#bohovercardcontent-props}

| Prop         | Típus                    | Alapértelmezett        | Leírás                                    |
| ------------ | ------------------------ | ---------------------- | ----------------------------------------- |
| `id`         | `string`                 | Automatikusan generált | A tartalom azonosítója.                   |
| `dataTestId` | `string`                 | Automatikusan generált | Teszt azonosító attribútum.               |
| `placement`  | `BoPopoverPlacement`     | Örökölt                | Felülírja a gyökérkomponens elhelyezését. |
| `offset`     | `number`                 | Örökölt                | Felülírja a gyökérkomponens távolságát.   |
| `role`       | `HTMLAttributes['role']` | `dialog`               | A tartalomfelület szerepköre.             |

### Események {#events}

| Esemény       | Átadott érték | Leírás                                                    |
| ------------- | ------------- | --------------------------------------------------------- |
| `update:open` | `boolean`     | A gyökérkomponens bocsátja ki megnyitáskor és bezáráskor. |

### Slotok {#slots}

| Komponens            | Slot      | Leírás                        |
| -------------------- | --------- | ----------------------------- |
| `BoHoverCard`        | `default` | A kiváltó elem és a tartalom. |
| `BoHoverCardTrigger` | `default` | Egy fókuszálható elem.        |
| `BoHoverCardContent` | `default` | Az előnézet tartalma.         |
