---
title: Drawer
description: Kapcsolódó tartalom megjelenítése a képernyő széléről becsúszó panelen.
category: overlay
tags: [drawer, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDrawer, BoDrawerViewport, useDrawer } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const leftOpen = ref(false);
const { show, clear } = useDrawer();
const example = `<bo-button @click="open = true">Open drawer</bo-button>
<bo-drawer v-model:open="open" title="Project details" description="Review the current project.">
  <p>Drawer body content.</p>
  <template #footer>
    <bo-button @click="open = false">Done</bo-button>
  </template>
</bo-drawer>`;
const leftExample = `<bo-button variant="secondary" @click="leftOpen = true">Open left drawer</bo-button>
<bo-drawer v-model:open="leftOpen" side="left" size="sm" title="Navigation">
  <p>Navigation links.</p>
</bo-drawer>`;
const managedExample = `<div class="flex flex-wrap gap-2">
  <bo-button
    @click="
      show({ title: 'Managed drawer', description: 'Opened from the shared composable.' })
    "
  >
    Open managed drawer
  </bo-button>
  <bo-button kind="outline" @click="clear">Clear drawers</bo-button>
</div>
<bo-drawer-viewport />`;
</script>

# Drawer

A `bo-drawer` részleteket, rövid űrlapot vagy műveleteket jelenít meg egy panelen, amely a képernyő egyik széléről csúszik be. Alapértelmezés szerint alulról csúszik fel, fogantyúsávot jelenít meg, és a felső sarkai lekerekítettek. Amíg nyitva van, zárolja az oldal görgetését, a billentyűzetfókuszt a panelen belül tartja, és az Esc billentyű lenyomására bezárul. Bezáráskor a fókusz visszakerül az őt megnyitó elemre.

## Használat {#usage}

A fiókpanelt a `v-model:open` kötéssel vezérelheti. A `title` és a `description` prop a fejlécet rendereli, az alapértelmezett slot a törzs, a `footer` slot pedig a műveleteket tartalmazza.

<ExampleFrame :code="example">
  <bo-button @click="open = true">Open drawer</bo-button>
  <bo-drawer v-model:open="open" title="Project details" description="Review the current project.">
    <p>Drawer body content.</p>
    <template #footer>
      <bo-button @click="open = false">Done</bo-button>
    </template>
  </bo-drawer>
</ExampleFrame>

## Oldal és méret {#side-and-size}

A `side` prop értéke `top`, `bottom`, `left` vagy `right` lehet. A felső és az alsó fiókpanel a képernyő teljes szélességét kitölti, magassága pedig legfeljebb a képernyő magasságának 80%-a. A bal és a jobb oldali fiókpanel kitölti a képernyő magasságát; maximális szélességüket az `sm` törésponttól felfelé a `size` prop határozza meg: az `sm` 320 px, a `default` 384 px, az `lg` 512 px, a `full` pedig kitölti a képernyőt.

<ExampleFrame :code="leftExample">
  <bo-button variant="secondary" @click="leftOpen = true">Open left drawer</bo-button>
  <bo-drawer v-model:open="leftOpen" side="left" size="sm" title="Navigation">
    <p>Navigation links.</p>
  </bo-drawer>
</ExampleFrame>

## Közös fiókpanel-állapot {#shared-drawer-state}

Ha egy olyan komponensnek kell megnyitnia a fiókpanelt, amelyhez nem tartozik a fiókpanel sablonja, használja a `useDrawer` composable-t. A `bo-drawer-viewport` komponenst egyszer csatolja az alkalmazáskeretben. A `show` függvény a fiókpanel propjait és egy opcionális `content` komponenst fogad, és visszaadja az új fiókpanel azonosítóját.

<ExampleFrame :code="managedExample">
  <div class="flex flex-wrap gap-2">
    <bo-button @click="show({ title: 'Managed drawer', description: 'Opened from the shared composable.' })">Open managed drawer</bo-button>
    <bo-button kind="outline" @click="clear">Clear drawers</bo-button>
  </div>
  <bo-drawer-viewport />
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A panel `role="dialog"` és `aria-modal="true"` attribútummal rendelkezik. Ha beállítja a `title` vagy a `description` propot, a panel az `aria-labelledby` és az `aria-describedby` attribútummal hivatkozik rájuk.
- A Tab és a Shift+Tab körkörösen végighalad a panelen belüli fókuszálható elemeken.
- A fogantyúsáv dekoratív, és rejtve marad a kisegítő technológiák elől. A fiókpanel nem támogatja a húzási kézmozdulatokat, ezért tartsa meg a bezárás gombot vagy a bezárás más módját.

## API {#api}

### Propok {#props}

| Prop              | Típus                                | Alapértelmezett        | Leírás                                                                                                        |
| ----------------- | ------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatikusan generált | A fiókpanel azonosítója.                                                                                      |
| `dataTestId`      | `string`                             | Automatikusan generált | A fiókpanel `data-testid` attribútuma.                                                                        |
| `open`            | `boolean`                            | `false`                | Ha `true`, a fiókpanel nyitva van. A `v-model:open` kötéssel használja.                                       |
| `title`           | `string`                             | -                      | A generált fejlécben megjelenő cím.                                                                           |
| `description`     | `string`                             | -                      | A cím alatt megjelenő leírás.                                                                                 |
| `side`            | `top \| bottom \| left \| right`     | `bottom`               | A képernyő széle, amelyről a fiókpanel becsúszik.                                                             |
| `size`            | `sm \| default \| lg \| full`        | `default`              | A bal vagy a jobb oldali fiókpanel maximális szélessége. A felső és az alsó fiókpanel figyelmen kívül hagyja. |
| `closeOnBackdrop` | `boolean`                            | `true`                 | Ha `true`, a háttérre kattintva bezárul a fiókpanel.                                                          |
| `closeOnEscape`   | `boolean`                            | `true`                 | Ha `true`, az Esc billentyű lenyomására bezárul a fiókpanel.                                                  |
| `showClose`       | `boolean`                            | `true`                 | Ha `true`, a fiókpanel jobb felső sarkában bezárás gomb jelenik meg.                                          |
| `closeAriaLabel`  | `string`                             | `Close`                | A bezárás gomb akadálymentes neve.                                                                            |
| `role`            | `HTMLAttributes['role']`             | `dialog`               | A panel ARIA-szerepköre.                                                                                      |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                      | A panel akadálymentes neve, ha nincs látható cím, amely címkézné.                                             |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                      | A panelt címkéző elem azonosítója. Felülírja a generált cím azonosítóját.                                     |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                      | A panelt leíró elem azonosítója. Felülírja a generált leírás azonosítóját.                                    |

### Események {#events}

| Esemény       | Adat      | Leírás                                           |
| ------------- | --------- | ------------------------------------------------ |
| `update:open` | `boolean` | A fiókpanel nyitáskor vagy záráskor bocsátja ki. |
| `close`       | -         | A fiókpanel bezáráskor bocsátja ki.              |

### Slotok {#slots}

| Név       | Leírás                                        |
| --------- | --------------------------------------------- |
| `default` | A fiókpanel törzse.                           |
| `header`  | A generált címet helyettesítő tartalom.       |
| `footer`  | A lábléc tartalma, általában a műveletgombok. |
