---
title: Alert
description: Kompakt, környezetfüggő visszajelző üzenetek súlyossági változatokkal.
category: feedback
tags:
  - alert
  - feedback
  - notification
  - status
outline: deep
---

<script setup lang="ts">
import { BoAlert, BoAlertContainer, BoButton, useAlert } from '@mrksbnc/bamboo-vue';

const alertPositions = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const;

const basicExample = `<bo-alert title="Heads up" description="Something you should know about." />`;

const variantsExample = `<bo-alert variant="default" title="Default" description="A neutral message." />
<bo-alert variant="primary" title="Primary" description="An informational message." />
<bo-alert variant="warning" title="Warning" description="Proceed with care." />
<bo-alert variant="destructive" title="Destructive" description="Something went wrong." />`;

const slotsExample = `<bo-alert variant="primary" title="Custom content">
  <span class="block">A paragraph with <a class="underline" href="#">a link</a>.</span>
</bo-alert>`;

const customIconExample = `<bo-alert
  variant="primary"
  title="Custom icon"
  description="The default variant icon is replaced."
  icon="fa_solid_circle_check"
/>`;

const dispatchExample = `const { show } = useAlert();

<bo-button kind="outline" @click="show({ position: 'top-left', title: 'Top left', description: 'Your changes were saved.' })">
  Show top-left notification
</bo-button>
<BoAlertContainer position="top-left" />`;

const { show } = useAlert();
</script>

# Alert

A `bo-alert` komponens kompakt elrendezésben jelenít meg környezetfüggő visszajelzést súlyossági változatokkal, opcionális ikonokkal, valamint akadálymentes `alert` vagy `status` szerepkörrel.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-alert title="Heads up" description="Something you should know about." />
</ExampleFrame>

## Változatok {#variants}

Az üzenet súlyosságát a `variant` proppal jelezheti:

<ExampleFrame :code="variantsExample">
  <div class="flex w-full flex-col gap-2">
    <bo-alert variant="default" title="Default" description="A neutral message." />
    <bo-alert variant="primary" title="Primary" description="An informational message." />
    <bo-alert variant="warning" title="Warning" description="Proceed with care." />
    <bo-alert variant="destructive" title="Destructive" description="Something went wrong." />
  </div>
</ExampleFrame>

## Ikonok és slotok {#icons-and-slots}

Ha egy változathoz tartozik ikon, az alapértelmezés szerint megjelenik. Az ikon elrejtéséhez állítsa be a `:show-icon="false"` attribútumot, a felülírásához pedig adja meg az `icon` propot. Az alapértelmezett slot a generált címet és leírást egyéni markuppal helyettesíti.

<ExampleFrame :code="slotsExample">
  <bo-alert variant="primary">
    <strong class="font-medium">Custom content</strong>
    <span class="block">A paragraph with <a class="underline" href="#">a link</a>.</span>
  </bo-alert>
</ExampleFrame>

<ExampleFrame :code="customIconExample">
  <bo-alert
    variant="primary"
    title="Custom icon"
    description="The default variant icon is replaced."
    icon="fa_solid_circle_check"
  />
</ExampleFrame>

## Értesítések küldése {#dispatching-notifications}

Minden támogatni kívánt pozícióhoz csatoljon egy `BoAlertContainer` komponenst, és ideiglenes értesítés küldéséhez bármely komponensből használja a `useAlert()` függvényt. Az egyes értesítések célpozíciója lehet `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center` vagy `bottom-right`:

<ExampleFrame :code="dispatchExample">
  <div class="grid w-full gap-2 sm:grid-cols-2">
    <bo-button
      v-for="position in alertPositions"
      :key="position"
      kind="outline"
      @click="show({ position, title: position, description: 'Your changes were saved.', variant: 'primary' })"
    >
      Show {{ position }}
    </bo-button>
  </div>
  <BoAlertContainer v-for="position in alertPositions" :key="position" :position="position" />
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Az alapértelmezett szerepkör `alert`, amely megszakítja a kisegítő technológiák aktuális felolvasását. A várakozni tudó üzenetekhez állítsa be a `role="status"` attribútumot.
- A `BoAlertContainer` egy udvarias (polite) élő régió, amelynek neve „Notifications”.
- A változat ikonja dekoratív. A súlyosságot a címben vagy a leírásban nevezze meg, mert a szín és az ikon önmagában nem jut el mindenkihez.

## API-referencia {#api-reference}

### Propok {#props}

| Prop          | Típus                    | Alapértelmezett        | Leírás                                                                     |
| ------------- | ------------------------ | ---------------------- | -------------------------------------------------------------------------- |
| `id`          | `string`                 | Automatikusan generált | Az elem azonosítója.                                                       |
| `dataTestId`  | `string`                 | Automatikusan generált | Az elem teszt azonosítója.                                                 |
| `variant`     | `BoAlertVariant`         | `'default'`            | A változat: `default`, `primary`, `success`, `warning` vagy `destructive`. |
| `title`       | `string`                 | -                      | A figyelmeztetés címe.                                                     |
| `description` | `string`                 | -                      | A leírás tartalma.                                                         |
| `showIcon`    | `boolean`                | `true`                 | Megjelenjen-e a változat ikonja.                                           |
| `icon`        | `Icon`                   | -                      | A megjelenítendő ikon. Felülírja a változat ikonját.                       |
| `role`        | `HTMLAttributes['role']` | `'alert'`              | Az elem ARIA-szerepköre.                                                   |

### Slotok {#slots}

| Név       | Leírás                                 |
| --------- | -------------------------------------- |
| `default` | Lecseréli a generált címet és leírást. |
