---
title: Button
description: Műveletek indítása kompakt, stílusos vezérlőkkel.
category: form
tags:
  - button
  - action
  - form
  - variants
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton } from '@mrksbnc/bamboo-vue';

const pressed = ref(false);
const buttonVariants = ['primary', 'secondary', 'success', 'warning', 'destructive', 'light', 'dark'] as const;
const buttonKinds = ['default', 'outline', 'ghost', 'link'] as const;

const basicExample = `<bo-button>Save changes</bo-button>`;

const variantsExample = `<div class="flex flex-wrap gap-2">
  <bo-button variant="primary">Primary</bo-button>
  <bo-button variant="secondary">Secondary</bo-button>
  <bo-button variant="success">Success</bo-button>
  <bo-button variant="warning">Warning</bo-button>
  <bo-button variant="destructive">Destructive</bo-button>
  <bo-button variant="light">Light</bo-button>
  <bo-button variant="dark">Dark</bo-button>
</div>`;

const kindsExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="default">Default</bo-button>
  <bo-button kind="outline" variant="secondary">Outline</bo-button>
  <bo-button kind="ghost" variant="secondary">Ghost</bo-button>
  <bo-button kind="link">Link</bo-button>
</div>`;

const outlineExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="outline" variant="secondary">Secondary outline</bo-button>
  <bo-button kind="outline" variant="primary">Primary outline</bo-button>
  <bo-button kind="outline" variant="destructive">Destructive outline</bo-button>
</div>`;

const ghostExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="ghost" variant="secondary">Secondary ghost</bo-button>
  <bo-button kind="ghost" variant="primary">Primary ghost</bo-button>
  <bo-button kind="ghost" variant="destructive">Destructive ghost</bo-button>
</div>`;

const matrixExample = `<div class="w-full space-y-3">
  <div
    v-for="kind in buttonKinds"
    :key="kind"
    class="grid grid-cols-[5rem_1fr] items-center gap-3"
  >
    <span class="text-sm font-medium">{{ kind }}</span>
    <div class="flex flex-wrap gap-2">
      <bo-button
        v-for="variant in buttonVariants"
        :key="\`\${kind}-\${variant}\`"
        :kind="kind"
        :variant="variant"
      >
        {{ variant }}
      </bo-button>
    </div>
  </div>
</div>`;

const sizesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-button size="xs">Extra small</bo-button>
  <bo-button size="sm">Small</bo-button>
  <bo-button size="default">Default</bo-button>
  <bo-button size="lg">Large</bo-button>
  <bo-button size="xl">Extra large</bo-button>
</div>`;

const shapesExample = `<div class="flex flex-wrap gap-2">
  <bo-button shape="default">Default radius</bo-button>
  <bo-button shape="pill">Pill</bo-button>
  <bo-button shape="flat">Flat</bo-button>
</div>`;

const statesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-button is-loading>Saving</bo-button>
  <bo-button is-loading loader-type="pulse">Publishing</bo-button>
  <bo-button disabled>Disabled</bo-button>
  <bo-button :aria-disabled="true" title="You need edit access">
    Focusable but unavailable
  </bo-button>
</div>`;

const pressedExample = `<bo-button kind="outline" variant="secondary" class="min-w-28" :pressed="pressed" @click="pressed = !pressed">
  {{ pressed ? 'Following' : 'Follow' }}
</bo-button>`;

const iconsExample = `<div class="flex flex-wrap gap-2">
  <bo-button prefix-icon="plus">New project</bo-button>
  <bo-button suffix-icon="arrow_right">Continue</bo-button>
  <bo-button kind="outline" variant="secondary" prefix-icon="download" aria-label="Download" />
</div>`;

const layoutExample = `<form class="grid w-full max-w-sm gap-3" @submit.prevent>
  <bo-button full-width>Full width action</bo-button>
  <bo-button type="submit">Submit form</bo-button>
</form>`;

const customColorExample = `<bo-button
  kind="default"
  :custom-color="{ background: '#0f766e', border: '#115e59', text: '#ffffff' }"
>
  Custom color
</bo-button>`;
</script>

# Button

A `bo-button` komponenst műveletekhez, űrlapok elküldéséhez, navigációt indító elemekhez és más egyértelmű parancsokhoz használd. A `variant` prop a színt, a `kind` prop a felületet határozza meg.

## Alapvető használat {#basic-usage}

A gomb alapértelmezés szerint `type="button"` attribútummal renderelődik, így nem küldi el a körülötte lévő űrlapot, hacsak nem állítja be a `type="submit"` értéket.

<ExampleFrame :code="basicExample">
  <bo-button>Save changes</bo-button>
</ExampleFrame>

## Körvonalas gombok {#outline-buttons}

A `kind="outline"` beállítással a lap hátterén látható szegélyű gombot kap. Ha a `variant="secondary"` értéket is beállítod, a legtöbb eszköztárban és párbeszédablakban használt semleges, körvonalas gombot kapja. A többi változat a szegélyt és a szöveget színezi.

<ExampleFrame :code="outlineExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="outline" variant="secondary">Secondary outline</bo-button>
    <bo-button kind="outline" variant="primary">Primary outline</bo-button>
    <bo-button kind="outline" variant="destructive">Destructive outline</bo-button>
  </div>
</ExampleFrame>

## Ghost gombok {#ghost-buttons}

A `kind="ghost"` beállítást kevésbé hangsúlyos műveletekhez használja, amelyek csak rámutatáskor jelenítenek meg hátteret. A `secondary` változat az előtérszínt használja, amely jól illik a táblázatsorok ikonos műveleteihez és a bezárógombokhoz.

<ExampleFrame :code="ghostExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="ghost" variant="secondary">Secondary ghost</bo-button>
    <bo-button kind="ghost" variant="primary">Primary ghost</bo-button>
    <bo-button kind="ghost" variant="destructive">Destructive ghost</bo-button>
  </div>
</ExampleFrame>

## Változatok {#variants}

A változatok egy művelet jelentését vagy hangsúlyát fejezik ki. A `light` és a `dark` változat mindkét témában ugyanazokat a színeket tartja meg.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button variant="primary">Primary</bo-button>
    <bo-button variant="secondary">Secondary</bo-button>
    <bo-button variant="success">Success</bo-button>
    <bo-button variant="warning">Warning</bo-button>
    <bo-button variant="destructive">Destructive</bo-button>
    <bo-button variant="light">Light</bo-button>
    <bo-button variant="dark">Dark</bo-button>
  </div>
</ExampleFrame>

## Fajták {#kinds}

A fajták a változat módosítása nélkül változtatják meg a felületet. Minden fajtának 1 px-es szegélye van, amely átlátszó, hacsak az adott fajta meg nem rajzolja, így a különböző fajtájú gombok mérete azonos.

<ExampleFrame :code="kindsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="default">Default</bo-button>
    <bo-button kind="outline" variant="secondary">Outline</bo-button>
    <bo-button kind="ghost" variant="secondary">Ghost</bo-button>
    <bo-button kind="link">Link</bo-button>
  </div>
</ExampleFrame>

## Változatok és fajták mátrixa {#variant-and-kind-matrix}

Minden változat minden fajtával működik. Ebben a mátrixban összehasonlíthatod a kombinációkat világos és sötét témában.

<ExampleFrame :code="matrixExample" align="start">
  <div class="w-full space-y-3">
    <div v-for="kind in buttonKinds" :key="kind" class="grid grid-cols-[5rem_1fr] items-center gap-3">
      <span class="text-sm font-medium">{{ kind }}</span>
      <div class="flex flex-wrap gap-2">
        <bo-button v-for="variant in buttonVariants" :key="`${kind}-${variant}`" :kind="kind" :variant="variant">
          {{ variant }}
        </bo-button>
      </div>
    </div>
  </div>
</ExampleFrame>

## Méretek {#sizes}

A `default` méret 36 px magas. A kisebb méreteket sűrű eszköztárakhoz, a nagyobbakat kiemelt műveletekhez használd. Az ikont tartalmazó gomb kisebb vízszintes belső margót használ.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button size="xs">Extra small</bo-button>
    <bo-button size="sm">Small</bo-button>
    <bo-button size="default">Default</bo-button>
    <bo-button size="lg">Large</bo-button>
    <bo-button size="xl">Extra large</bo-button>
  </div>
</ExampleFrame>

## Alakzatok {#shapes}

A `shape` prop a sarkok lekerekítését határozza meg.

<ExampleFrame :code="shapesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button shape="default">Default radius</bo-button>
    <bo-button shape="pill">Pill</bo-button>
    <bo-button shape="flat">Flat</bo-button>
  </div>
</ExampleFrame>

## Állapotok {#states}

A betöltő gomb megtartja a méretét: a betöltésjelző eltakarja a tartalmát. A gomb beállítja az `aria-busy` attribútumot, és a betöltés végéig letiltott. A `disabled` gomb nem kerülhet fókuszba. Ha a felhasználóknak el kell érniük egy nem elérhető gombot, például hogy elolvassák az okát magyarázó elemleírást, inkább az `ariaDisabled` propot állítsd be: a gomb fókuszálható marad, letiltottnak látszik, és figyelmen kívül hagyja a kattintásokat.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button is-loading>Saving</bo-button>
    <bo-button is-loading loader-type="pulse">Publishing</bo-button>
    <bo-button disabled>Disabled</bo-button>
    <bo-button :aria-disabled="true" title="You need edit access">Focusable but unavailable</bo-button>
  </div>
</ExampleFrame>

## Kapcsológombok {#toggle-buttons}

Ha beállítod a `pressed` propot, a gomb ezzel az értékkel rendereli az `aria-pressed` attribútumot, így a kisegítő technológiák kapcsológombként jelentik be. Ha nem állítod be, az `aria-pressed` nem renderelődik. Amíg a `pressed` értéke `true`, a gomb megtartja a méretét, és a fajtájának rámutatáskori színét mutatja. Be- és kikapcsolható vezérlőkből álló eszköztárhoz használd a [Toggle](./toggle) vagy a [Toggle group](./toggle-group) komponenst.

<ExampleFrame :code="pressedExample">
  <bo-button kind="outline" variant="secondary" class="min-w-28" :pressed="pressed" @click="pressed = !pressed">
    {{ pressed ? 'Following' : 'Follow' }}
  </bo-button>
</ExampleFrame>

## Ikonok {#icons}

A `prefixIcon` és a `suffixIcon` proppal ikonokat jeleníthetsz meg a címke körül. A címke nélküli gomb négyzet alakú ikongombként jelenik meg. Adj neki akadálymentes nevet az `ariaLabel` vagy az `ariaLabelledBy` proppal.

<ExampleFrame :code="iconsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button prefix-icon="plus">New project</bo-button>
    <bo-button suffix-icon="arrow_right">Continue</bo-button>
    <bo-button kind="outline" variant="secondary" prefix-icon="download" aria-label="Download" />
  </div>
</ExampleFrame>

## Elrendezés és egyéni színek {#layout-and-custom-colors}

Az űrlapműveletekhez használd a `fullWidth` propot. A `customColor` propot csak akkor használd, ha egyik változat sem fejezi ki a kívánt színt.

<ExampleFrame :code="layoutExample">
  <form class="grid w-full max-w-sm gap-3" @submit.prevent>
    <bo-button full-width>Full width action</bo-button>
    <bo-button type="submit">Submit form</bo-button>
  </form>
</ExampleFrame>

<ExampleFrame :code="customColorExample">
  <bo-button
    kind="default"
    :custom-color="{ background: '#0f766e', border: '#115e59', text: '#ffffff' }"
  >
    Custom color
  </bo-button>
</ExampleFrame>

## Gombok csoportban {#buttons-in-a-group}

Egy [Button Group](./button-group) komponensen belül a gombok egyetlen vezérlővé kapcsolódnak össze, és a csoport `size` és `variant` értékét használják, hacsak nem állítasz be rajtuk sajátot.

## API-referencia {#api-reference}

### Propok {#props}

| Prop                        | Típus                                                     | Alapértelmezett        | Leírás                                                                                                        |
| --------------------------- | --------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`         | `string`                                                  | Automatikusan generált | A gomb azonosítója és teszt azonosítója.                                                                      |
| `variant`                   | `BoButtonVariant`                                         | `primary`              | A szín: `primary`, `secondary`, `success`, `warning`, `destructive`, `light` vagy `dark`.                     |
| `kind`                      | `BoButtonKind`                                            | `default`              | A felület: `default`, `outline`, `ghost` vagy `link`.                                                         |
| `shape`                     | `BoButtonShape`                                           | `default`              | A sarkok lekerekítése: `default`, `pill` vagy `flat`.                                                         |
| `size`                      | `BoButtonSize`                                            | `default`              | A méret: `xs`, `sm`, `default`, `lg` vagy `xl`.                                                               |
| `disabled`                  | `boolean`                                                 | `false`                | Ha `true`, a gomb nem kerülhet fókuszba, és nem aktiválható.                                                  |
| `ariaDisabled`              | `boolean \| 'true' \| 'false'`                            | -                      | Ha `true`, a gomb letiltottnak látszik, és figyelmen kívül hagyja a kattintásokat, de fókuszálható marad.     |
| `isLoading`                 | `boolean`                                                 | `false`                | Ha `true`, a betöltésjelző eltakarja a tartalmat, a gomb beállítja az `aria-busy` attribútumot, és letiltott. |
| `loaderType`                | `BoLoaderType`                                            | `spinner`              | A betöltés közben megjelenő betöltésjelző: `spinner` vagy `pulse`.                                            |
| `pressed`                   | `boolean`                                                 | -                      | A kapcsológomb lenyomott állapota. Ha beállítod, a gomb rendereli az `aria-pressed` attribútumot.             |
| `fullWidth`                 | `boolean`                                                 | `false`                | Ha `true`, a gomb kitölti a tárolója teljes szélességét.                                                      |
| `type`                      | `'button' \| 'submit' \| 'reset'`                         | `button`               | A natív gomb típusa.                                                                                          |
| `name`                      | `string`                                                  | -                      | Az űrlappal együtt elküldött név.                                                                             |
| `prefixIcon` / `suffixIcon` | `Icon`                                                    | -                      | A címke előtti és utáni ikonok.                                                                               |
| `customColor`               | `{ text?: string; border?: string; background?: string }` | -                      | A szöveg, a szegély és a háttér egyéni színe.                                                                 |
| `linkVariantWithShadow`     | `boolean`                                                 | `false`                | Ha `true`, a `link` fajtájú gomb árnyékot kap.                                                                |
| `role`                      | `string`                                                  | -                      | Az ARIA-szerepkör. A natív gombnak nincs rá szüksége.                                                         |
| `ariaLabel`                 | `string`                                                  | -                      | Az akadálymentes név. Állítsd be a csak ikont tartalmazó gombokon.                                            |
| `ariaLabelledBy`            | `string`                                                  | -                      | A gombot megnevező elem azonosítója.                                                                          |
| `ariaDescribedBy`           | `string`                                                  | -                      | A gombot leíró elemek azonosítói.                                                                             |
| `ariaExpanded`              | `boolean \| 'true' \| 'false'`                            | -                      | A gomb által vezérelt tartalom kibontott állapota. Csak akkor renderelődik, ha beállítod.                     |
| `ariaHasPopup`              | `boolean \| string`                                       | -                      | A gomb által megnyitott felugró elem típusa. Csak akkor renderelődik, ha beállítod.                           |
| `ariaLive`                  | `'off' \| 'polite' \| 'assertive'`                        | -                      | Meghatározza, hogyan jelentik be a kisegítő technológiák a gomb tartalmának változásait.                      |
| `tabIndex` / `accessKey`    | `number` / `string`                                       | -                      | A gomb tabulálási sorrendje és billentyűparancsa.                                                             |

### Slotok és események {#slots-and-events}

| Név             | Leírás                                                              |
| --------------- | ------------------------------------------------------------------- |
| `default`       | A gomb címkéje és egyéb tartalma.                                   |
| Natív események | `click`, `focus`, `blur`, `keydown` és a gomb többi natív eseménye. |
