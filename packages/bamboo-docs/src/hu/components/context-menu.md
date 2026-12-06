---
title: Context Menu
description: Mutatóval és billentyűzettel használható menü a környezetfüggő műveletekhez.
category: navigation
tags:
  - context-menu
  - menu
  - keyboard
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoContextMenu,
  BoContextMenuCheckboxItem,
  BoContextMenuContent,
  BoContextMenuItem,
  BoContextMenuLabel,
  BoContextMenuRadioGroup,
  BoContextMenuRadioItem,
  BoContextMenuSeparator,
  BoContextMenuSub,
  BoContextMenuTrigger,
} from '@mrksbnc/bamboo-vue';

const action = ref('');
const checked = ref(false);
const color = ref('blue');

const basicExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click this surface</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-label>Actions</bo-context-menu-label>
    <bo-context-menu-item @select="action = 'Open'">Open</bo-context-menu-item>
    <bo-context-menu-item @select="action = 'Rename'">Rename</bo-context-menu-item>
    <bo-context-menu-separator />
    <bo-context-menu-item variant="destructive" @select="action = 'Delete'">
      Delete
    </bo-context-menu-item>
  </bo-context-menu-content>
</bo-context-menu>`;

const stateExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click for options</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-checkbox-item v-model:checked="checked">
      Show grid
    </bo-context-menu-checkbox-item>
    <bo-context-menu-radio-group v-model:value="color">
      <bo-context-menu-label>Color</bo-context-menu-label>
      <bo-context-menu-radio-item value="blue">Blue</bo-context-menu-radio-item>
      <bo-context-menu-radio-item value="green">Green</bo-context-menu-radio-item>
    </bo-context-menu-radio-group>
  </bo-context-menu-content>
</bo-context-menu>`;

const submenuExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click this page</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-item shortcut="⌘R">Reload</bo-context-menu-item>
    <bo-context-menu-sub label="More tools">
      <bo-context-menu-item shortcut="⌘S">Save page</bo-context-menu-item>
      <bo-context-menu-item>Developer tools</bo-context-menu-item>
    </bo-context-menu-sub>
  </bo-context-menu-content>
</bo-context-menu>`;


const starred = ref(true);
const itemStatesExample = `<bo-context-menu>
  <bo-context-menu-trigger>
    <div class="rounded border border-bo-border p-8">Right-click this file</div>
  </bo-context-menu-trigger>
  <bo-context-menu-content>
    <bo-context-menu-label inset>File</bo-context-menu-label>
    <bo-context-menu-checkbox-item v-model:checked="starred">Starred</bo-context-menu-checkbox-item>
    <bo-context-menu-item inset>Duplicate</bo-context-menu-item>
    <bo-context-menu-item inset disabled>Move to the shared drive</bo-context-menu-item>
    <bo-context-menu-separator />
    <bo-context-menu-item inset variant="destructive">Delete</bo-context-menu-item>
  </bo-context-menu-content>
</bo-context-menu>`;
</script>

# Context Menu

A `bo-context-menu` a mutató helyén nyit meg egy menüt, amikor a kiváltó elemére a felhasználó jobb gombbal kattint. A tartalom a `body` elembe teleportálódik, és menüszemantikát kap.

## Alapvető használat {#basic-usage}

A menüt megnyitó felületet tedd egy `bo-context-menu-trigger` elembe, a menü elemeit pedig egy `bo-context-menu-content` elembe. Egy elem `select` eseményt bocsát ki, amikor valaki kiválasztja, és a menü bezárul. Az adatokat törlő elemen állítsd be a `variant="destructive"` attribútumot, és egy `bo-context-menu-separator` elemmel válaszd el a többi elemtől.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-center">
    <bo-context-menu>
      <bo-context-menu-trigger><div class="rounded border border-bo-border p-8">Right-click this surface</div></bo-context-menu-trigger>
      <bo-context-menu-content>
        <bo-context-menu-label>Actions</bo-context-menu-label>
        <bo-context-menu-item @select="action = 'Open'">Open</bo-context-menu-item>
        <bo-context-menu-item @select="action = 'Rename'">Rename</bo-context-menu-item>
        <bo-context-menu-separator />
        <bo-context-menu-item variant="destructive" @select="action = 'Delete'">Delete</bo-context-menu-item>
      </bo-context-menu-content>
    </bo-context-menu>
    <p class="mt-2 text-sm text-bo-muted-foreground">{{ action ? `Selected: ${action}` : 'No action selected' }}</p>
  </div>
</ExampleFrame>

## Jelölőnégyzetek és választógombok {#checkboxes-and-radio-items}

Az elemek a kiválasztás után bezárják a menüt. A jelölőnégyzet-elemek a `v-model:checked` direktívát használják; a választógomb-elemeknek egy `bo-context-menu-radio-group` elemen belül kell lenniük, és ezen a csoporton a `v-model:value` direktívát használják.

<ExampleFrame :code="stateExample">
  <div class="grid justify-items-center">
    <bo-context-menu>
      <bo-context-menu-trigger><div class="rounded border border-bo-border p-8">Right-click for options</div></bo-context-menu-trigger>
      <bo-context-menu-content>
        <bo-context-menu-checkbox-item v-model:checked="checked">Show grid</bo-context-menu-checkbox-item>
        <bo-context-menu-radio-group v-model:value="color">
          <bo-context-menu-label>Color</bo-context-menu-label>
          <bo-context-menu-radio-item value="blue">Blue</bo-context-menu-radio-item>
          <bo-context-menu-radio-item value="green">Green</bo-context-menu-radio-item>
        </bo-context-menu-radio-group>
      </bo-context-menu-content>
    </bo-context-menu>
    <p class="mt-2 text-sm text-bo-muted-foreground">Grid: {{ checked ? 'shown' : 'hidden' }}. Color: {{ color }}</p>
  </div>
</ExampleFrame>

## Billentyűparancsok és almenük {#shortcuts-and-submenus}

Egy elem billentyűparancsának megjelenítéséhez állítsd be a `shortcut` propot. A menü csak a szöveget jeleníti meg: a billentyűket az alkalmazásnak kell figyelnie. Az egymáshoz kapcsolódó elemeket helyezd egy `bo-context-menu-sub` elembe. Legfeljebb egy szintnyi almenüt használj.

<ExampleFrame :code="submenuExample">
  <bo-context-menu>
    <bo-context-menu-trigger>
      <div class="rounded border border-bo-border p-8">Right-click this page</div>
    </bo-context-menu-trigger>
    <bo-context-menu-content>
      <bo-context-menu-item shortcut="⌘R">Reload</bo-context-menu-item>
      <bo-context-menu-sub label="More tools">
        <bo-context-menu-item shortcut="⌘S">Save page</bo-context-menu-item>
        <bo-context-menu-item>Developer tools</bo-context-menu-item>
      </bo-context-menu-sub>
    </bo-context-menu-content>
  </bo-context-menu>
</ExampleFrame>

## Letiltott és behúzott elemek {#disabled-and-inset-items}

A jelenleg nem elérhető elemen állítsd be a `disabled` propot. Az elem a menüben marad, így látszik, hogy a művelet létezik, de nem lehet rá fókuszálni, és nem lehet kiválasztani. Az `inset` beállításával az elemeket és a címkéket a jelölőnégyzetes és a választógombos elemek szövegéhez igazíthatod.

<ExampleFrame :code="itemStatesExample">
  <bo-context-menu>
    <bo-context-menu-trigger>
      <div class="rounded border border-bo-border p-8">Right-click this file</div>
    </bo-context-menu-trigger>
    <bo-context-menu-content>
      <bo-context-menu-label inset>File</bo-context-menu-label>
      <bo-context-menu-checkbox-item v-model:checked="starred">Starred</bo-context-menu-checkbox-item>
      <bo-context-menu-item inset>Duplicate</bo-context-menu-item>
      <bo-context-menu-item inset disabled>Move to the shared drive</bo-context-menu-item>
      <bo-context-menu-separator />
      <bo-context-menu-item inset variant="destructive">Delete</bo-context-menu-item>
    </bo-context-menu-content>
  </bo-context-menu>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A nyílbillentyűk, a <kbd>Home</kbd> és az <kbd>End</kbd> az összes engedélyezett elem között mozgatja a fókuszt, a jelölőnégyzet- és a választógomb-elemeket is beleértve. Az <kbd>Esc</kbd> bezárja a menüt. A <kbd>Tab</kbd> nem hagyja el a nyitott menüt.
- A <kbd>Jobbra nyíl</kbd> megnyit egy almenüt, és az első elemére helyezi a fókuszt. A <kbd>Balra nyíl</kbd> vagy az <kbd>Esc</kbd> bezárja. Jobbról balra (RTL) írt szövegben a nyílbillentyűk szerepe felcserélődik.
- A menü megnyitásakor a fókusz a menübe kerül. Bezáráskor a fókusz visszakerül arra az elemre, amelyen korábban volt.
- Ha a menü átlépné a nézetablak valamelyik szélét, visszakerül a látható területre.
- Minden műveletet máshol is tégy elérhetővé, mert a helyi menü addig nem látható, amíg valaki meg nem nyitja.

## API-referencia {#api-reference}

| Komponens / prop            | Típus                        | Alapértelmezett | Leírás                                                                                                             |
| --------------------------- | ---------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------ |
| `BoContextMenu`             | komponens                    | -               | A gyökérkontextus és a nyitott állapot.                                                                            |
| `open`                      | `boolean`                    | `false`         | Láthatóság, a `v-model:open` használja.                                                                            |
| `closeOnOutside`            | `boolean`                    | `true`          | A tartalmon kívüli mutatóeseményre bezárul.                                                                        |
| `closeOnEscape`             | `boolean`                    | `true`          | Az Esc billentyű lenyomására bezárul.                                                                              |
| `BoContextMenuTrigger`      | komponens                    | -               | A `contextmenu` eseményt figyelő terület.                                                                          |
| `BoContextMenuContent`      | komponens                    | -               | A teleportált menütartalom.                                                                                        |
| `BoContextMenuItem`         | komponens                    | -               | Kiválasztható elem; kibocsátja a `select` eseményt.                                                                |
| `disabled`                  | `boolean`                    | `false`         | Megakadályozza az elem kiválasztását.                                                                              |
| `inset`                     | `boolean`                    | `false`         | Behúzott elemstílust alkalmaz.                                                                                     |
| `variant`                   | `'default' \| 'destructive'` | `default`       | Az elem vizuális változata.                                                                                        |
| `shortcut`                  | `string`                     | -               | Az elemen megjelenő billentyűparancs.                                                                              |
| `BoContextMenuCheckboxItem` | komponens                    | -               | Átváltható elem `v-model:checked` direktívával.                                                                    |
| `BoContextMenuRadioGroup`   | komponens                    | -               | Karakterlánc vagy szám értéket biztosít a választógomb-elemeknek. Nevezd meg az `ariaLabel` proppal.               |
| `BoContextMenuRadioItem`    | komponens                    | -               | Választógomb-elem kötelező `value` értékkel.                                                                       |
| `BoContextMenuSub`          | komponens                    | -               | Almenü `label` proppal vagy `trigger` slottal; támogatja a `disabled`, az `inset` és a `v-model:open` használatát. |
| `BoContextMenuLabel`        | komponens                    | -               | Nem interaktív címke; támogatja az `inset` propot.                                                                 |
| `BoContextMenuSeparator`    | komponens                    | -               | Menüelválasztó.                                                                                                    |

A menü szerepkörét a `BoContextMenuContent` `role` propja állítja be, amely alapértelmezés szerint `menu`.
