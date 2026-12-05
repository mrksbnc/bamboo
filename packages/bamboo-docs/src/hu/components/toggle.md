---
title: Toggle
description: Egyetlen lenyomott vagy fel nem nyomott állapotú művelet megjelenítése.
category: form
tags:
  - toggle
  - pressed
  - keyboard
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoToggle } from '@mrksbnc/bamboo-vue';

const pressed = ref(false);
const keyboardPressed = ref(false);

const basicExample = `<div class="grid justify-items-start gap-2">
  <bo-toggle v-model="pressed">Notifications</bo-toggle>
  <span class="text-sm text-bo-muted-foreground">{{ pressed ? 'Pressed' : 'Not pressed' }}</span>
</div>`;

const variantsExample = `<div class="flex flex-wrap gap-2">
  <bo-toggle variant="default">Default</bo-toggle>
  <bo-toggle variant="outline">Outline</bo-toggle>
</div>`;

const sizesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-toggle size="sm" variant="outline" aria-label="Bold (small)">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
  <bo-toggle size="default" variant="outline" aria-label="Bold">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
  <bo-toggle size="lg" variant="outline" aria-label="Bold (large)">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
</div>`;

const statesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-toggle disabled>Disabled</bo-toggle>
  <bo-toggle default-value>Initially pressed</bo-toggle>
  <bo-toggle :model-value="true">Pressed by the parent</bo-toggle>
</div>`;

const labelExample = `<div class="flex flex-wrap gap-2">
  <bo-toggle label="Label prop" />
  <bo-toggle>Default slot content</bo-toggle>
</div>`;

const keyboardExample = `<div class="grid justify-items-start gap-2">
  <bo-toggle v-model="keyboardPressed">Keyboard toggle</bo-toggle>
  <span class="text-sm text-bo-muted-foreground">{{ keyboardPressed ? 'On' : 'Off' }}</span>
</div>`;
</script>

# Toggle

A `bo-toggle` komponenst egyetlen, visszafordítható, be- és kikapcsolt állapottal rendelkező művelethez használja, például egy formázási beállításhoz vagy egy megjelenítési módhoz. Ha több váltógomb egyetlen kijelölésen osztozik, használja a [Toggle Group](./toggle-group) komponenst.

## Alapvető használat {#basic-usage}

A lenyomott állapotot a `v-model` direktívával kötheti. A váltógomb kibocsátja az `update:modelValue` eseményt, amikor a felhasználó aktiválja.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-start gap-2">
    <bo-toggle v-model="pressed">Notifications</bo-toggle>
    <span class="text-sm text-bo-muted-foreground">{{ pressed ? 'Pressed' : 'Not pressed' }}</span>
  </div>
</ExampleFrame>

## Változatok {#variants}

A `default` változatnak nincs szegélye. Az `outline` változat szegéllyel és enyhe árnyékkal rendelkezik. Lenyomott állapotban mindkettő a kiemelő háttérszínt használja.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-2">
    <bo-toggle variant="default">Default</bo-toggle>
    <bo-toggle variant="outline">Outline</bo-toggle>
  </div>
</ExampleFrame>

## Méretek {#sizes}

A méretek: `sm` (32 px), `default` (36 px) és `lg` (40 px). A csak ikont tartalmazó váltógomb négyzet alakú.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-toggle size="sm" variant="outline" aria-label="Bold (small)">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
    <bo-toggle size="default" variant="outline" aria-label="Bold">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
    <bo-toggle size="lg" variant="outline" aria-label="Bold (large)">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
  </div>
</ExampleFrame>

## Állapotok {#states}

Az aktiválás megakadályozásához használja a `disabled` propot. Ha egy nem vezérelt váltógombot lenyomott állapotban szeretne indítani, használja a `defaultValue` propot. Ha átadja a `modelValue` értékét, akár `v-model`, akár egyirányú `:model-value` kötéssel, az állapot a szülőkomponenshez tartozik, a váltógomb pedig csak kibocsátja az `update:modelValue` eseményt.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-toggle disabled>Disabled</bo-toggle>
    <bo-toggle default-value>Initially pressed</bo-toggle>
    <bo-toggle :model-value="true">Pressed by the parent</bo-toggle>
  </div>
</ExampleFrame>

## Címke és alapértelmezett slot {#label-and-default-slot}

Egyszerű szöveghez használja a `label` propot. Ha elhagyja az alapértelmezett slotot, a váltógomb a `label` értékét jeleníti meg.

<ExampleFrame :code="labelExample">
  <div class="flex flex-wrap gap-2">
    <bo-toggle label="Label prop" />
    <bo-toggle>Default slot content</bo-toggle>
  </div>
</ExampleFrame>

## Billentyűzetes viselkedés {#keyboard-behavior}

A váltógomb `aria-pressed="true"` vagy `aria-pressed="false"`, valamint `data-state="on"` vagy `data-state="off"` attribútumot jelenít meg. Kattintás, valamint az <kbd>Enter</kbd> és a <kbd>Szóköz</kbd> billentyű váltja az állapotot. A letiltott váltógomb mindhármat figyelmen kívül hagyja.

<ExampleFrame :code="keyboardExample">
  <div class="grid justify-items-start gap-2">
    <bo-toggle v-model="keyboardPressed">Keyboard toggle</bo-toggle>
    <span class="text-sm text-bo-muted-foreground">{{ keyboardPressed ? 'On' : 'Off' }}</span>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

Az alapértelmezett szerepkör `button`. Ha nem állítja be az `ariaLabel` propot, a váltógomb a `label` értékét használja akadálymentes névként. Ha a váltógomb csak ikont tartalmaz, állítsa be az `ariaLabel` vagy az `ariaLabelledBy` propot.

## Használati irányelvek {#usage-guidance}

- Váltógombot csak akkor használjon, ha a műveletnek tartós be- és kikapcsolt állapota van.
- A címke a beállítást nevezze meg, ne a megvalósítást.
- Használja a `v-model` direktívát, ha az állapot a felület más részeit is befolyásolja.
- Kölcsönösen kizáró választási lehetőségekhez ne használjon váltógombot. Ilyenkor váltógombcsoportot vagy gombcsoportot használjon.

## API-referencia {#api-reference}

### Propok {#props}

| Prop             | Típus                               | Alapértelmezett        | Leírás                                                                           |
| ---------------- | ----------------------------------- | ---------------------- | -------------------------------------------------------------------------------- |
| `id`             | `string`                            | Automatikusan generált | A váltógomb azonosítója.                                                         |
| `dataTestId`     | `string`                            | Automatikusan generált | A váltógomb teszt azonosítója.                                                   |
| `modelValue`     | `boolean`                           | -                      | A lenyomott állapot. Ha átadja, az állapot a szülőkomponenshez tartozik.         |
| `defaultValue`   | `boolean`                           | `false`                | A kezdeti lenyomott állapot, ha nem adja át a `modelValue` értékét.              |
| `disabled`       | `boolean`                           | `false`                | Ha `true`, a váltógomb figyelmen kívül hagyja a kattintásokat és a billentyűket. |
| `variant`        | `BoToggleVariant`                   | `default`              | A felület: `default` vagy `outline`.                                             |
| `size`           | `BoToggleSize`                      | `default`              | A méret: `sm`, `default` vagy `lg`.                                              |
| `label`          | `string`                            | -                      | Az alapértelmezett slot elhagyásakor megjelenő szöveg.                           |
| `ariaLabel`      | `HTMLAttributes['aria-label']`      | -                      | Az akadálymentes név. Felülírja a `label` értékét.                               |
| `ariaLabelledBy` | `HTMLAttributes['aria-labelledby']` | -                      | A váltógombot megnevező elem azonosítója.                                        |
| `role`           | `HTMLAttributes['role']`            | `button`               | Az ARIA-szerepkör.                                                               |

### Események {#events}

| Esemény             | Adat      | Leírás                                           |
| ------------------- | --------- | ------------------------------------------------ |
| `update:modelValue` | `boolean` | A lenyomott állapot megváltozásakor bocsátja ki. |

A natív gombeseményekre is feliratkozhat, például a `click`, a `focus`, a `blur` és a `keydown` eseményre.

### Slotok {#slots}

| Név       | Leírás                                                |
| --------- | ----------------------------------------------------- |
| `default` | A váltógomb tartalma. Helyettesíti a `label` értékét. |
