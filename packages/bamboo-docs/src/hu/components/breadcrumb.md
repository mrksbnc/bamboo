---
title: Breadcrumb
description: Az aktuális hely megjelenítése egy hierarchiában.
category: navigation
tags:
  - breadcrumb
  - navigation
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoBreadcrumb } from '@mrksbnc/bamboo-vue';

const selected = ref('Bamboo');
const items = [
  { label: 'Home', href: '#home', icon: 'home' },
  { label: 'Projects', href: '#projects', icon: 'folder' },
  { label: 'Bamboo', icon: 'file' },
];

const basicExample = `<bo-breadcrumb :items="items" />`;

const iconsExample = `<bo-breadcrumb
  :items="[
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'Projects', href: '/projects', icon: 'folder' },
    { label: 'Bamboo', icon: 'file' },
  ]"
/>`;

const separatorExample = `<bo-breadcrumb :items="items" separator="/" />`;

const longItems = [
  { label: 'Home', href: '#home' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'Projects', href: '#projects' },
  { label: 'Bamboo', href: '#bamboo' },
  { label: 'Settings' },
];
const collapsedExample = `<bo-breadcrumb :items="items" :max-items="3" />`;

function selectBreadcrumb(event: MouseEvent): void {
  const link = (event.target as HTMLElement).closest('a');
  if (!link) return;
  event.preventDefault();
  selected.value = link.textContent?.trim() || selected.value;
}
</script>

# Breadcrumb

A `bo-breadcrumb` komponenst rövid navigációs útvonalhoz használd, amely az aktuális helyet mutatja egy hierarchián belül. Az utolsó elemet megelőző elemek hivatkozássá válnak, ha van `href` értékük; az utolsó elem mindig az aktuális oldalként jelenik meg.

## Alapvető használat {#basic-usage}

Adj át egy rendezett `items` tömböt. A `label` minden elemnél kötelező, a `href` viszont nem.

<ExampleFrame :code="basicExample">
  <div class="grid gap-3">
    <bo-breadcrumb :items="items" @click="selectBreadcrumb" />
    <span class="text-sm text-bo-muted-foreground">Current page: {{ selected }}</span>
  </div>
</ExampleFrame>

## Ikonok az elemek előtt {#icons-before-items}

Ha egy elemen beállítod az `icon` mezőt, a címkéje előtt ikon jelenik meg. Az ikon a morzsamenüben dekoratív, mert az elem szövege továbbra is a címke.

<ExampleFrame :code="iconsExample">
  <bo-breadcrumb :items="items" />
</ExampleFrame>

## Elválasztó {#separator}

A `separator` proppal az elemek közötti alapértelmezett nyíl (chevron) helyett saját szöveget jeleníthetsz meg. Az elválasztó rejtve marad a kisegítő technológiák elől, mert csak vizuális díszítés.

<ExampleFrame :code="separatorExample">
  <bo-breadcrumb :items="items" separator="/" />
</ExampleFrame>

## Összecsukott elemek {#collapsed-items}

Hosszú útvonal lerövidítéséhez állítsd be a `maxItems` propot. A morzsamenü megtartja az első és az utolsó elemeket, a többit pedig egy három pontot tartalmazó gomb helyettesíti. A gomb megjeleníti az összes elemet. Ha a rejtett elemeket más módon szeretnéd megjeleníteni, például egy legördülő menüben, használd az `ellipsis` slotot.

<ExampleFrame :code="collapsedExample">
  <div class="w-full max-w-md">
    <bo-breadcrumb :items="longItems" :max-items="3" />
  </div>
</ExampleFrame>

## Használati útmutató {#usage-guidance}

- Tartsd röviden az útvonalat, és az utolsó elem az aktuális oldal legyen.
- A navigálható szülőelemekhez adj meg hivatkozást, de ne számíts az utolsó elem `href` értékére, mert az aktuális helyként jelenik meg.
- Ha egy oldalon több navigációs tájékozódási pont is van, adj meg beszédes `aria-label` értéket.

## Akadálymentesség {#accessibility}

- A komponens egy „Breadcrumb” nevű `nav` tájékozódási pontot renderel egy rendezett listával.
- Az utolsó elem szöveg, nem hivatkozás. Ez legyen az aktuális oldal.
- A három pont egy gomb. Miután megjeleníti a rejtett elemeket, a fókusz az első megjelenített hivatkozásra kerül. A gomb nevét az `ellipsisAriaLabel` proppal fordíthatod le.

## API-referencia {#api-reference}

### Propok {#props}

| Prop                | Típus                          | Alapértelmezett        | Leírás                                                |
| ------------------- | ------------------------------ | ---------------------- | ----------------------------------------------------- |
| `id`                | `string`                       | Automatikusan generált | A navigáció azonosítója.                              |
| `dataTestId`        | `string`                       | Automatikusan generált | A teszt azonosító attribútum.                         |
| `items`             | `BoBreadcrumbItem[]`           | kötelező               | A morzsamenü rendezett elemei.                        |
| `separator`         | `string`                       | -                      | Az elemek közötti szöveg. A nyilat helyettesíti.      |
| `maxItems`          | `number`                       | -                      | A megjelenítendő elemek legnagyobb száma, legalább 2. |
| `ellipsisAriaLabel` | `string`                       | `Show all items`       | A három pontot tartalmazó gomb akadálymentes neve.    |
| `role`              | `HTMLAttributes['role']`       | -                      | A navigáció szerepkörének felülírása.                 |
| `ariaLabel`         | `HTMLAttributes['aria-label']` | `Breadcrumb`           | A navigációs tájékozódási pont akadálymentes neve.    |

### Slotok {#slots}

| Név        | Propok                                            | Leírás                                      |
| ---------- | ------------------------------------------------- | ------------------------------------------- |
| `ellipsis` | `items: BoBreadcrumbItem[]`, `expand: () => void` | Lecseréli a három pontot tartalmazó gombot. |

### `BoBreadcrumbItem` {#bobreadcrumbitem}

| Mező    | Típus    | Alapértelmezett | Leírás                                 |
| ------- | -------- | --------------- | -------------------------------------- |
| `label` | `string` | kötelező        | Az elemhez megjelenített szöveg.       |
| `href`  | `string` | -               | A nem utolsó elemek hivatkozási célja. |
| `icon`  | `Icon`   | -               | Az elem címkéje előtt megjelenő ikon.  |
