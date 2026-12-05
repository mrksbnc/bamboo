---
title: Dialog
description: Modális fedőréteg a fókuszált tartalomhoz, űrlapokhoz és műveletekhez.
category: overlay
tags:
  - dialog
  - modal
  - overlay
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDialog } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const sizedOpen = ref(false);
const selectedSize = ref<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default');
const customOpen = ref(false);
const behaviorOpen = ref(false);
const infoOpen = ref(false);
const warningOpen = ref(false);
const variantOpen = ref(false);
const variantResult = ref('No decision yet');

const basicExample = `<bo-button size="sm" @click="open = true">Open dialog</bo-button>
<bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
  <p>Dialog body content.</p>
  <template #footer>
    <bo-button size="sm" variant="secondary" @click="open = false">Cancel</bo-button>
    <bo-button size="sm" @click="open = false">Save</bo-button>
  </template>
</bo-dialog>`;

const sizesExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
  <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
  <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
</div>
<bo-dialog v-model:open="sizedOpen" :size="selectedSize" title="Dialog size">
  <p>The panel size follows the selected button.</p>
</bo-dialog>`;

const slotsExample = `<bo-button size="sm" kind="outline" @click="customOpen = true">Custom slots</bo-button>
<bo-dialog v-model:open="customOpen" :show-close="false">
  <template #header>
    <div class="font-semibold">Custom header</div>
  </template>
  <p>Use the slots when generated title content is not enough.</p>
  <template #footer>
    <bo-button size="sm" @click="customOpen = false">Close</bo-button>
  </template>
</bo-dialog>`;

const behaviorExample = `<bo-button size="sm" kind="outline" @click="behaviorOpen = true">Review changes</bo-button>
<bo-dialog
  v-model:open="behaviorOpen"
  title="Review changes"
  :close-on-backdrop="false"
  :close-on-escape="false"
>
  <p>Close this dialog with its explicit action.</p>
  <template #footer>
    <bo-button size="sm" @click="behaviorOpen = false">Close</bo-button>
  </template>
</bo-dialog>`;

const variantExample = `<div class="grid justify-items-start gap-3">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" kind="outline" variant="primary" @click="infoOpen = true">Info</bo-button>
    <bo-button size="sm" kind="outline" variant="warning" @click="warningOpen = true">
      Warning
    </bo-button>
    <bo-button size="sm" kind="outline" variant="destructive" @click="variantOpen = true">
      Destructive
    </bo-button>
  </div>
  <bo-dialog v-model:open="infoOpen" variant="info" title="Information">
    <p>Your profile is visible to your team.</p>
  </bo-dialog>
  <bo-dialog v-model:open="warningOpen" variant="warning" title="Review changes">
    <p>These changes affect the next deployment.</p>
  </bo-dialog>
  <bo-dialog
    v-model:open="variantOpen"
    variant="destructive"
    role="alertdialog"
    title="Delete project?"
    description="This action cannot be undone."
  >
    <p>The project and its data will be permanently removed.</p>
    <template #footer>
      <bo-button
        size="sm"
        variant="secondary"
        @click="variantOpen = false; variantResult = 'Deletion canceled'"
      >
        Cancel
      </bo-button>
      <bo-button
        size="sm"
        variant="destructive"
        @click="variantOpen = false; variantResult = 'Project deletion confirmed'"
      >
        Delete project
      </bo-button>
    </template>
  </bo-dialog>
  <span class="text-sm text-bo-muted-foreground">{{ variantResult }}</span>
</div>`;
</script>

# Dialog

A `bo-dialog` fókuszált tartalmat, űrlapot vagy döntést jelenít meg egy, az oldal fölötti ablakban. A panelt a `body` elembe teleportálja, és elsötétíti mögötte az oldalt. Amíg a párbeszédablak nyitva van, zárolja az oldal görgetését, a panelen belül tartja a billentyűzetfókuszt, és az Esc billentyű lenyomására bezárul. Bezáráskor a fókusz visszakerül arra az elemre, amely megnyitotta.

## Alapvető használat {#basic-usage}

A párbeszédablakot a `v-model:open` direktívával vezérelheti. A `title` és a `description` prop a szabványos fejlécet jeleníti meg. Az alapértelmezett slot a törzs, a `footer` slot pedig a műveleteket tartalmazza. A fejlécet, a törzset és a láblécet 16 px-es térköz választja el egymástól.

<ExampleFrame :code="basicExample">
  <bo-button size="sm" @click="open = true">Open dialog</bo-button>
  <bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
    <p>Dialog body content.</p>
    <template #footer>
      <bo-button size="sm" variant="secondary" @click="open = false">Cancel</bo-button>
      <bo-button size="sm" @click="open = false">Save</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Változatok és megerősítés {#variants-and-confirmation}

A `default` változat semleges felület. Az `info`, a `warning` és a `destructive` változat színezi a szegélyt, és ikont helyez el a cím előtt; a `destructive` a címet is színezi. A változatok nem adnak hozzá és nem indítanak el műveleteket, ezért a döntési gombokat a `footer` slotba helyezze. Ha a felhasználónak meg kell erősítenie vagy vissza kell vonnia egy jelentős következménnyel járó műveletet, állítsa be a `role="alertdialog"` attribútumot, vagy használja a [`bo-alert-dialog`](./alert-dialog) komponenst.

<ExampleFrame :code="variantExample">
  <div class="grid justify-items-start gap-3">
    <div class="flex flex-wrap gap-2">
      <bo-button size="sm" kind="outline" variant="primary" @click="infoOpen = true">Info</bo-button>
      <bo-button size="sm" kind="outline" variant="warning" @click="warningOpen = true">Warning</bo-button>
      <bo-button size="sm" kind="outline" variant="destructive" @click="variantOpen = true">Destructive</bo-button>
    </div>
    <bo-dialog v-model:open="infoOpen" variant="info" title="Information">
      <p>Your profile is visible to your team.</p>
    </bo-dialog>
    <bo-dialog v-model:open="warningOpen" variant="warning" title="Review changes">
      <p>These changes affect the next deployment.</p>
    </bo-dialog>
    <bo-dialog
      v-model:open="variantOpen"
      variant="destructive"
      role="alertdialog"
      title="Delete project?"
      description="This action cannot be undone."
    >
      <p>The project and its data will be permanently removed.</p>
      <template #footer>
        <bo-button size="sm" variant="secondary" @click="variantOpen = false; variantResult = 'Deletion canceled'">Cancel</bo-button>
        <bo-button size="sm" variant="destructive" @click="variantOpen = false; variantResult = 'Project deletion confirmed'">Delete project</bo-button>
      </template>
    </bo-dialog>
    <span class="text-sm text-bo-muted-foreground">{{ variantResult }}</span>
  </div>
</ExampleFrame>

## Méretek {#sizes}

A `size` prop a panel maximális szélességét adja meg az `sm` töréspont fölött: az `sm` 384 px, a `default` 512 px, az `lg` 672 px, az `xl` 896 px, a `full` pedig 16 px-es margóval kitölti a képernyőt. Az `sm` töréspont alatt minden méret a margó kivételével kitölti a képernyőt. Ha a tartalom magasabb a képernyőnél, a törzs görgethető, a fejléc és a lábléc pedig látható marad.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
    <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
    <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
  </div>
  <bo-dialog v-model:open="sizedOpen" :size="selectedSize" title="Dialog size">
    <p>The panel size follows the selected button.</p>
  </bo-dialog>
</ExampleFrame>

## Fejléc- és láblécslotok {#header-and-footer-slots}

A `header` slot lecseréli a generált címet és ikont. Ha a `description` propot is beállítja, a leírás továbbra is megjelenik a slot tartalma alatt. A párbeszédablak csak akkor jeleníti meg a láblécet, ha megadja a `footer` slotot. Ha elrejti a bezárás gombot, biztosítson a felhasználónak egy másik egyértelmű módot a párbeszédablak bezárására.

<ExampleFrame :code="slotsExample">
  <bo-button size="sm" kind="outline" @click="customOpen = true">Custom slots</bo-button>
  <bo-dialog v-model:open="customOpen" :show-close="false">
    <template #header>
      <div class="font-semibold">Custom header</div>
    </template>
    <p>Use the slots when generated title content is not enough.</p>
    <template #footer>
      <bo-button size="sm" @click="customOpen = false">Close</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Bezárási viselkedés {#closing-behavior}

Alapértelmezés szerint a bezárás gomb, a háttérrétegre való kattintás és az Esc billentyű bezárja a párbeszédablakot. Ha a felhasználónak végig kell vinnie egy kötött folyamatot, állítsa a `closeOnBackdrop` vagy a `closeOnEscape` propot `false` értékre. A bezárás gomb elérhető marad, hacsak nem állítja a `showClose` propot `false` értékre.

<ExampleFrame :code="behaviorExample">
  <bo-button size="sm" kind="outline" @click="behaviorOpen = true">Review changes</bo-button>
  <bo-dialog
    v-model:open="behaviorOpen"
    title="Review changes"
    :close-on-backdrop="false"
    :close-on-escape="false"
  >
    <p>Close this dialog with its explicit action.</p>
    <template #footer>
      <bo-button size="sm" @click="behaviorOpen = false">Close</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A panel `role="dialog"` és `aria-modal="true"` attribútummal rendelkezik. Ha beállítja a `title` vagy a `description` propot, a panel az `aria-labelledby` és az `aria-describedby` attribútummal hivatkozik rájuk.
- Ha egyéni fejléc helyettesíti a címet, állítsa be az `ariaLabel` vagy az `ariaLabelledBy` propot, hogy a párbeszédablaknak megmaradjon az akadálymentes neve.
- A párbeszédablak megnyitásakor a fókusz a panelre kerül. A Tab és a Shift+Tab a panelen belüli fókuszálható elemek között lépked körbe, és soha nem éri el a mögötte lévő oldalt.
- A párbeszédablak bezárásakor a fókusz visszakerül arra az elemre, amelyen a megnyitás előtt volt.
- Ha a párbeszédablak fölött egy második fedőréteget nyit meg, az Esc és a Tab billentyűt csak a legfelső fedőréteg kezeli, és az oldal mindaddig zárolva marad, amíg mindkettő be nem zárul.

## Használati irányelvek {#usage-guidance}

- Párbeszédablakot olyan fókuszált munkához használjon, amely nem megerősítési lépés. Megerősítéshez a [`bo-alert-dialog`](./alert-dialog) komponenst használja.
- Az elsődleges műveletet a láblécben helyezze el, és a visszavonás lehetőségét tegye könnyen megtalálhatóvá.
- Ne kapcsolja ki egyszerre a háttérrétegre kattintással és az Esc billentyűvel történő bezárást, hacsak a folyamat nem követel meg kifejezett döntést.
- A cím legyen rövid.

## API-referencia {#api-reference}

### Propok {#props}

| Prop              | Típus                                | Alapértelmezett        | Leírás                                                                           |
| ----------------- | ------------------------------------ | ---------------------- | -------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatikusan generált | A párbeszédablak paneljének azonosítója.                                         |
| `dataTestId`      | `string`                             | Automatikusan generált | A párbeszédablak paneljének `data-testid` értéke.                                |
| `open`            | `boolean`                            | `false`                | Ha `true`, a párbeszédablak nyitva van. A `v-model:open` direktívával használja. |
| `title`           | `string`                             | -                      | A generált fejlécben megjelenő cím.                                              |
| `description`     | `string`                             | -                      | A cím alatti leírás.                                                             |
| `size`            | `BoDialogSize`                       | `default`              | A panel maximális szélessége: `sm`, `default`, `lg`, `xl` vagy `full`.           |
| `variant`         | `BoDialogVariant`                    | `default`              | A vizuális hangsúly: `default`, `info`, `warning` vagy `destructive`.            |
| `closeOnBackdrop` | `boolean`                            | `true`                 | Ha `true`, a háttérrétegre való kattintás bezárja a párbeszédablakot.            |
| `closeOnEscape`   | `boolean`                            | `true`                 | Ha `true`, az Esc billentyű lenyomása bezárja a párbeszédablakot.                |
| `showClose`       | `boolean`                            | `true`                 | Ha `true`, a párbeszédablak a jobb felső sarkában bezárás gombot jelenít meg.    |
| `closeAriaLabel`  | `string`                             | `Close`                | A bezárás gomb akadálymentes neve.                                               |
| `role`            | `HTMLAttributes['role']`             | `dialog`               | A panel ARIA-szerepköre.                                                         |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                      | A panel akadálymentes neve, ha nincs látható cím, amely megnevezi.               |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                      | A panelt megnevező elem azonosítója. Felülírja a generált cím azonosítóját.      |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                      | A panelt leíró elem azonosítója. Felülírja a generált leírás azonosítóját.       |

### Események {#events}

| Esemény       | Adat      | Leírás                                                         |
| ------------- | --------- | -------------------------------------------------------------- |
| `update:open` | `boolean` | A párbeszédablak a megnyitásakor vagy bezárásakor bocsátja ki. |
| `close`       | -         | A párbeszédablak a bezárásakor bocsátja ki.                    |

### Slotok {#slots}

| Név       | Leírás                                        |
| --------- | --------------------------------------------- |
| `default` | A párbeszédablak törzse.                      |
| `header`  | A generált címet helyettesítő tartalom.       |
| `footer`  | A lábléc tartalma, általában a műveletgombok. |
