---
title: Marker
description: Kis pont, amely állapotot jelez egy címke mellett.
category: feedback
tags:
  - marker
  - status
  - indicator
outline: deep
---

<script setup lang="ts">
import { BoMarker } from '@mrksbnc/bamboo-vue';

const variants = ['default', 'primary', 'secondary', 'success', 'warning', 'destructive'] as const;

const basicExample = `<span class="flex items-center gap-2 text-sm">
  <bo-marker variant="success" />
  All systems operational
</span>`;

const variantsExample = `<span v-for="variant in variants" :key="variant" class="flex items-center gap-2 text-sm">
  <bo-marker :variant="variant" />
  {{ variant }}
</span>`;

const labelExample = `<span class="flex items-center gap-2 text-sm">
  <bo-marker variant="destructive" role="img" aria-label="Offline" />
  mail.example.com
</span>`;
</script>

# Marker

A `bo-marker` komponenssel állapotjelző pontot adhatsz egy címkéhez, egy listasorhoz vagy egy gombhoz. A markernek nincs saját szövege, ezért olyan szöveg mellett használd, amely ugyanazt fejezi ki.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <span class="flex items-center gap-2 text-sm">
    <bo-marker variant="success" />
    All systems operational
  </span>
</ExampleFrame>

## Változatok {#variants}

A `variant` propot az állapot jelentése szerint állítsd be, ne a kívánt szín szerint.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-6">
    <span v-for="variant in variants" :key="variant" class="flex items-center gap-2 text-sm">
      <bo-marker :variant="variant" />
      {{ variant }}
    </span>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

A szín önmagában nem mindenki számára jelzi az állapotot. Ha a marker melletti szöveg nem nevezi meg az állapotot, állítsd be a `role="img"` és az `aria-label` attribútumot:

<ExampleFrame :code="labelExample">
  <span class="flex items-center gap-2 text-sm">
    <bo-marker variant="destructive" role="img" aria-label="Offline" />
    mail.example.com
  </span>
</ExampleFrame>

Ha nincs `role` attribútum, a kisegítő technológiák figyelmen kívül hagyják a markert.

## API-referencia {#api-reference}

### Propok {#props}

| Prop         | Típus                          | Alapértelmezett        | Leírás                                                                             |
| ------------ | ------------------------------ | ---------------------- | ---------------------------------------------------------------------------------- |
| `id`         | `string`                       | Automatikusan generált | Az elem azonosítója.                                                               |
| `dataTestId` | `string`                       | Automatikusan generált | Teszt azonosító attribútum.                                                        |
| `variant`    | `BoMarkerVariant`              | `default`              | `default`, `primary`, `secondary`, `success`, `warning` vagy `destructive`.        |
| `role`       | `HTMLAttributes['role']`       | -                      | A pont szerepköre. Állítsd `img` értékre, ha a pont önmagában is jelentést hordoz. |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                      | Akadálymentes név. A `role` attribútummal együtt használd.                         |

A markernek nincsenek slotjai, és nem bocsát ki eseményeket.
