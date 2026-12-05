---
title: Aspect Ratio
description: Elrendezési tároló, amely megőrzi a megadott szélesség–magasság arányt.
category: layout
tags:
  - aspect-ratio
  - layout
  - responsive
outline: deep
---

<script setup lang="ts">
import { BoAspectRatio } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-aspect-ratio :ratio="16 / 9">
  <div class="flex h-full items-center justify-center bg-bo-muted">
    16:9 content
  </div>
</bo-aspect-ratio>`;
const squareExample = `<bo-aspect-ratio :ratio="1">
  <img class="h-full w-full object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
</bo-aspect-ratio>`;
</script>

# Aspect Ratio

A `bo-aspect-ratio` a megfelelő képarány alkalmazásával már a tartalom megjelenítése előtt helyet foglal az alapértelmezett slotja számára.

## Alapvető használat {#basic-usage}

Adjon meg egy numerikus `ratio` értéket, például `16 / 9` vagy `1`, és helyezze a tartalmat az alapértelmezett slotba. Az alapértelmezett arány körülbelül `16:9`.

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-lg">
    <bo-aspect-ratio :ratio="16 / 9">
      <div class="flex h-full items-center justify-center bg-bo-muted">
        16:9 content
      </div>
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

<ExampleFrame :code="squareExample">
  <div class="w-full max-w-sm">
    <bo-aspect-ratio :ratio="1">
      <img class="h-full w-full rounded-md object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

A burkoló elem önmagában nem ad hozzá akadálymentes nevet. Ha az aránytartó tároló jelentéssel bíró régiót képvisel, használja a `role` propot, és a régiót a környező tartalommal vagy a benne lévő tartalom megfelelő ARIA-attribútumaival nevezze meg.

## API-referencia {#api-reference}

### Propok {#props}

| Prop         | Típus                    | Alapértelmezett        | Leírás                                     |
| ------------ | ------------------------ | ---------------------- | ------------------------------------------ |
| `id`         | `string`                 | Automatikusan generált | A külső burkoló elem azonosítója.          |
| `dataTestId` | `string`                 | Automatikusan generált | A külső burkoló elem teszt azonosítója.    |
| `ratio`      | `number`                 | `1.777778`             | A szélesség és a magasság hányadosa.       |
| `role`       | `HTMLAttributes['role']` | -                      | A burkoló elem opcionális ARIA-szerepköre. |

### Slotok {#slots}

| Név       | Leírás                               |
| --------- | ------------------------------------ |
| `default` | Az arány által korlátozott tartalom. |
