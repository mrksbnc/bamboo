---
title: Popover
description: Tetszőleges tartalom elhelyezése egy kiváltó elem mellett.
category: overlay
tags:
  - popover
  - overlay
  - positioning
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const scrollOpen = ref(false);
const parentOpen = ref(false);
const childOpen = ref(false);

const basicExample = `<bo-popover v-model:open="open">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Show details</bo-popover-trigger>
  </template>
  <bo-popover-content>
    <p class="max-w-xs">Content is positioned against the trigger.</p>
  </bo-popover-content>
</bo-popover>`;

const placementExample = `<bo-popover placement="top-start" :offset="12">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Top start</bo-popover-trigger>
  </template>
  <bo-popover-content>Additional actions</bo-popover-content>
</bo-popover>`;

const scrollExample = `<div class="h-48 overflow-y-auto">
  <div class="h-96 pt-32">
    <bo-popover v-model:open="scrollOpen">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Scroll around this trigger</bo-popover-trigger>
      </template>
      <bo-popover-content>
        <p>The content follows the trigger while its scroll container moves.</p>
      </bo-popover-content>
    </bo-popover>
  </div>
</div>`;

const nestedExample = `<bo-popover v-model:open="parentOpen">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open parent</bo-popover-trigger>
  </template>
  <bo-popover-content>
    <p>Parent content</p>
    <bo-popover v-model:open="childOpen" placement="right-start">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open nested content</bo-popover-trigger>
      </template>
      <bo-popover-content>Nested content</bo-popover-content>
    </bo-popover>
  </bo-popover-content>
</bo-popover>`;
</script>

# Popover

A `bo-popover` komponenst olyan rövid, interaktív tartalomhoz használja, amelynek a kiváltó elemhez kapcsolódva kell maradnia. A párbeszédablakkal ellentétben a kiváltó elem mellett jelenik meg, és nem zárolja az oldal görgetését. A legördülő menüvel ellentétben a tartalma tetszőleges elrendezést és vezérlőket tartalmazhat.

## Alapvető használat {#basic-usage}

A gyökérkomponens `trigger` slotjában a `bo-popover-trigger`, az alapértelmezett slotban pedig a `bo-popover-content` komponenst használja. A nyitott állapotot és a pozicionálási kontextust a gyökérkomponens kezeli. A `bo-popover-trigger` saját stílus nélküli gombot renderel, ezért adjon neki olyan osztályokat vagy tartalmat, amelyből látszik, hogy kattintható.

<ExampleFrame :code="basicExample">
  <bo-popover v-model:open="open">
    <template #trigger>
      <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Show details</bo-popover-trigger>
    </template>
    <bo-popover-content>
      <p class="max-w-xs">Content is positioned against the trigger.</p>
    </bo-popover-content>
  </bo-popover>
</ExampleFrame>

## Kiváltó elem és tartalom {#trigger-and-content}

A `bo-popover-trigger` egy gombot renderel, és váltja a gyökérkomponens állapotát. A `bo-popover-content` a felületét a `body` elembe teleportálja, hozzáadja a beállított szerepkört, és egy dekoratív nyilat is tartalmaz. Szükség szerint helyezzen űrlapokat, hivatkozásokat vagy más interaktív tartalmat a tartalom slotjába.

## Elhelyezés és eltolás {#placement-and-offset}

A gyökérkomponens tizenkét elhelyezést támogat: `top`, `top-start`, `top-end`, `bottom`, `bottom-start`, `bottom-end`, `left`, `left-start`, `left-end`, `right`, `right-start` és `right-end`. Az `offset` a kiváltó elemtől mért távolság pixelben. A tartalom egy adott felületre felülírhatja a `placement` vagy az `offset` értékét.

A felső és az alsó oldalon a `start` és az `end` követi a szövegirányt: jobbról balra írt szövegben a `bottom-start` a kiváltó elem jobb széléhez igazítja a tartalmat. A `left` és a `right` oldal mindkét irányban megtartja a fizikai oldalát.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-popover placement="top-start" :offset="12">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Top start</bo-popover-trigger>
      </template>
      <bo-popover-content>Additional actions</bo-popover-content>
    </bo-popover>
    <bo-popover placement="right-end">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Right end</bo-popover-trigger>
      </template>
      <bo-popover-content>Aligned to the trigger end.</bo-popover-content>
    </bo-popover>
  </div>
</ExampleFrame>

## Görgetéshez rögzítés {#scroll-anchoring}

A felugró panel tartalma a kiváltó elemhez viszonyítva helyezkedik el, és a pozíciója megnyitás után, átméretezéskor, valamint az ablak vagy egy szülőelem görgetése közben újraszámolódik. Így a teleportált tartalom a mozgó kiváltó elemhez rögzítve marad.

<ExampleFrame :code="scrollExample">
  <div class="h-48 max-w-md overflow-y-auto rounded-md border border-bo-border p-4">
    <div class="h-96 pt-32">
      <bo-popover v-model:open="scrollOpen">
        <template #trigger>
          <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Scroll around this trigger</bo-popover-trigger>
        </template>
        <bo-popover-content>
          <p>The content follows the trigger while its scroll container moves.</p>
        </bo-popover-content>
      </bo-popover>
    </div>
  </div>
</ExampleFrame>

## Beágyazott tartalom {#nested-content}

Egy felugró panel egy másik felugró panelt is tartalmazhat. Ha az alapértelmezett pozíció átfedné a szülőfelületet, adjon meg explicit elhelyezést a beágyazott tartalomnak, a beágyazott műveleteket pedig tartsa röviden.

<ExampleFrame :code="nestedExample">
  <bo-popover v-model:open="parentOpen">
    <template #trigger>
      <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open parent</bo-popover-trigger>
    </template>
    <bo-popover-content>
      <p>Parent content</p>
      <bo-popover v-model:open="childOpen" placement="right-start">
        <template #trigger>
          <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open nested content</bo-popover-trigger>
        </template>
        <bo-popover-content>Nested content</bo-popover-content>
      </bo-popover>
    </bo-popover-content>
  </bo-popover>
</ExampleFrame>

## Bezárási viselkedés {#closing-behavior}

Alapértelmezés szerint a felugró panel bezárul, ha a felhasználó mutatóval a panelen kívül végez műveletet, vagy megnyomja az Esc billentyűt. Ha a környező interakció megköveteli, hogy a felület nyitva maradjon, állítsa a `closeOnOutside` vagy a `closeOnEscape` propot `false` értékre. A gyökérkomponens a `v-model:open` kötésen keresztül bocsátja ki az `update:open` eseményt.

## Használati útmutató {#usage-guidance}

- A felugró panel tartalma legyen elég rövid ahhoz, hogy az aktuális kontextus elhagyása nélkül átfutható legyen.
- Blokkoló munkafolyamathoz párbeszédablakot, parancslistához legördülő menüt használjon.
- Adjon egyértelmű címkét a kiváltó elemnek, és gondoskodjon arról, hogy az interaktív tartalom billentyűzettel is elérhető maradjon.
- Általános tartalomhoz a `role="dialog"` értéket használja, és csak akkor válasszon specifikusabb szerepkört, ha a tartalom szemantikája ezt megköveteli.

## Akadálymentesség {#accessibility}

- Az <kbd>Esc</kbd> billentyű és a panelen kívüli mutatóművelet bezárja a felugró panelt.
- Amikor a felugró panel megnyílik, a fókusz a tartalom első fókuszálható elemére vagy magára a tartalomra kerül. Ha a panel úgy zárul be, hogy a fókusz benne van, a fókusz visszakerül a kiváltó elemre.
- A tartalom nevét a kiváltó elem adja. Ha más nevet szeretne használni, állítsa be az `aria-label` vagy az `aria-labelledby` attribútumot a `bo-popover-content` komponensen.

## API-referencia {#api-reference}

### `BoPopover` propok {#bopopover-props}

| Prop             | Típus                    | Alapértelmezett        | Leírás                                               |
| ---------------- | ------------------------ | ---------------------- | ---------------------------------------------------- |
| `id`             | `string`                 | Automatikusan generált | A felugró panel gyökérelemének azonosítója.          |
| `dataTestId`     | `string`                 | Automatikusan generált | A teszt azonosító attribútum.                        |
| `open`           | `boolean`                | `false`                | A `v-model:open` által használt láthatósági állapot. |
| `placement`      | `BoPopoverPlacement`     | `bottom`               | A kiváltó elemhez viszonyított pozíció.              |
| `offset`         | `number`                 | `8`                    | A kiváltó elemtől mért távolság pixelben.            |
| `closeOnOutside` | `boolean`                | `true`                 | Bezárul egy panelen kívüli mutatóművelet után.       |
| `closeOnEscape`  | `boolean`                | `true`                 | Bezárul az Esc billentyű lenyomásakor.               |
| `role`           | `HTMLAttributes['role']` | `dialog`               | A tartalomfelületre alkalmazott szerepkör.           |

### `BoPopover` események és slotok {#bopopover-events-and-slots}

| Név           | Típus     | Leírás                                             |
| ------------- | --------- | -------------------------------------------------- |
| `update:open` | `boolean` | A komponens a láthatóság változásakor bocsátja ki. |
| `trigger`     | slot      | Általában egy `BoPopoverTrigger` komponens.        |
| `default`     | slot      | Általában egy `BoPopoverContent` komponens.        |

### `BoPopoverTrigger` {#bopopovertrigger}

| Név       | Típus | Leírás                                               |
| --------- | ----- | ---------------------------------------------------- |
| `default` | slot  | A gomb tartalma. Minden natív attribútumot továbbít. |

### `BoPopoverContent` propok és slotok {#bopopovercontent-props-and-slots}

| Prop         | Típus                    | Alapértelmezett        | Leírás                                                           |
| ------------ | ------------------------ | ---------------------- | ---------------------------------------------------------------- |
| `id`         | `string`                 | Automatikusan generált | A tartalom azonosítója és a kiváltó elem `aria-controls` értéke. |
| `dataTestId` | `string`                 | Automatikusan generált | A teszt azonosító attribútum.                                    |
| `placement`  | `BoPopoverPlacement`     | örökölt                | Az elhelyezés felülírása a tartalom szintjén.                    |
| `offset`     | `number`                 | örökölt                | Az eltolás felülírása a tartalom szintjén.                       |
| `role`       | `HTMLAttributes['role']` | `dialog`               | A tartalomfelületre alkalmazott szerepkör.                       |
| `default`    | slot                     | -                      | A felugró panel tartalma.                                        |
