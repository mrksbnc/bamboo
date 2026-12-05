---
title: Navigation Menu
description: Webhelyhivatkozások csoportosítása és a kapcsolódó hivatkozások megjelenítése egy panelen.
category: navigation
tags:
  - navigation
  - menu
  - links
outline: deep
---

<script setup lang="ts">
import { BoNavigationMenu, BoNavigationMenuItem, BoNavigationMenuTrigger } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-navigation-menu aria-label="Main">
  <bo-navigation-menu-item href="#" label="Home" active />
  <bo-navigation-menu-item href="#" label="Docs" />
  <bo-navigation-menu-item href="#" label="Pricing" />
</bo-navigation-menu>`;

const panelExample = `<bo-navigation-menu aria-label="Products">
  <bo-navigation-menu-item href="#" label="Home" />
  <bo-navigation-menu-trigger label="Products">
    <bo-navigation-menu-item href="#" label="Analytics" />
    <bo-navigation-menu-item href="#" label="Automation" />
  </bo-navigation-menu-trigger>
  <bo-navigation-menu-trigger label="Enterprise" disabled />
</bo-navigation-menu>`;
</script>

# Navigation Menu

A `bo-navigation-menu` komponenst egy webhely vagy egy szakasz fő hivatkozásaihoz használja. Ha a kapcsolódó hivatkozások egy csoportjának saját panelre van szüksége, adjon hozzá egy kiváltó elemet. Műveletek menüjéhez használja a [Dropdown](./dropdown) vagy a [Menubar](./menubar) komponenst.

## Alapvető használat {#basic-usage}

Adjon minden menünek `aria-label` attribútumot, és az aktuális oldalra mutató hivatkozáson állítsa be az `active` propot.

<ExampleFrame :code="basicExample">
  <bo-navigation-menu aria-label="Main">
    <bo-navigation-menu-item href="#" label="Home" active />
    <bo-navigation-menu-item href="#" label="Docs" />
    <bo-navigation-menu-item href="#" label="Pricing" />
  </bo-navigation-menu>
</ExampleFrame>

## Panelek {#panels}

A `bo-navigation-menu-trigger` egy gombot és egy panelt renderel az alapértelmezett slotja számára. Egyszerre csak egy panel lehet nyitva. A kiváltó elemre kattintva megnyílik, illetve bezárul a hozzá tartozó panel.

<ExampleFrame :code="panelExample" align="start">
  <bo-navigation-menu aria-label="Products">
    <bo-navigation-menu-item href="#" label="Home" />
    <bo-navigation-menu-trigger label="Products">
      <bo-navigation-menu-item href="#" label="Analytics" />
      <bo-navigation-menu-item href="#" label="Automation" />
    </bo-navigation-menu-trigger>
    <bo-navigation-menu-trigger label="Enterprise" disabled />
  </bo-navigation-menu>
</ExampleFrame>

## Billentyűzetes kezelés {#keyboard-interaction}

| Billentyű                                     | Művelet                                                                      |
| --------------------------------------------- | ---------------------------------------------------------------------------- |
| <kbd>Enter</kbd>, <kbd>Space</kbd>            | Megnyitja vagy bezárja a fókuszban lévő kiváltó elem paneljét.               |
| <kbd>Arrow Down</kbd>                         | Megnyitja a fókuszban lévő kiváltó elem paneljét.                            |
| <kbd>Arrow Right</kbd>, <kbd>Arrow Left</kbd> | A következő vagy az előző kiváltó elemre viszi a fókuszt.                    |
| <kbd>Home</kbd>, <kbd>End</kbd>               | Az első vagy az utolsó kiváltó elemre viszi a fókuszt.                       |
| <kbd>Escape</kbd>                             | Bezárja a nyitott panelt, és a hozzá tartozó kiváltó elemre viszi a fókuszt. |

A panelen belül a nyílbillentyűk, valamint a <kbd>Home</kbd> és az <kbd>End</kbd> billentyű a szokásos módon működik.

## Akadálymentesség {#accessibility}

- A menü egy `nav` tájékozódási pontot (landmark) renderel. Egy oldalon mindegyik menühöz egyedi `aria-label` értéket használjon.
- Az aktív hivatkozás `aria-current="page"` attribútumot kap.
- A kiváltó elem `aria-expanded` attribútummal rendelkezik, a panel nyitott állapotában pedig `aria-controls` attribútummal is. A panelnek nincs menü szerepköre, mert hivatkozásokat tartalmaz.
- A menün kívüli kattintás, illetve a fókusz kikerülése a menüből bezárja a nyitott panelt.

## API-referencia {#api-reference}

### BoNavigationMenu propok {#bonavigationmenu-props}

| Prop         | Típus                          | Alapértelmezett        | Leírás                               |
| ------------ | ------------------------------ | ---------------------- | ------------------------------------ |
| `id`         | `string`                       | Automatikusan generált | Az elem azonosítója.                 |
| `dataTestId` | `string`                       | Automatikusan generált | Teszt azonosító attribútum.          |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | `Navigation`           | A navigációs tájékozódási pont neve. |

### BoNavigationMenuItem propok {#bonavigationmenuitem-props}

| Prop         | Típus     | Alapértelmezett        | Leírás                                                                  |
| ------------ | --------- | ---------------------- | ----------------------------------------------------------------------- |
| `id`         | `string`  | Automatikusan generált | Az elem azonosítója.                                                    |
| `dataTestId` | `string`  | Automatikusan generált | Teszt azonosító attribútum.                                             |
| `href`       | `string`  | -                      | A hivatkozás célja. Ha nincs megadva, az elem csak a slotját rendereli. |
| `label`      | `string`  | -                      | A hivatkozás szövege.                                                   |
| `active`     | `boolean` | `false`                | Az aktuális oldalt jelöli.                                              |

### BoNavigationMenuTrigger propok {#bonavigationmenutrigger-props}

| Prop         | Típus     | Alapértelmezett        | Leírás                              |
| ------------ | --------- | ---------------------- | ----------------------------------- |
| `id`         | `string`  | Automatikusan generált | A gomb azonosítója.                 |
| `dataTestId` | `string`  | Automatikusan generált | Teszt azonosító attribútum.         |
| `label`      | `string`  | -                      | A gomb szövege.                     |
| `disabled`   | `boolean` | `false`                | Megakadályozza a panel megnyitását. |

### BoNavigationMenuContent propok {#bonavigationmenucontent-props}

A `BoNavigationMenuContent` önállóan rendereli a panel felületét. Kiváltó elemen belül nincs rá szükség, mert a kiváltó elem a saját paneljét rendereli.

| Prop         | Típus    | Alapértelmezett        | Leírás                      |
| ------------ | -------- | ---------------------- | --------------------------- |
| `id`         | `string` | Automatikusan generált | Az elem azonosítója.        |
| `dataTestId` | `string` | Automatikusan generált | Teszt azonosító attribútum. |

### Slotok {#slots}

| Komponens                 | Slot      | Leírás                                                                |
| ------------------------- | --------- | --------------------------------------------------------------------- |
| `BoNavigationMenu`        | `default` | Elemek és kiváltó elemek.                                             |
| `BoNavigationMenuItem`    | `default` | A címke utáni tartalom, vagy a hivatkozás helyett megjelenő tartalom. |
| `BoNavigationMenuTrigger` | `default` | A panel tartalma.                                                     |
| `BoNavigationMenuContent` | `default` | A panel tartalma.                                                     |
