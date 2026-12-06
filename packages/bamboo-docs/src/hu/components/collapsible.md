---
title: Collapsible
description: Egyetlen tartalomterület megjelenítése és elrejtése.
category: navigation
tags: [collapsible, disclosure]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCollapsible, BoIcon } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const customOpen = ref(false);

const basicExample = `<bo-collapsible v-model:open="open" label="Shipping details">
  <p>Orders ship within two business days.</p>
</bo-collapsible>`;
const customExample = `<bo-collapsible v-model:open="customOpen">
  <template #trigger>
    <span class="flex items-center gap-2">
      <bo-icon icon="settings" size="sm" aria-hidden="true" />
      Advanced settings
    </span>
  </template>
  <p>Optional settings.</p>
</bo-collapsible>`;
const disabledExample = `<bo-collapsible label="Billing history" disabled>
  <p>Billing history is available after the first invoice.</p>
</bo-collapsible>`;
</script>

# Collapsible

A `bo-collapsible` komponenst egyetlen, önálló kinyitható területhez használd. Több elemből álló gyűjteményhez az [Accordion](./accordion) komponenst használd.

## Alapvető használat {#basic-usage}

Kösd a `v-model:open` direktívát a nyitott állapothoz, és a `label` proppal add meg a kiváltó elem szövegét. A nyíl ikon megfordul, amikor a tartalom kinyílik.

<ExampleFrame align="start" :code="basicExample">
  <bo-collapsible v-model:open="open" label="Shipping details">
    <p>Orders ship within two business days.</p>
  </bo-collapsible>
</ExampleFrame>

## Egyéni kiváltó elem {#custom-trigger}

Az alapértelmezett címkét a `trigger` slottal cserélheted le, például ha ikont szeretnél hozzáadni. A nyíl ikon megmarad. A slot a kiváltó gombon belül jelenik meg, ezért ne tegyél bele hivatkozást vagy másik gombot.

<ExampleFrame align="start" :code="customExample">
  <bo-collapsible v-model:open="customOpen">
    <template #trigger>
      <span class="flex items-center gap-2">
        <bo-icon icon="settings" size="sm" aria-hidden="true" />
        Advanced settings
      </span>
    </template>
    <p>Optional settings.</p>
  </bo-collapsible>
</ExampleFrame>

## Letiltott állapot {#disabled}

Ha meg szeretnéd akadályozni a nyitást és a zárást, állítsd be a `disabled` propot. A kiváltó elem halványabban jelenik meg, a kurzor jelzi, hogy a művelet nem engedélyezett, a tartalom pedig megtartja az aktuális állapotát.

<ExampleFrame align="start" :code="disabledExample">
  <bo-collapsible label="Billing history" disabled>
    <p>Billing history is available after the first invoice.</p>
  </bo-collapsible>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A kiváltó elem egy `aria-expanded` és `aria-controls` attribútummal ellátott gomb. Az <kbd>Enter</kbd> és a <kbd>Szóköz</kbd> billentyű nyitja és zárd.
- A zárt tartalmat `display: none` rejti el, így nem kerülhet fókuszba.
- A tartalom név nélküli `role="region"` szerepkört kap. Rövid tartalomnál állítsd be a `role="group"` értéket, hogy a tartalom ne váljon tájékozódási ponttá (landmark).

## API-referencia {#api-reference}

| Prop / esemény / slot | Típus     | Alapértelmezett        | Leírás                                               |
| --------------------- | --------- | ---------------------- | ---------------------------------------------------- |
| `id` / `dataTestId`   | `string`  | Automatikusan generált | A gyökérelem attribútumai.                           |
| `open`                | `boolean` | `false`                | A `v-model:open` által használt láthatósági állapot. |
| `label`               | `string`  | -                      | A kiváltó elem alapértelmezett szövege.              |
| `disabled`            | `boolean` | `false`                | Megakadályozza a nyitást és a zárást.                |
| `role` / `ariaLabel`  | `string`  | `region` / -           | A tartalom és a kiváltó elem szemantikája.           |
| `update:open`         | esemény   | -                      | A komponens a láthatóság változásakor bocsátja ki.   |
| `trigger`             | slot      | -                      | A kiváltó elem egyéni tartalma.                      |
| `default`             | slot      | -                      | A kinyitható tartalom.                               |
