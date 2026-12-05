---
title: Alert Dialog
description: A felhasználó megszakítása egy fontos, választ igénylő döntéssel.
category: overlay
tags: [alert-dialog, dialog, confirmation, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton, BoIcon } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const result = ref('No decision yet');
const destructiveOpen = ref(false);
const example = `<div class="flex items-center gap-3">
  <bo-button kind="outline" @click="open = true">Show dialog</bo-button>
  <bo-alert-dialog
    v-model:open="open"
    title="Are you absolutely sure?"
    description="This action cannot be undone. This will permanently delete your account."
    @confirm="result = 'Confirmed'"
    @cancel="result = 'Canceled'"
  />
  <span>{{ result }}</span>
</div>`;
const smallOpen = ref(false);
const smallExample = `<bo-button kind="outline" @click="smallOpen = true">Connect accessory</bo-button>
<bo-alert-dialog
  v-model:open="smallOpen"
  size="sm"
  title="Connect the accessory?"
  description="The accessory can then read the battery level."
  confirm-text="Connect"
/>`;
const mediaOpen = ref(false);
const mediaExample = `<bo-button kind="outline" @click="mediaOpen = true">Share project</bo-button>
<bo-alert-dialog
  v-model:open="mediaOpen"
  title="Share this project?"
  description="Anyone with the link can view the project and make changes."
  confirm-text="Share"
>
  <template #media><bo-icon icon="share" aria-hidden="true" /></template>
</bo-alert-dialog>`;
const destructiveExample = `<bo-button variant="destructive" @click="destructiveOpen = true">Delete project</bo-button>
<bo-alert-dialog
  v-model:open="destructiveOpen"
  variant="destructive"
  title="Delete this project?"
  description="All boards and documents in the project are removed permanently."
  confirm-text="Delete project"
/>`;
</script>

# Alert Dialog

A `bo-alert-dialog` arra kéri a felhasználót, hogy erősítsen meg vagy szakítson meg egy fontos műveletet, például adatok törlését. A [`bo-dialog`](./dialog) komponenssel ellentétben nem zárul be, ha a felhasználó a háttérre kattint, és alapértelmezés szerint az Esc billentyűre sem, így a felhasználónak választania kell egy műveletet. Amíg nyitva van, zárolja az oldal görgetését, és a billentyűzetfókuszt a panelen belül tartja. Bezáráskor a fókusz visszakerül az őt megnyitó elemre.

## Használat {#usage}

A figyelmeztető párbeszédablakot a `v-model:open` kötéssel vezérelheti. A lábléc mindig megjelenít egy megerősítő gombot, és – hacsak nem állítja a `showCancel` propot `false` értékre – egy mégse gombot is. Mindkét gomb bezárja a párbeszédablakot; a választásra a `confirm` és a `cancel` esemény figyelésével reagálhat.

<ExampleFrame :code="example">
  <div class="flex items-center gap-3">
    <bo-button kind="outline" @click="open = true">Show dialog</bo-button>
    <bo-alert-dialog
      v-model:open="open"
      title="Are you absolutely sure?"
      description="This action cannot be undone. This will permanently delete your account."
      @confirm="result = 'Confirmed'"
      @cancel="result = 'Canceled'"
    />
    <span>{{ result }}</span>
  </div>
</ExampleFrame>

## Destruktív műveletek {#destructive-actions}

Ha a művelet adatokat semmisít meg, állítsa be a `variant="destructive"` értéket. A cím és a megerősítő gomb ekkor a destruktív színt használja.

<ExampleFrame :code="destructiveExample">
  <bo-button variant="destructive" @click="destructiveOpen = true">Delete project</bo-button>
  <bo-alert-dialog
    v-model:open="destructiveOpen"
    variant="destructive"
    title="Delete this project?"
    description="All boards and documents in the project are removed permanently."
    confirm-text="Delete project"
  />
</ExampleFrame>

## Kis méret {#small-size}

Rövid kérdéshez állítsa be a `size="sm"` értéket. A panel ekkor keskenyebb, a szöveg középre igazított, és mindkét gomb azonos szélességű.

<ExampleFrame :code="smallExample">
  <bo-button kind="outline" @click="smallOpen = true">Connect accessory</bo-button>
  <bo-alert-dialog
    v-model:open="smallOpen"
    size="sm"
    title="Connect the accessory?"
    description="The accessory can then read the battery level."
    confirm-text="Connect"
  />
</ExampleFrame>

## Média {#media}

Ikonhoz vagy képhez használja a `media` slotot. A tartalma a szöveg mellett jelenik meg, keskeny képernyőn és kis méretben pedig a szöveg fölött.

<ExampleFrame :code="mediaExample">
  <bo-button kind="outline" @click="mediaOpen = true">Share project</bo-button>
  <bo-alert-dialog
    v-model:open="mediaOpen"
    title="Share this project?"
    description="Anyone with the link can view the project and make changes."
    confirm-text="Share"
  >
    <template #media><bo-icon icon="share" aria-hidden="true" /></template>
  </bo-alert-dialog>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A panel `role="alertdialog"` és `aria-modal="true"` attribútummal rendelkezik. A panelt a cím címkézi, és a leírás írja le.
- A Tab és a Shift+Tab körkörösen végighalad a panelen belüli gombokon.
- Ha a `closeOnEscape` propot `true` értékre állítja, az Esc megszakítja a párbeszédablakot. Ha a `showClose` propot `true` értékre állítja, a bezárás gomb is megszakítja.

## API {#api}

### Propok {#props}

| Prop              | Típus                                | Alapértelmezett        | Leírás                                                                                       |
| ----------------- | ------------------------------------ | ---------------------- | -------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatikusan generált | A figyelmeztető párbeszédablak paneljének azonosítója.                                       |
| `dataTestId`      | `string`                             | Automatikusan generált | A figyelmeztető párbeszédablak paneljének `data-testid` attribútuma.                         |
| `open`            | `boolean`                            | `false`                | Ha `true`, a figyelmeztető párbeszédablak nyitva van. A `v-model:open` kötéssel használja.   |
| `title`           | `string`                             | -                      | A kérdés vagy állítás, amelyre a felhasználó válaszol.                                       |
| `description`     | `string`                             | -                      | A művelet következményei.                                                                    |
| `confirmText`     | `string`                             | `Continue`             | A megerősítő gomb címkéje.                                                                   |
| `cancelText`      | `string`                             | `Cancel`               | A mégse gomb címkéje.                                                                        |
| `showCancel`      | `boolean`                            | `true`                 | Ha `true`, a láblécben mégse gomb jelenik meg.                                               |
| `variant`         | `default \| destructive`             | `default`              | A cím és a megerősítő gomb vizuális hangsúlya.                                               |
| `size`            | `default \| sm`                      | `default`              | A panel mérete. Az `sm` keskenyebb, és középre igazítja a szöveget.                          |
| `closeOnEscape`   | `boolean`                            | `false`                | Ha `true`, az Esc billentyű lenyomása megszakítja a figyelmeztető párbeszédablakot.          |
| `showClose`       | `boolean`                            | `false`                | Ha `true`, a figyelmeztető párbeszédablak egy bezárás gombot jelenít meg, amely megszakítja. |
| `closeAriaLabel`  | `string`                             | `Close`                | A bezárás gomb akadálymentes neve.                                                           |
| `role`            | `HTMLAttributes['role']`             | `alertdialog`          | A panel ARIA-szerepköre.                                                                     |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                      | A panel akadálymentes neve, ha nincs látható cím, amely címkézné.                            |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                      | A panelt címkéző elem azonosítója. Felülírja a generált cím azonosítóját.                    |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                      | A panelt leíró elem azonosítója. Felülírja a generált leírás azonosítóját.                   |

### Események {#events}

| Esemény       | Adat      | Leírás                                                                                          |
| ------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `update:open` | `boolean` | A figyelmeztető párbeszédablak nyitáskor vagy záráskor bocsátja ki.                             |
| `confirm`     | -         | A figyelmeztető párbeszédablak akkor bocsátja ki, amikor a felhasználó megerősíti a műveletet.  |
| `cancel`      | -         | A figyelmeztető párbeszédablak akkor bocsátja ki, amikor a felhasználó megszakítja a műveletet. |
| `close`       | -         | A figyelmeztető párbeszédablak a `confirm` vagy a `cancel` után bocsátja ki.                    |

### Slotok {#slots}

| Név       | Leírás                                        |
| --------- | --------------------------------------------- |
| `default` | További tartalom a fejléc és a lábléc között. |
| `media`   | Ikon vagy kép a szöveg mellett.               |
| `header`  | További tartalom a cím és a leírás alatt.     |
