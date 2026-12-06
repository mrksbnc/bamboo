---
title: Menubar
description: Alkalmazásmenük elrendezése egy lebegő, reszponzív sávban.
category: navigation
tags:
  - menubar
  - menu
  - navigation
  - responsive
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoButton,
  BoMenubar,
  BoMenubarItem,
  BoMenubarLabel,
  BoMenubarSeparator,
  BoMenubarSubTrigger,
  BoMenubarTrigger,
} from '@mrksbnc/bamboo-vue';

const selected = ref('No item selected');

const basicExample = `<bo-menubar aria-label="Workspace menu">
  <template #start><strong class="px-2 text-sm">Bamboo</strong></template>
  <template #main>
    <bo-menubar-trigger label="Workspace">
      <bo-menubar-item value="overview" @select="selected = 'Overview'">Overview</bo-menubar-item>
      <bo-menubar-item value="settings" @select="selected = 'Settings'">Settings</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Help">
      <bo-menubar-item value="docs">Documentation</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
  <template #end><bo-button size="sm" kind="outline">Account</bo-button></template>
</bo-menubar>`;

const slotsExample = `<bo-menubar aria-label="Workspace">
  <template #start><span class="px-2 text-sm">Workspace</span></template>
  <template #main>
    <bo-menubar-trigger>
      <template #trigger>Projects</template>
      <bo-menubar-item value="all">All projects</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
  <template #end><span class="px-2 text-sm">Online</span></template>
</bo-menubar>`;

const submenuExample = `<bo-menubar aria-label="View menu">
  <template #main>
    <bo-menubar-trigger label="View">
      <bo-menubar-label>Panels</bo-menubar-label>
      <bo-menubar-item icon="columns" value="sidebar">Sidebar</bo-menubar-item>
      <bo-menubar-separator />
      <bo-menubar-sub-trigger value="More">
        <template #trigger>More options</template>
        <bo-menubar-item value="focus">Focus mode</bo-menubar-item>
      </bo-menubar-sub-trigger>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const itemsExample = `<bo-menubar>
  <template #main>
    <bo-menubar-trigger label="Actions">
      <bo-menubar-item icon="download" shortcut="Ctrl+D" value="download">
        Download
      </bo-menubar-item>
      <bo-menubar-item inset value="rename">Rename</bo-menubar-item>
      <bo-menubar-item inset disabled value="unavailable">Unavailable</bo-menubar-item>
      <bo-menubar-item inset variant="destructive" value="delete">Delete</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const placementExample = `<bo-menubar placement="bottom" aria-label="Bottom menu">
  <template #main>
    <bo-menubar-trigger label="Menu">
      <bo-menubar-item value="one">First item</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const responsiveExample = `<bo-menubar class="w-[calc(100vw-2rem)]" aria-label="Responsive menu">
  <template #start><strong class="px-2 text-sm">Brand</strong></template>
  <template #main>
    <bo-menubar-trigger label="Overview">
      <bo-menubar-item value="dashboard">Dashboard</bo-menubar-item>
      <bo-menubar-item value="activity">Activity</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Projects">
      <bo-menubar-item value="all-projects">All projects</bo-menubar-item>
      <bo-menubar-item value="new-project">New project</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Reports">
      <bo-menubar-item value="monthly">Monthly</bo-menubar-item>
      <bo-menubar-item value="yearly">Yearly</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Settings">
      <bo-menubar-item value="profile">Profile</bo-menubar-item>
      <bo-menubar-item value="billing">Billing</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;

const keyboardExample = `<bo-menubar aria-label="Keyboard menu">
  <template #main>
    <bo-menubar-trigger label="Workspace">
      <bo-menubar-item value="overview">Overview</bo-menubar-item>
      <bo-menubar-item value="settings">Settings</bo-menubar-item>
    </bo-menubar-trigger>
    <bo-menubar-trigger label="Help">
      <bo-menubar-item value="docs">Documentation</bo-menubar-item>
    </bo-menubar-trigger>
  </template>
</bo-menubar>`;
</script>

# Menubar

A `bo-menubar` az alkalmazásszintű menü megvalósítása. Alapértelmezés szerint lebegő, középre igazított felső sávként jelenik meg, és a menük az egyes felső szintű kiváltó elemek alatt nyílnak meg. Szerkesztői, munkaterületi vagy termékszintű navigációs parancsokhoz használd, ne hagyományos oldalhivatkozásokhoz.

## Alapvető használat {#basic-usage}

A felső szintű menüket helyezd `bo-menubar-trigger` elemekbe. Minden kiváltó elem a saját menüelemeit tartalmazza, és az egyik kiváltó elem megnyitása bezárja a másikat.

<ExampleFrame :code="basicExample">
  <div class="flex min-h-24 w-full flex-col gap-4">
    <bo-menubar aria-label="Workspace menu">
      <template #start><strong class="px-2 text-sm">Bamboo</strong></template>
      <template #main>
        <bo-menubar-trigger label="Workspace">
          <bo-menubar-item value="overview" @select="selected = 'Overview'">Overview</bo-menubar-item>
          <bo-menubar-item value="settings" @select="selected = 'Settings'">Settings</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Help">
          <bo-menubar-item value="docs">Documentation</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
      <template #end><bo-button size="sm" kind="outline">Account</bo-button></template>
    </bo-menubar>
    <span class="text-sm text-bo-muted-foreground">{{ selected }}</span>
  </div>
</ExampleFrame>

## Lebegő elhelyezés {#floating-placement}

Az alapértelmezett `placement="top"` stílus a nézetablak tetejétől négy térközegységre rögzíti a sávot. Ha inkább az alsó szél fölött szeretnéd lebegtetni, állítsd be a `placement="bottom"` attribútumot. A menü tartalma a kiválasztott szélhez igazodik.

<ExampleFrame :code="placementExample">
  <div class="min-h-24 w-full">
    <bo-menubar placement="bottom" aria-label="Bottom menu">
      <template #main>
        <bo-menubar-trigger label="Menu">
          <bo-menubar-item value="one">First item</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Slotok {#slots}

A `start`, a `main` és az `end` slottal a sávot márka-, menü- és záró műveleti területre oszthatod. A `left` és a `right` a `start` és az `end` aliasa; az alapértelmezett slot a `main` tartalékja. A kiváltó elemnek egyéni tartalomhoz `trigger` slotja is van.

<ExampleFrame :code="slotsExample">
  <div class="min-h-24 w-full">
    <bo-menubar aria-label="Workspace">
      <template #start><span class="px-2 text-sm">Workspace</span></template>
      <template #main>
        <bo-menubar-trigger>
          <template #trigger>Projects</template>
          <bo-menubar-item value="all">All projects</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
      <template #end><span class="px-2 text-sm">Online</span></template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Almenük, címkék és elválasztók {#submenus-labels-and-separators}

A menü rendezéséhez használd a `bo-menubar-label` és a `bo-menubar-separator` komponenst. A `bo-menubar-sub-trigger` beágyazott menüt nyit meg; az alapértelmezett slotja a beágyazott elemeket tartalmazza, a `trigger` slotja pedig a látható címkét szabályozza.

<ExampleFrame :code="submenuExample">
  <div class="min-h-32 w-full">
    <bo-menubar aria-label="View menu">
      <template #main>
        <bo-menubar-trigger label="View">
          <bo-menubar-label>Panels</bo-menubar-label>
          <bo-menubar-item icon="columns" value="sidebar">Sidebar</bo-menubar-item>
          <bo-menubar-separator />
          <bo-menubar-sub-trigger value="More">
            <template #trigger>More options</template>
            <bo-menubar-item value="focus">Focus mode</bo-menubar-item>
          </bo-menubar-sub-trigger>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Elemállapotok és megjelenítés {#item-states-and-presentation}

Az `icon` beállításával ikont jeleníthetsz meg a felirat előtt, a `shortcut` beállításával pedig billentyűparancsot utána. Az ikon nélküli elemen állítsd be az `inset` propot, hogy az ikonnal rendelkező elemekhez igazodjon. A nem elérhető elemen állítsd be a `disabled` propot, az adatokat törlő elemen pedig a `variant="destructive"` értéket.

<ExampleFrame :code="itemsExample">
  <div class="min-h-24 w-full">
    <bo-menubar>
      <template #main>
        <bo-menubar-trigger label="Actions">
          <bo-menubar-item icon="download" shortcut="Ctrl+D" value="download">
            Download
          </bo-menubar-item>
          <bo-menubar-item inset value="rename">Rename</bo-menubar-item>
          <bo-menubar-item inset disabled value="unavailable">Unavailable</bo-menubar-item>
          <bo-menubar-item inset variant="destructive" value="delete">Delete</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Reszponzív viselkedés {#responsive-behavior}

A lebegő sáv a nézetablakon belül marad. A `main` területe vízszintesen görgethető, ha a kiváltó elemek nem férnek el benne; a kezdő és a záró terület kompakt marad. Ha szükséges, saját osztállyal szélesebb, korlátozott szélességű sávot állíthatsz be.

<ExampleFrame :code="responsiveExample">
  <div class="min-h-24 w-full">
    <bo-menubar class="w-[calc(100vw-2rem)]" aria-label="Responsive menu">
      <template #start><strong class="px-2 text-sm">Brand</strong></template>
      <template #main>
        <bo-menubar-trigger label="Overview">
          <bo-menubar-item value="dashboard">Dashboard</bo-menubar-item>
          <bo-menubar-item value="activity">Activity</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Projects">
          <bo-menubar-item value="all-projects">All projects</bo-menubar-item>
          <bo-menubar-item value="new-project">New project</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Reports">
          <bo-menubar-item value="monthly">Monthly</bo-menubar-item>
          <bo-menubar-item value="yearly">Yearly</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Settings">
          <bo-menubar-item value="profile">Profile</bo-menubar-item>
          <bo-menubar-item value="billing">Billing</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Billentyűzetes interakció {#keyboard-interaction}

- Felső szintű kiváltó elemen az `Enter`, a `Space` vagy az `ArrowDown` megnyitja a menüt, és az első engedélyezett elemére helyezi a fókuszt; az `ArrowUp` az utolsó elemnél nyitja meg.
- A sáv a Tab-sorrendben egyetlen helyet foglal el. Az `ArrowLeft` és az `ArrowRight` az engedélyezett felső szintű kiváltó elemek között mozgatja a fókuszt, és ha egy menü nyitva van, megnyitja a következő menüt. A `Home` és az `End` az első, illetve az utolsó kiváltó elemre ugrik.
- Menün belül az `ArrowUp`, az `ArrowDown`, a `Home` és az `End` az engedélyezett elemek között lépked. Az `ArrowLeft` és az `ArrowRight` az előtte vagy az utána lévő menüt nyitja meg.
- Az `Enter`, a `Space` vagy az `ArrowRight` megnyit egy almenüt; az `ArrowLeft` vagy az `Escape` bezárja, és visszaadja a fókuszt a kiváltó elemének.
- Az `Escape` bezárja az aktív felső szintű menüt, és visszaadja a fókuszt a kiváltó elemének. A `Tab` bezárja a menüt, és elhagyja a sávot.
- Amíg egy menü nyitva van, egy másik kiváltó elemre mutatva annak menüjére vált.

<ExampleFrame :code="keyboardExample">
  <div class="min-h-24 w-full">
    <bo-menubar aria-label="Keyboard menu">
      <template #main>
        <bo-menubar-trigger label="Workspace">
          <bo-menubar-item value="overview">Overview</bo-menubar-item>
          <bo-menubar-item value="settings">Settings</bo-menubar-item>
        </bo-menubar-trigger>
        <bo-menubar-trigger label="Help">
          <bo-menubar-item value="docs">Documentation</bo-menubar-item>
        </bo-menubar-trigger>
      </template>
    </bo-menubar>
  </div>
</ExampleFrame>

## Használati irányelvek {#usage-guidance}

- Adj a menüsornak beszédes `aria-label` értéket, ha az oldalon más navigációs landmarkok is vannak.
- Parancsokhoz menüelemeket, egymáshoz kapcsolódó parancscsoportokhoz almenüket használj.
- A címkék legyenek rövidek, hogy a lebegő sáv keskeny szélességen is használható maradjon.
- Ne használd a menüsort a reszponzív oldalnavigációs keret helyett.

## API-referencia {#api-reference}

### `BoMenubar` propok {#bomenubar-props}

| Prop         | Típus                | Alapértelmezett        | Leírás                                |
| ------------ | -------------------- | ---------------------- | ------------------------------------- |
| `id`         | `string`             | Automatikusan generált | A menüsor azonosítója.                |
| `dataTestId` | `string`             | Automatikusan generált | A teszt azonosító attribútum.         |
| `ariaLabel`  | `string`             | `Menu bar`             | A menüsor akadálymentes neve.         |
| `placement`  | `BoMenubarPlacement` | `top`                  | A lebegés széle: `top` vagy `bottom`. |

### `BoMenubar` slotok {#bomenubar-slots}

| Név       | Leírás                                                   |
| --------- | -------------------------------------------------------- |
| `start`   | A sáv elején lévő tartalom.                              |
| `left`    | Alias, amely akkor érvényes, ha a `start` nincs megadva. |
| `main`    | A felső szintű menük kiváltó elemei.                     |
| `default` | A `main` terület tartalék tartalma.                      |
| `end`     | A sáv végén lévő tartalom.                               |
| `right`   | Alias, amely akkor érvényes, ha az `end` nincs megadva.  |

### `BoMenubarTrigger` propok és modell {#bomenubartrigger-props-and-model}

| Név          | Típus     | Alapértelmezett        | Leírás                                                   |
| ------------ | --------- | ---------------------- | -------------------------------------------------------- |
| `id`         | `string`  | Automatikusan generált | A kiváltó elem azonosítója.                              |
| `dataTestId` | `string`  | Automatikusan generált | A teszt azonosító attribútum.                            |
| `label`      | `string`  | -                      | A kiváltó elem szövege, ha nincs `trigger` slot.         |
| `disabled`   | `boolean` | `false`                | Megakadályozza a megnyitást és a billentyűzetes fókuszt. |
| `open`       | `boolean` | `false`                | Nyitott állapot, a `v-model:open` használja.             |

| Esemény       | Adat      | Leírás                                             |
| ------------- | --------- | -------------------------------------------------- |
| `update:open` | `boolean` | A menü megnyitásakor vagy bezárásakor bocsátja ki. |

| Slot      | Leírás                                        |
| --------- | --------------------------------------------- |
| `trigger` | A felső szintű kiváltó elem látható tartalma. |
| `default` | Menüelemek és menüprimitívek.                 |

### `BoMenubarItem` propok és események {#bomenubaritem-props-and-events}

| Prop         | Típus                        | Alapértelmezett        | Leírás                                              |
| ------------ | ---------------------------- | ---------------------- | --------------------------------------------------- |
| `id`         | `string`                     | Automatikusan generált | Az elem azonosítója.                                |
| `dataTestId` | `string`                     | Automatikusan generált | A teszt azonosító attribútum.                       |
| `value`      | `string \| number`           | -                      | A kiválasztáskor kibocsátott érték.                 |
| `disabled`   | `boolean`                    | `false`                | Megakadályozza a kiválasztást és a fókuszt.         |
| `icon`       | `Icon`                       | -                      | Az elem tartalma előtti ikon.                       |
| `shortcut`   | `string`                     | -                      | Az elem végén megjelenő billentyűparancs-tipp.      |
| `inset`      | `boolean`                    | `false`                | Az elemet az ikonnal rendelkező elemekhez igazítja. |
| `variant`    | `'default' \| 'destructive'` | `default`              | Az elem megjelenítési változata.                    |

| Esemény  | Adat                            | Leírás                               |
| -------- | ------------------------------- | ------------------------------------ |
| `select` | `string \| number \| undefined` | Az elem kiválasztásakor bocsátja ki. |

### Egyéb komponensek {#other-components}

| Komponens             | Propok / modell                     | Slotok               | Leírás                                  |
| --------------------- | ----------------------------------- | -------------------- | --------------------------------------- |
| `BoMenubarSubTrigger` | `value`, `disabled`, `v-model:open` | `trigger`, `default` | Beágyazott menüt nyit meg.              |
| `BoMenubarLabel`      | `id`, `dataTestId`                  | `default`            | Nem interaktív menücímke.               |
| `BoMenubarSeparator`  | `id`, `dataTestId`                  | -                    | Vizuális és szemantikai menüelválasztó. |

A `BoMenubarSubTrigger` a beágyazott menü állapotának változásakor szintén kibocsátja az `update:open` eseményt.
