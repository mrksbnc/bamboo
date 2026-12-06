---
title: Collapsible
description: Egyetlen tartalomterület megjelenítése és elrejtése.
category: navigation
tags: [collapsible, disclosure]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCollapsible } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const customOpen = ref(false);
const basicExample = `<bo-collapsible v-model:open="open" label="Account details">
  <p>Additional account information.</p>
</bo-collapsible>`;
const customExample = `<bo-collapsible v-model:open="customOpen">
  <template #trigger>Advanced settings</template>
  <p>Optional settings.</p>
</bo-collapsible>`;
</script>

# Collapsible

A `bo-collapsible` komponenst egyetlen, önálló kinyitható területhez használd. Több elemből álló gyűjteményhez az [`Accordion`](./accordion) komponenst használd.

## Alapvető használat {#basic-usage}

<ExampleFrame align="start" :code="basicExample">
  <bo-collapsible v-model:open="open" label="Account details">
    <p>Additional account information.</p>
  </bo-collapsible>
</ExampleFrame>

## Egyéni kiváltó elem {#custom-trigger}

Az alapértelmezett címkét a `trigger` slottal cserélheted le. A nyitás és a zárás megakadályozásához használd a `disabled` propot.

<ExampleFrame align="start" :code="customExample">
  <bo-collapsible v-model:open="customOpen">
    <template #trigger>Advanced settings</template>
    <p>Optional settings.</p>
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
