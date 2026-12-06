---
title: Text
description: Egységes tipográfia alkalmazása soron belüli tartalomra.
category: display
tags: [text, typography]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoText } from '@mrksbnc/bamboo-vue';

const selected = ref('Click the text');
const fontSizes = ['xs', 'sm', 'default', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl'] as const;
const variants = ['default', 'primary', 'secondary', 'success', 'warning', 'destructive', 'disabled'] as const;
const fontFamilies = ['sans', 'serif', 'mono'] as const;

const basicExample = `<bo-text>Project overview</bo-text>`;

const sizesExample = `<div class="grid w-full grid-cols-1 gap-3">
  <div
    v-for="size in fontSizes"
    :key="size"
    class="flex items-baseline gap-4 border-b border-bo-border pb-2 last:border-0"
  >
    <bo-text class="w-16 shrink-0 text-xs text-bo-muted-foreground" font-family="mono">{{ size }}</bo-text>
    <bo-text class="min-w-0 truncate" :font-size="size">The quick brown fox</bo-text>
  </div>
</div>`;

const variantsExample = `<div class="grid w-full grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
  <bo-text v-for="variant in variants" :key="variant" :variant="variant">{{ variant }}</bo-text>
</div>`;

const familiesExample = `<div class="grid w-full grid-cols-1 gap-3">
  <div v-for="family in fontFamilies" :key="family" class="flex flex-wrap items-baseline gap-4">
    <bo-text class="w-16 shrink-0 text-xs text-bo-muted-foreground" font-family="mono">
      {{ family }}
    </bo-text>
    <bo-text :font-family="family" font-size="lg">A considered type choice</bo-text>
  </div>
</div>`;

const stylesExample = `<div class="grid w-full gap-4 sm:grid-cols-2">
  <bo-text font-weight="light" font-size="lg">Light weight</bo-text>
  <bo-text font-weight="bold" font-size="lg">Bold weight</bo-text>
  <bo-text text-align="center" class="rounded bg-bo-muted p-2">Centered text</bo-text>
  <bo-text text-transform="uppercase" font-size="xs" font-weight="semibold">
    Uppercase label
  </bo-text>
</div>`;

const colorExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-text custom-color="#0d9488">Teal</bo-text>
  <bo-text custom-color="rgb(124, 58, 237)">Violet</bo-text>
  <bo-text custom-color="var(--color-orange-600)">Orange token</bo-text>
</div>`;

const hoverExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-text clickable class="transition-colors hover:text-blue-600">Hover to emphasize</bo-text>
  <bo-text clickable variant="secondary" class="transition-colors hover:text-bo-foreground">
    Hover secondary text
  </bo-text>
</div>`;

const behaviorExample = `<div class="grid w-full gap-4 sm:grid-cols-2">
  <div class="grid gap-1">
    <bo-text font-weight="semibold">Clickable</bo-text>
    <bo-text clickable cursor="cursor-pointer" @click="selected = 'Text selected'">
      {{ selected }}
    </bo-text>
  </div>
  <bo-text line-clamp="2" class="max-w-sm">
    Long content can be limited to two lines without changing the source text. The hidden lines stay in the document, so assistive technology and search still read them.
  </bo-text>
  <bo-text white-space="nowrap" class="max-w-full overflow-hidden text-ellipsis">
    This single line stays truncated when its container is narrow.
  </bo-text>
</div>`;
</script>

# Text

A `bo-text` komponenst olyan szöveghez használd, amelynek méretét, betűvastagságát, színét vagy kis- és nagybetűs írásmódját a design systemnek kell meghatároznia. Alapértelmezés szerint akadálymentes `span` elemet renderel, és a tipográfiai döntéseket a felhasználás helyén teszi explicitté.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-text>Project overview</bo-text>
</ExampleFrame>

## Méretek {#sizes}

A `font-size` értéke `xs` és `9xl` között lehet. Az alapértelmezett érték `sm`; a hierarchia kialakításához a nagyobb méreteket használd, ahelyett hogy tetszőleges címsorokat utility osztályokkal formázna.

<ExampleFrame :code="sizesExample" align="start">
  <div class="grid w-full grid-cols-1 gap-3">
    <div v-for="size in fontSizes" :key="size" class="flex items-baseline gap-4 border-b border-bo-border pb-2 last:border-0">
      <bo-text class="w-16 shrink-0 text-xs text-bo-muted-foreground" font-family="mono">{{ size }}</bo-text>
      <bo-text class="min-w-0 truncate" :font-size="size">The quick brown fox</bo-text>
    </div>
  </div>
</ExampleFrame>

## Változatok {#variants}

A változatok a szabványos szemantikus szövegszíneket biztosítják. A letiltott szöveg szándékosan halvány, és nem helyettesítheti egy interaktív vezérlő letiltását.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
    <bo-text v-for="variant in variants" :key="variant" :variant="variant">{{ variant }}</bo-text>
  </div>
</ExampleFrame>

## Betűcsaládok {#font-families}

Alapértelmezés szerint a szöveg a szülőelem betűtípusát használja (`inherit`). A téma talpatlan betűtípusához a `sans`, szerkesztői hangsúlyhoz a `serif`, kódhoz, azonosítókhoz vagy táblázatos értékekhez pedig a `mono` értéket használd.

<ExampleFrame :code="familiesExample" align="start">
  <div class="grid w-full grid-cols-1 gap-3">
    <div v-for="family in fontFamilies" :key="family" class="flex flex-wrap items-baseline gap-4">
      <bo-text class="w-16 shrink-0 text-xs text-bo-muted-foreground" font-family="mono">{{ family }}</bo-text>
      <bo-text :font-family="family" font-size="lg">A considered type choice</bo-text>
    </div>
  </div>
</ExampleFrame>

## Betűvastagság, igazítás és átalakítás {#weight-alignment-and-transform}

A `font-weight`, a `text-align` és a `text-transform` bármely mérettel vagy változattal kombinálható. Lehetőleg olyan szemantikus betűvastagságot és átalakítást válassz, amely mellett a tartalom a téma megváltozásakor is olvasható marad.

A szöveg alapértelmezés szerint a `start` oldalra igazodik, ami balról jobbra írt szövegben a bal, jobbról balra írt szövegben a jobb szélt jelenti. A tükrözendő elrendezésekhez a `start` és az `end` értéket használd, a `left` vagy a `right` értéket pedig csak akkor, ha az oldalnak mindkét irányban azonosnak kell maradnia.

<ExampleFrame :code="stylesExample" align="start">
  <div class="grid w-full gap-4 sm:grid-cols-2">
    <bo-text font-weight="light" font-size="lg">Light weight</bo-text>
    <bo-text font-weight="bold" font-size="lg">Bold weight</bo-text>
    <bo-text text-align="center" class="rounded bg-bo-muted p-2">Centered text</bo-text>
    <bo-text text-transform="uppercase" font-size="xs" font-weight="semibold">Uppercase label</bo-text>
  </div>
</ExampleFrame>

## Egyéni szín {#custom-color}

Használd a `custom-color` attribútumot, ha egy design tokent vagy termékszínt egyik szemantikus változat sem képvisel. CSS-változókat, színneveket, hexadecimális, RGB, RGBA és más érvényes CSS-színértékeket fogad el.

<ExampleFrame :code="colorExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-text custom-color="#0d9488">Teal</bo-text>
    <bo-text custom-color="rgb(124, 58, 237)">Violet</bo-text>
    <bo-text custom-color="var(--color-orange-600)">Orange token</bo-text>
  </div>
</ExampleFrame>

## Rámutatási állapotok {#hover-states}

A `bo-text` nem kényszerít ki rámutatáskor megjelenő színt. Ha maga a szöveg interaktív, kombináld a `clickable` propot egy `hover:` utility osztállyal, és ha a színnek fokozatosan kell változnia, adj hozzá átmenetet is.

<ExampleFrame :code="hoverExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-text clickable class="transition-colors hover:text-blue-600">Hover to emphasize</bo-text>
    <bo-text clickable variant="secondary" class="transition-colors hover:text-bo-foreground">Hover secondary text</bo-text>
  </div>
</ExampleFrame>

## Interakció és túlcsordulás {#interaction-and-overflow}

A mutatós interakció jelzéséhez állítsd be a `clickable` propot, vagy adj meg explicit `cursor` értéket. A `line-clamp` korlátozza a látható sorok számát, a `white-space` pedig a tördelés viselkedését szabályozza.

<ExampleFrame :code="behaviorExample" align="start">
  <div class="grid w-full gap-4 sm:grid-cols-2">
    <div class="grid gap-1">
      <bo-text font-weight="semibold">Clickable</bo-text>
      <bo-text clickable cursor="cursor-pointer" @click="selected = 'Text selected'">{{ selected }}</bo-text>
    </div>
    <bo-text line-clamp="2" class="max-w-sm">Long content can be limited to two lines without changing the source text. The hidden lines stay in the document, so assistive technology and search still read them.</bo-text>
    <bo-text white-space="nowrap" class="max-w-full overflow-hidden text-ellipsis">This single line stays truncated when its container is narrow.</bo-text>
  </div>
</ExampleFrame>

## API-referencia {#api-reference}

| Prop / slot                                                 | Típus                                                                                                                           | Alapértelmezett        | Leírás                                                                              |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                         | `string`                                                                                                                        | Automatikusan generált | Az elem attribútumai.                                                               |
| `fontSize`                                                  | `xs`-től `9xl`-ig                                                                                                               | `sm`                   | Szövegméret.                                                                        |
| `fontWeight`                                                | `thin`-től `black`-ig                                                                                                           | `regular`              | Betűvastagság.                                                                      |
| `fontFamily`                                                | `sans \| mono \| serif \| inherit`                                                                                              | `inherit`              | Betűcsalád.                                                                         |
| `whiteSpace`                                                | `normal \| nowrap \| pre \| pre-line \| pre-wrap \| break-spaces`                                                               | `normal`               | A szóközök és sortörések kezelése.                                                  |
| `variant`                                                   | `default \| primary \| secondary \| disabled \| inherit \| currentColor \| success \| warning \| destructive \| white \| black` | `default`              | Szövegszín-token.                                                                   |
| `customColor`                                               | `string`                                                                                                                        | -                      | A CSS-szín felülírása.                                                              |
| `clickable`                                                 | `boolean`                                                                                                                       | `false`                | Mutató kurzorstílust alkalmaz.                                                      |
| `textAlign` / `textTransform`                               | `start \| end \| left \| center \| right \| justify` / `none \| capitalize \| uppercase \| lowercase`                           | `start` / `none`       | Igazítás és kis- és nagybetűs írásmód. A `start` és az `end` követi a szövegirányt. |
| `cursor`                                                    | `BoCursor`                                                                                                                      | `cursor-auto`          | Kurzor utility osztály.                                                             |
| `lineClamp`                                                 | `number \| string \| none`                                                                                                      | `none`                 | Korlátozd a megjelenített sorok számát.                                             |
| `role` / `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | natív akadálymentességi típusok                                                                                                 | -                      | Az elem szemantikája.                                                               |
| `ariaLive` / `lang`                                         | natív élő régió típus / `string`                                                                                                | -                      | Élő régió és nyelvi attribútumok.                                                   |
| `default`                                                   | slot                                                                                                                            | -                      | A szöveg tartalma.                                                                  |
