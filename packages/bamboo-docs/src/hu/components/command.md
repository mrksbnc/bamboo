---
title: Command
description: Keresés egy parancslistában és egy parancs futtatása billentyűzettel.
category: overlay
tags:
  - command
  - palette
  - menu
  - search
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoButton,
  BoCommand,
  BoCommandDialog,
  BoCommandEmpty,
  BoCommandGroup,
  BoCommandInput,
  BoCommandItem,
  BoCommandList,
  BoCommandSeparator,
  BoCommandShortcut,
  BoIcon,
} from '@mrksbnc/bamboo-vue';

const open = ref(false);
const last = ref('');

function run(value: string): void {
  last.value = value;
  open.value = false;
}

const basicExample = `<bo-command aria-label="Commands">
  <bo-command-input placeholder="Type a command or search..." />
  <bo-command-list>
    <bo-command-empty>No results found.</bo-command-empty>
    <bo-command-group heading="Suggestions">
      <bo-command-item value="Calendar" @select="run">
        <bo-icon icon="calendar" />Calendar
      </bo-command-item>
      <bo-command-item value="Emoji" :keywords="['smile']" @select="run">
        <bo-icon icon="smile" />Emoji
      </bo-command-item>
    </bo-command-group>
    <bo-command-separator />
    <bo-command-group heading="Settings">
      <bo-command-item value="Profile" @select="run">
        <bo-icon icon="user" />Profile
        <bo-command-shortcut>⌘P</bo-command-shortcut>
      </bo-command-item>
    </bo-command-group>
  </bo-command-list>
</bo-command>`;

const dialogExample = `<bo-button kind="outline" @click="open = true">Open</bo-button>
<bo-command-dialog v-model:open="open" aria-label="Commands">
  <bo-command-input autofocus placeholder="Type a command..." />
  <bo-command-list>
    <bo-command-empty>No results found.</bo-command-empty>
    <bo-command-group heading="Suggestions">
      <bo-command-item value="Calendar" @select="run">
        <bo-icon icon="calendar" />Calendar
      </bo-command-item>
      <bo-command-item value="Profile" @select="run">
        <bo-icon icon="user" />Profile
      </bo-command-item>
    </bo-command-group>
  </bo-command-list>
</bo-command-dialog>`;
</script>

# Command

A `bo-command` komponenst olyan műveletlistához használja, amelyben a felhasználók keresnek, például egy parancspalettához. Ha egy űrlapértéket kell kiválasztani egy kereshető listából, használja a [`bo-combobox`](./combobox) komponenst.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-command class="max-w-md border border-bo-border shadow-md" aria-label="Commands">
    <bo-command-input placeholder="Type a command or search..." />
    <bo-command-list>
      <bo-command-empty>No results found.</bo-command-empty>
      <bo-command-group heading="Suggestions">
        <bo-command-item value="Calendar" @select="run"><bo-icon icon="calendar" />Calendar</bo-command-item>
        <bo-command-item value="Emoji" :keywords="['smile']" @select="run"><bo-icon icon="smile" />Emoji</bo-command-item>
      </bo-command-group>
      <bo-command-separator />
      <bo-command-group heading="Settings">
        <bo-command-item value="Profile" @select="run"><bo-icon icon="user" />Profile<bo-command-shortcut>⌘P</bo-command-shortcut></bo-command-item>
      </bo-command-group>
    </bo-command-list>
  </bo-command>
</ExampleFrame>

## Párbeszédablak {#dialog}

A menü oldal fölötti megjelenítéséhez használja a `bo-command-dialog` komponenst. A keresőmezőn állítsa be az `autofocus` attribútumot, hogy a felhasználók azonnal gépelhessenek. A párbeszédablakot az alkalmazás nyitja meg, például egy billentyűparancs hatására.

<ExampleFrame :code="dialogExample">
  <bo-button kind="outline" @click="open = true">Open</bo-button>
  <bo-command-dialog v-model:open="open" aria-label="Commands">
    <bo-command-input autofocus placeholder="Type a command..." />
    <bo-command-list>
      <bo-command-empty>No results found.</bo-command-empty>
      <bo-command-group heading="Suggestions">
        <bo-command-item value="Calendar" @select="run"><bo-icon icon="calendar" />Calendar</bo-command-item>
        <bo-command-item value="Profile" @select="run"><bo-icon icon="user" />Profile</bo-command-item>
      </bo-command-group>
    </bo-command-list>
  </bo-command-dialog>
  <span v-if="last" class="text-sm">Last command: {{ last }}</span>
</ExampleFrame>

## Keresés {#search}

Egy elem akkor egyezik, ha a `value` és a `keywords` értéke tartalmazza a keresett szöveg minden szavát. A kis- és nagybetűk, valamint az ékezetek nem számítanak. Az egyezés nélküli csoportok rejtve maradnak, ahogy keresés közben az elválasztók is.

Az egyezés módjának megváltoztatásához állítsa be a `filter` propot. Szerveroldali kereséshez állítsa be a `:should-filter="false"` értéket, kösse a `v-model:search` modellt, és renderelje a szerver által visszaadott elemeket.

## Akadálymentesség {#accessibility}

- A keresőmező `combobox` szerepkörű, és megtartja a fókuszt. Az `aria-activedescendant` a kiemelt elemre mutat.
- A Fel és a Le nyílbillentyű az elemek között mozgat, a Home és az End az első, illetve az utolsó elemre ugrik, az Enter pedig futtatja az elemet.
- A keresőmező és a lista elnevezéséhez állítsa be az `aria-label` attribútumot.
- A párbeszédablak a fókuszt magában tartja, az Esc billentyűvel bezárul, és visszaadja a fókuszt az őt megnyitó elemnek.

## API-referencia {#api-reference}

### Propok {#props}

`bo-command` és `bo-command-dialog`:

| Prop             | Típus                                                            | Alapértelmezett        | Leírás                                       |
| ---------------- | ---------------------------------------------------------------- | ---------------------- | -------------------------------------------- |
| `v-model:search` | `string`                                                         | `''`                   | A keresett szöveg.                           |
| `filter`         | `(value: string, search: string, keywords: string[]) => boolean` | Minden szó             | Eldönti, mely elemek egyeznek.               |
| `shouldFilter`   | `boolean`                                                        | `true`                 | Elrejti a nem egyező elemeket.               |
| `loop`           | `boolean`                                                        | `false`                | A nyílbillentyűs navigáció körbeér a listán. |
| `ariaLabel`      | `string`                                                         | `'Commands'`           | Akadálymentes név.                           |
| `id`             | `string`                                                         | Automatikusan generált | Az elem azonosítója.                         |
| `dataTestId`     | `string`                                                         | Automatikusan generált | Teszt azonosító attribútum.                  |

A `bo-command-dialog` további propjai:

| Prop              | Típus     | Alapértelmezett | Leírás                                |
| ----------------- | --------- | --------------- | ------------------------------------- |
| `v-model:open`    | `boolean` | `false`         | Nyitott állapot.                      |
| `closeOnBackdrop` | `boolean` | `true`          | A háttérre kattintva bezárul.         |
| `closeOnEscape`   | `boolean` | `true`          | Az Esc billentyű lenyomására bezárul. |

`bo-command-input`:

| Prop          | Típus     | Alapértelmezett | Leírás                                      |
| ------------- | --------- | --------------- | ------------------------------------------- |
| `placeholder` | `string`  | `undefined`     | A keresőmező helykitöltő szövege.           |
| `disabled`    | `boolean` | `false`         | Letiltja a keresőmezőt.                     |
| `autofocus`   | `boolean` | `false`         | Csatoláskor fókuszba helyezi a keresőmezőt. |

`bo-command-group`:

| Prop      | Típus    | Alapértelmezett | Leírás                                   |
| --------- | -------- | --------------- | ---------------------------------------- |
| `heading` | `string` | `undefined`     | A csoport címsora és akadálymentes neve. |

`bo-command-item`:

| Prop       | Típus      | Alapértelmezett | Leírás                                                                              |
| ---------- | ---------- | --------------- | ----------------------------------------------------------------------------------- |
| `value`    | `string`   | Kötelező        | A szöveg, amelyhez a keresés hasonlít.                                              |
| `keywords` | `string[]` | `[]`            | További szavak, amelyek alapján a keresés megtalálja az elemet.                     |
| `disabled` | `boolean`  | `false`         | Megakadályozza az elem kiemelését és kiválasztását.                                 |
| `selected` | `boolean`  | `undefined`     | Megjelöli az aktuális választást egy olyan listában, amely egy választást tart meg. |

Minden komponens rendelkezik `id` és `dataTestId` propokkal is.

### Események {#events}

| Komponens         | Esemény  | Adat     | Leírás                                 |
| ----------------- | -------- | -------- | -------------------------------------- |
| `bo-command-item` | `select` | `string` | A felhasználó kiválasztotta az elemet. |

### Slotok {#slots}

| Komponens                         | Slot      | Leírás                                                                    |
| --------------------------------- | --------- | ------------------------------------------------------------------------- |
| `bo-command`, `bo-command-dialog` | `default` | A keresőmező és a lista. Megkapja a `search` és a `visibleCount` értéket. |
| `bo-command-empty`                | `default` | Az üzenet, ha semmi sem egyezik.                                          |
| `bo-command-item`                 | `default` | Az elem tartalma. Alapértelmezés szerint a `value` értéke.                |
| `bo-command-shortcut`             | `default` | Az elem billentyűparancsa.                                                |
