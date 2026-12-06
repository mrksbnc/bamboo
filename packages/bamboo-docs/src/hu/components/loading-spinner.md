---
title: Loading Spinner
description: Forgó gyűrűvel jelzi, hogy egy művelet folyamatban van.
category: feedback
tags: [loading, spinner, feedback]
outline: deep
---

<script setup lang="ts">
import { BoButton, BoLoadingSpinner } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-spinner />`;
const textExample = `<bo-loading-spinner loader-text="Loading" />`;
const sizesExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-spinner size="xs" />
  <bo-loading-spinner size="sm" />
  <bo-loading-spinner size="default" />
  <bo-loading-spinner size="lg" />
  <bo-loading-spinner size="xl" />
</div>`;
const sizesTextExample = `<div class="flex flex-col items-start gap-3">
  <bo-loading-spinner size="xs" loader-text="Extra small" />
  <bo-loading-spinner size="sm" loader-text="Small" />
  <bo-loading-spinner size="default" loader-text="Default" />
  <bo-loading-spinner size="lg" loader-text="Large" />
  <bo-loading-spinner size="xl" loader-text="Extra large" />
</div>`;
const variantsExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-spinner variant="primary" loader-text="Primary" />
  <bo-loading-spinner variant="secondary" loader-text="Secondary" />
  <bo-loading-spinner variant="success" loader-text="Success" />
  <bo-loading-spinner variant="warning" loader-text="Warning" />
  <bo-loading-spinner variant="destructive" loader-text="Destructive" />
</div>`;
const whiteExample = `<div class="rounded-md bg-bo-primary px-4 py-3">
  <bo-loading-spinner variant="white" loader-text="Uploading" />
</div>`;
const currentExample = `<div class="text-bo-destructive">
  <bo-loading-spinner variant="current" loader-text="Retrying the payment" />
</div>`;
const positionsExample = `<div class="flex flex-wrap items-center gap-8">
  <bo-loading-spinner text-position="before" loader-text="Before" />
  <bo-loading-spinner text-position="after" loader-text="After" />
  <bo-loading-spinner text-position="top" loader-text="Top" />
  <bo-loading-spinner text-position="bottom" loader-text="Bottom" />
</div>`;
const customColorExample = `<bo-loading-spinner custom-color="#7c3aed" loader-text="Syncing" />`;
const buttonExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button is-loading>Save</bo-button>
  <bo-button is-loading kind="outline" variant="secondary">Save</bo-button>
</div>`;
</script>

# Loading Spinner

A `bo-loading-spinner` komponenssel jelezheted, hogy egy művelet folyamatban van, ha nem tudod, meddig tart. Egy gyűrű forog egy halvány sávon, igény szerint mellette egy szöveggel.

## Alapvető használat {#basic-usage}

Propok nélkül a betöltésjelző elsődleges színű gyűrűt mutat, és az akadálymentes neve `Loading`.

<ExampleFrame :code="basicExample">
  <bo-loading-spinner />
</ExampleFrame>

## Szöveg {#text}

A `loaderText` beállításával szöveget jeleníthetsz meg a gyűrű mellett. A szöveg az előtérszínt kapja, a mérete pedig illeszkedik a betöltésjelzőhöz.

<ExampleFrame :code="textExample">
  <bo-loading-spinner loader-text="Loading" />
</ExampleFrame>

## Méretek {#sizes}

A `size` prop a gyűrű méretét állítja be. A szöveg vele együtt nő:

| Méret     | Gyűrű | Szöveg |
| --------- | ----- | ------ |
| `xs`      | 12 px | 12 px  |
| `sm`      | 14 px | 12 px  |
| `default` | 16 px | 14 px  |
| `lg`      | 24 px | 14 px  |
| `xl`      | 32 px | 16 px  |

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-spinner size="xs" />
    <bo-loading-spinner size="sm" />
    <bo-loading-spinner size="default" />
    <bo-loading-spinner size="lg" />
    <bo-loading-spinner size="xl" />
  </div>
</ExampleFrame>

<ExampleFrame :code="sizesTextExample">
  <div class="flex flex-col items-start gap-3">
    <bo-loading-spinner size="xs" loader-text="Extra small" />
    <bo-loading-spinner size="sm" loader-text="Small" />
    <bo-loading-spinner size="default" loader-text="Default" />
    <bo-loading-spinner size="lg" loader-text="Large" />
    <bo-loading-spinner size="xl" loader-text="Extra large" />
  </div>
</ExampleFrame>

## Változatok {#variants}

A `variant` prop a gyűrű színét állítja be. A szöveg megtartja az előtérszínt, így minden változattal olvasható marad. A `secondary` a halvány előtérszínt használja, olyan betöltésjelzőhöz, amelynek nem kell magára vonnia a figyelmet.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-spinner variant="primary" loader-text="Primary" />
    <bo-loading-spinner variant="secondary" loader-text="Secondary" />
    <bo-loading-spinner variant="success" loader-text="Success" />
    <bo-loading-spinner variant="warning" loader-text="Warning" />
    <bo-loading-spinner variant="destructive" loader-text="Destructive" />
  </div>
</ExampleFrame>

### Fehér {#white}

A `white` változatot színes vagy sötét felületen használd. A `white` változattal a szöveg is fehér.

<ExampleFrame :code="whiteExample">
  <div class="rounded-md bg-bo-primary px-4 py-3">
    <bo-loading-spinner variant="white" loader-text="Uploading" />
  </div>
</ExampleFrame>

### Aktuális szín {#current-color}

A `current` változattal a gyűrű és a szöveg a környező szöveg színét veszik fel. Színes szövegben vagy olyan komponensben használd, amely saját színt állít be.

<ExampleFrame :code="currentExample">
  <div class="text-bo-destructive">
    <bo-loading-spinner variant="current" loader-text="Retrying the payment" />
  </div>
</ExampleFrame>

## Szöveg helyzete {#text-position}

A `textPosition` prop a szöveg helyét állítja be a gyűrűhöz képest: `after` (alapértelmezett), `before`, `top` vagy `bottom`. Szöveg mellett a gyűrű egy ikonhoz hasonlóan a sor közepén áll.

<ExampleFrame :code="positionsExample">
  <div class="flex flex-wrap items-center gap-8">
    <bo-loading-spinner text-position="before" loader-text="Before" />
    <bo-loading-spinner text-position="after" loader-text="After" />
    <bo-loading-spinner text-position="top" loader-text="Top" />
    <bo-loading-spinner text-position="bottom" loader-text="Bottom" />
  </div>
</ExampleFrame>

## Egyéni szín {#custom-color}

A `customColor` bármilyen CSS-színt elfogad, és felülírja a `variant` színét. Csak a gyűrűt színezi: a szöveg megtartja az előtérszínt.

<ExampleFrame :code="customColorExample">
  <bo-loading-spinner custom-color="#7c3aed" loader-text="Syncing" />
</ExampleFrame>

## Gombban {#in-a-button}

Az `isLoading` beállítású gomb betöltésjelzővel takarja el a tartalmát, megtartja a méretét, és beállítja az `aria-busy` attribútumot. A spinner a gombok alapértelmezett betöltésjelzője. Részletek: [Button](./button#states).

<ExampleFrame :code="buttonExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button is-loading>Save</bo-button>
    <bo-button is-loading kind="outline" variant="secondary">Save</bo-button>
  </div>
</ExampleFrame>

## Pulse vagy spinner {#pulse-or-spinner}

Mindkét betöltésjelző ismeretlen hosszúságú műveletet jelez, és ugyanúgy működik. A pulse visszafogottabb, és elfér egy szövegsorban, például egy mező melletti állapotjelzésként. A spinner a megszokott választás egy betöltődő panelhez vagy oldalhoz, és a gombok alapértelmezett betöltésjelzője. Minden várakozástípushoz válassz egy betöltésjelzőt, és használd egységesen az egész alkalmazásban.

Lásd: [Loading Pulse](./loading-pulse).

## Akadálymentesség {#accessibility}

- A betöltésjelző szerepköre `status`, ezért a képernyőolvasó a felhasználó megzavarása nélkül jelenti be. Ezt az `ariaLive` beállításával módosíthatod.
- A gyűrű rejtve van a kisegítő technológiák elől. Az akadálymentes nevet az `ariaLabel` adja, alapértelmezés szerint `Loading`.
- Ha egy oldalon több betöltésjelző is van, mindegyiknek adj egyedi nevet, például `Loading orders`.
- Az `aria-busy` attribútumot a betöltődő területen állítsd be, ne csak a betöltésjelzőn, és távolítsd el a betöltésjelzőt, amikor megérkezik a tartalom:

  ```vue
  <template>
  	<section :aria-busy="isLoading">
  		<bo-loading-spinner
  			v-if="isLoading"
  			aria-label="Loading orders"
  			loader-text="Loading orders"
  		/>
  		<orders-table v-else :orders="orders" />
  	</section>
  </template>
  ```

- Az animáció akkor is fut, ha a felhasználó csökkentett mozgást állított be, mert azt jelzi, hogy a művelet még folyamatban van.

## Használati irányelvek {#usage-guidance}

- Csak egy másodpercnél hosszabb várakozáshoz jeleníts meg betöltésjelzőt. Az azonnal eltűnő betöltésjelző villódzásnak tűnik.
- Ha ismered a tartalom elrendezését, például egy listáét vagy egy kártyáét, inkább helykitöltőt jeleníts meg a [`bo-skeleton`](./skeleton) komponenssel.
- Ha tudod, hogy a munka mekkora része készült el, inkább folyamatjelző sávot jeleníts meg a [`bo-progress`](./progress) komponenssel.
- A szöveg legyen rövid és konkrét, például „Mentés” vagy „Rendelések betöltése”. Ne zárd kipontozással: az animáció már jelzi, hogy a művelet folyamatban van.
- Betöltődő területenként egy betöltésjelzőt jeleníts meg, ne elemenként.

## API-referencia {#api-reference}

### Propok {#props}

| Prop           | Típus                          | Alapértelmezett        | Leírás                                                                                               |
| -------------- | ------------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `id`           | `string`                       | Automatikusan generált | A betöltésjelző elem azonosítója.                                                                    |
| `dataTestId`   | `string`                       | Automatikusan generált | A betöltésjelző elem `data-testid` attribútuma.                                                      |
| `size`         | `BoLoaderSize`                 | `default`              | A gyűrű mérete: `xs`, `sm`, `default`, `lg` vagy `xl`. A szöveg vele együtt nő.                      |
| `variant`      | `BoLoaderVariant`              | `primary`              | A gyűrű színe: `primary`, `secondary`, `success`, `warning`, `destructive`, `white` vagy `current`.  |
| `loaderText`   | `string`                       | -                      | A gyűrű mellett látható szöveg.                                                                      |
| `textPosition` | `BoLoaderTextPosition`         | `after`                | A szöveg helye: `before`, `after`, `top` vagy `bottom`.                                              |
| `customColor`  | `string`                       | -                      | A gyűrű CSS-színe. Felülírja a `variant` színét.                                                     |
| `role`         | `HTMLAttributes['role']`       | `status`               | A betöltésjelző elem ARIA-szerepköre.                                                                |
| `ariaLive`     | `HTMLAttributes['aria-live']`  | -                      | Hogyan jelenti be a képernyőolvasó a változásokat. Nélküle a `status` szerepkör `polite` értéket ad. |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Loading`              | A betöltésjelző akadálymentes neve.                                                                  |
| `ariaBusy`     | `HTMLAttributes['aria-busy']`  | -                      | Foglaltnak jelöli a betöltésjelzőt.                                                                  |
