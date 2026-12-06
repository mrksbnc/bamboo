---
title: Toast
description: Rövid visszajelzés megjelenítése egy művelet után.
category: feedback
tags:
  - toast
  - notification
  - feedback
  - viewport
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoToast, BoToastViewport, useToast } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const defaultToastOpen = ref(true);
const primaryToastOpen = ref(true);
const successToastOpen = ref(true);
const warningToastOpen = ref(true);
const destructiveToastOpen = ref(true);
const closeMessage = ref('The toast is closed.');
const lastToastId = ref('');

const { show, dismiss, clear } = useToast();

function openDismissibleToast(): void {
  open.value = true;
  closeMessage.value = 'The toast is open.';
}

function showBasicToast(): void {
  show({
    title: 'Saved',
    description: 'Your changes were saved.',
    duration: 0,
  });
}

function showAt(position: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'): void {
  show({
    title: 'Positioned toast',
    description: `This toast is shown at ${position}.`,
    position,
    duration: 1800,
  });
}

function addManagedToast(): void {
  lastToastId.value = show({
    title: 'Queued notification',
    description: 'This id can be dismissed from the caller.',
    duration: 0,
  });
}

function dismissManagedToast(): void {
  if (lastToastId.value) dismiss(lastToastId.value);
}

const basicExample = `<bo-button @click="showBasicToast">Show toast</bo-button>
<bo-toast-viewport position="top-right" />`;

const variantsExample = `<bo-toast v-model:open="defaultToastOpen" title="Default" :duration="0" />
<bo-toast v-model:open="primaryToastOpen" variant="primary" title="Primary" :duration="0" />
<bo-toast v-model:open="successToastOpen" variant="success" title="Success" :duration="0" />
<bo-toast v-model:open="warningToastOpen" variant="warning" title="Warning" :duration="0" />
<bo-toast
  v-model:open="destructiveToastOpen"
  variant="destructive"
  title="Destructive"
  :duration="0"
/>`;

const positionsExample = `<bo-button @click="showAt('top-left')">Top left</bo-button>
<bo-button @click="showAt('top-center')">Top center</bo-button>
<bo-button @click="showAt('top-right')">Top right</bo-button>
<bo-button @click="showAt('bottom-left')">Bottom left</bo-button>
<bo-button @click="showAt('bottom-center')">Bottom center</bo-button>
<bo-button @click="showAt('bottom-right')">Bottom right</bo-button>

<bo-toast-viewport position="top-left" />
<!-- Mount one viewport for each position your app uses. -->`;

const closeExample = `<bo-toast
  v-model:open="open"
  title="Dismissible toast"
  description="Close it with the button or programmatically."
  :duration="0"
  @close="closeMessage = 'The toast is closed.'"
/>`;

const stackingExample = `<bo-button @click="addManagedToast">Add queued toast</bo-button>
<bo-button kind="outline" @click="dismissManagedToast">Dismiss last</bo-button>
<bo-button kind="outline" @click="clear">Clear all</bo-button>
   <bo-toast-viewport position="top-right" />`;
</script>

# Toast

A `bo-toast` komponenst olyan rövid visszajelzéshez használd, amely nem szakítja meg az aktuális feladatot. Ha az értesítések az alkalmazás különböző részeiből származnak, vagy közös várólistára van szükségük, használd a `useToast` composable-t egy vagy több `bo-toast-viewport` komponenssel.

## Alapvető használat {#basic-usage}

A `bo-toast` egyetlen értesítés. Közvetlen renderelés esetén használd a `v-model:open` kötést; az alkalmazásszintű értesítésekhez a `useToast` composable-t használd egy nézetablakkal. Az alapértelmezett időtartam tíz másodperc, a `duration="0"` beállítás pedig egy bemutató célú toast értesítést addig nyitva tart, amíg be nem zárják.

<ExampleFrame :code="basicExample">
  <div class="flex w-full justify-start">
    <bo-button @click="showBasicToast">Show toast</bo-button>
  </div>
  <bo-toast-viewport position="top-right" />
</ExampleFrame>

## Cím és leírás {#title-and-description}

A rövid eredményhez a `title`, az opcionális kiegészítő részletekhez a `description` propot használd. Ha az alapértelmezett slot meg van adva, mindkét generált szövegblokkot lecseréli.

## Változatok {#variants}

A támogatott változatok: `default`, `primary`, `success`, `warning` és `destructive`. Minden szemantikus változat állapotikont ad hozzá. A `primary`, a `success` és a `warning` változat a keretet színezi, a `destructive` pedig a szöveget, ahogyan az [Alert](./alert) komponens is.

<ExampleFrame :code="variantsExample">
  <div class="grid max-w-xl gap-2">
    <bo-toast v-model:open="defaultToastOpen" title="Default" :duration="0" />
    <bo-toast v-model:open="primaryToastOpen" variant="primary" title="Primary" :duration="0" />
    <bo-toast v-model:open="successToastOpen" variant="success" title="Success" :duration="0" />
    <bo-toast v-model:open="warningToastOpen" variant="warning" title="Warning" :duration="0" />
    <bo-toast v-model:open="destructiveToastOpen" variant="destructive" title="Destructive" :duration="0" />
  </div>
</ExampleFrame>

## Toast tároló és pozíciók {#toast-container-and-positions}

A `bo-toast-viewport` a várólistára kerülő értesítések tárolója. Egy rögzített, mutatóműveleteket kezelő régiót teleportál a `body` elembe, udvarias (polite) élő régióként jelenti be, és a várólistán lévő toast értesítéseket a `position` alapján szűri. Az alapértelmezett pozíció `top-right`. A támogatott pozíciók: `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center` és `bottom-right`.

Az alkalmazás által használt minden pozícióhoz csatolj egy nézetablakot. A `useToast` segítségével megjelenített toast értesítést csak az egyező pozíciójú nézetablak rendereli.

<ExampleFrame :code="positionsExample">
  <div class="flex max-w-xl flex-wrap gap-2">
    <bo-button size="sm" @click="showAt('top-left')">Top left</bo-button>
    <bo-button size="sm" @click="showAt('top-center')">Top center</bo-button>
    <bo-button size="sm" @click="showAt('top-right')">Top right</bo-button>
    <bo-button size="sm" @click="showAt('bottom-left')">Bottom left</bo-button>
    <bo-button size="sm" @click="showAt('bottom-center')">Bottom center</bo-button>
    <bo-button size="sm" @click="showAt('bottom-right')">Bottom right</bo-button>
  </div>
  <bo-toast-viewport position="top-left" />
  <bo-toast-viewport position="top-center" />
  <bo-toast-viewport position="bottom-left" />
  <bo-toast-viewport position="bottom-center" />
</ExampleFrame>

## Bezárás és elvetés {#close-and-dismiss}

A toast értesítések alapértelmezés szerint bezárhatók. A bezárás gomb az `open` értékét `false` értékre állítja, és kibocsátja a `close` eseményt; állítsd a `closable` propot `false` értékre, ha az értesítés kizárólag az automatikus időtartam leteltével vagy programozott elvetéssel zárulhat be. A `useToast().dismiss(id)` egy várólistán lévő toast értesítést távolít el, a `clear()` pedig az összeset.

<ExampleFrame align="start" :code="closeExample">
  <div class="grid w-full max-w-sm justify-items-start gap-2">
    <bo-button @click="openDismissibleToast">Open dismissible toast</bo-button>
    <bo-toast
      v-model:open="open"
      title="Dismissible toast"
      description="Close it with the button or programmatically."
      :duration="0"
      @close="closeMessage = 'The toast is closed.'"
    />
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ closeMessage }}</span>
  </div>
</ExampleFrame>

## Halmozás és a `useToast` API {#stacking-and-the-usetoast-api}

A `show` minden hívása egy toast értesítést fűz a közös várólistához, és visszaadja annak azonosítóját. A nézetablakok az egyező toast értesítéseket kis átfedéssel egymásra halmozzák. Ha a mutatót a halom fölé viszi, vagy a halom fókuszba kerül, az kibomlik; az egyes bezárás gombok mindkét állapotban elérhetők maradnak. Az időzítők szünetelnek, amíg a mutató a halom fölött van, és folytatódnak, amikor a mutató elhagyja azt, így a toast értesítés a hátralévő időtartam leteltekor továbbra is automatikusan bezárul.

<ExampleFrame :code="stackingExample">
  <div class="flex flex-wrap gap-2">
    <bo-button @click="addManagedToast">Add queued toast</bo-button>
    <bo-button kind="outline" @click="dismissManagedToast">Dismiss last</bo-button>
    <bo-button kind="outline" @click="clear">Clear all</bo-button>
  </div>
  <bo-toast-viewport position="bottom-right" />
</ExampleFrame>

A `useToast` egy közös composable. Bármely komponensben meghívhatod, a megfelelő nézetablakot pedig egyszer csatold az alkalmazáskeretben.

## Használati útmutató {#usage-guidance}

- A toast értesítés legyen rövid és hasznos; ne helyezz el benne kötelező döntéseket.
- Az elvégzett munkához a `success`, a figyelemfelhíváshoz a `warning`, a sikertelen vagy veszélyes eredményekhez a `destructive` változatot használd.
- Az alkalmazás egyes régióiban használj állandó pozíciót, és kerüld, hogy ugyanahhoz a pozícióhoz több nézetablakot csatolj.
- A hosszan látható vagy tartós értesítésekhez biztosíts explicit bezárási lehetőséget.

## Akadálymentesség {#accessibility}

- A toast értesítés `role="status"` szerepkörrel rendelkezik. A nézetablak udvarias (polite) élő régió.
- Ne egy toast értesítés legyen egy művelet elvégzésének egyetlen módja, mert az értesítés eltűnik.
- Ha az oldal nem angol nyelvű, állítsd be a `closeAriaLabel` propot.

## API-referencia {#api-reference}

### `BoToast` propok {#botoast-props}

| Prop             | Típus                    | Alapértelmezett        | Leírás                                                                    |
| ---------------- | ------------------------ | ---------------------- | ------------------------------------------------------------------------- |
| `id`             | `string`                 | Automatikusan generált | A toast értesítés azonosítója.                                            |
| `dataTestId`     | `string`                 | Automatikusan generált | A teszt azonosító attribútum.                                             |
| `open`           | `boolean`                | `true`                 | A `v-model:open` által használt láthatósági állapot.                      |
| `title`          | `string`                 | -                      | Az értesítés rövid címe.                                                  |
| `description`    | `string`                 | -                      | Az értesítés kiegészítő szövege.                                          |
| `variant`        | `BoToastVariant`         | `default`              | `default`, `primary`, `success`, `warning` vagy `destructive`.            |
| `duration`       | `number`                 | `10000`                | Az automatikus bezárás késleltetése ezredmásodpercben; a `0` kikapcsolja. |
| `closable`       | `boolean`                | `true`                 | Megjelenjen-e bezárás gomb.                                               |
| `closeAriaLabel` | `string`                 | `Close notification`   | A bezárás gomb akadálymentes címkéje.                                     |
| `role`           | `HTMLAttributes['role']` | `status`               | Az értesítés akadálymentességi szerepköre.                                |

### `BoToast` események és slotok {#botoast-events-and-slots}

| Név           | Típus     | Leírás                                                      |
| ------------- | --------- | ----------------------------------------------------------- |
| `update:open` | `boolean` | A komponens a láthatóság változásakor bocsátja ki.          |
| `close`       | -         | A komponens automatikus vagy kézi bezárás után bocsátja ki. |
| `default`     | slot      | Lecseréli a generált címet és leírást.                      |

### `BoToastViewport` propok és slotok {#botoastviewport-props-and-slots}

| Prop       | Típus             | Alapértelmezett | Leírás                                                  |
| ---------- | ----------------- | --------------- | ------------------------------------------------------- |
| `position` | `BoToastPosition` | `top-right`     | Az ebben a nézetablakban renderelt várólista pozíciója. |
| `label`    | `string`          | `Notifications` | Az élő régió akadálymentes címkéje.                     |
| `default`  | slot              | -               | További tartalom a nézetablakon belül.                  |

### `ToastOptions` {#toastoptions}

A `useToast().show` az `id`, a `dataTestId` és az `open` kivételével minden `BoToast` beállítást elfogad, valamint a `position` beállítást is.

| Mező             | Típus                    | Alapértelmezett      | Leírás                                                     |
| ---------------- | ------------------------ | -------------------- | ---------------------------------------------------------- |
| `title`          | `string`                 | -                    | Az értesítés rövid címe.                                   |
| `description`    | `string`                 | -                    | Az értesítés kiegészítő szövege.                           |
| `variant`        | `BoToastVariant`         | `default`            | Az értesítés stílusa.                                      |
| `duration`       | `number`                 | `10000`              | Az automatikus elvetés késleltetése ezredmásodpercben.     |
| `closable`       | `boolean`                | `true`               | Rendelkezik-e a renderelt toast értesítés bezárás gombbal. |
| `closeAriaLabel` | `string`                 | `Close notification` | A bezárás akadálymentes címkéje.                           |
| `role`           | `HTMLAttributes['role']` | `status`             | Az értesítés szerepköre.                                   |
| `position`       | `BoToastPosition`        | `top-right`          | A toast értesítést renderelő nézetablak.                   |

### `useToast()` {#usetoast}

| Metódus / érték | Típus                                    | Leírás                                                               |
| --------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| `toasts`        | `Readonly<Ref<readonly ToastMessage[]>>` | Csak olvasható közös várólista.                                      |
| `show`          | `(options: ToastOptions) => string`      | Hozzáad egy toast értesítést, és visszaadja a generált azonosítóját. |
| `dismiss`       | `(id: string) => void`                   | Azonosító alapján eltávolít egy várólistán lévő toast értesítést.    |
| `clear`         | `() => void`                             | Eltávolít minden várólistán lévő toast értesítést.                   |

### `ToastMessage` {#toastmessage}

| Mező              | Típus          | Leírás                                            |
| ----------------- | -------------- | ------------------------------------------------- |
| `id`              | `string`       | A `show` által visszaadott generált azonosító.    |
| Toast beállítások | `ToastOptions` | Az értesítés rendereléséhez használt beállítások. |
