---
title: Text
description: Wende eine einheitliche Typografie auf Inline-Inhalte an.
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

Verwende `bo-text` für Text, dessen Größe, Schriftstärke, Farbe oder Groß-/Kleinschreibung aus dem Designsystem stammen soll. Die Komponente rendert standardmäßig ein barrierefreies `span` und macht typografische Entscheidungen direkt an der Verwendungsstelle sichtbar.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-text>Project overview</bo-text>
</ExampleFrame>

## Größen {#sizes}

`font-size` reicht von `xs` bis `9xl`. Der Standardwert ist `sm`. Verwende die größeren Größen für die Hierarchie, statt beliebige Überschriften mit Utility-Klassen zu gestalten.

<ExampleFrame :code="sizesExample" align="start">
  <div class="grid w-full grid-cols-1 gap-3">
    <div v-for="size in fontSizes" :key="size" class="flex items-baseline gap-4 border-b border-bo-border pb-2 last:border-0">
      <bo-text class="w-16 shrink-0 text-xs text-bo-muted-foreground" font-family="mono">{{ size }}</bo-text>
      <bo-text class="min-w-0 truncate" :font-size="size">The quick brown fox</bo-text>
    </div>
  </div>
</ExampleFrame>

## Varianten {#variants}

Die Varianten liefern die standardmäßigen semantischen Textfarben. Deaktivierter Text ist absichtlich abgeschwächt und ist kein Ersatz für das Deaktivieren eines interaktiven Steuerelements.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
    <bo-text v-for="variant in variants" :key="variant" :variant="variant">{{ variant }}</bo-text>
  </div>
</ExampleFrame>

## Schriftfamilien {#font-families}

Standardmäßig verwendet der Text die Schriftart seines übergeordneten Elements (`inherit`). Verwende `sans` für die serifenlose Schriftart des Themes, `serif` für redaktionelle Hervorhebung und `mono` für Code, Bezeichner oder tabellarische Werte.

<ExampleFrame :code="familiesExample" align="start">
  <div class="grid w-full grid-cols-1 gap-3">
    <div v-for="family in fontFamilies" :key="family" class="flex flex-wrap items-baseline gap-4">
      <bo-text class="w-16 shrink-0 text-xs text-bo-muted-foreground" font-family="mono">{{ family }}</bo-text>
      <bo-text :font-family="family" font-size="lg">A considered type choice</bo-text>
    </div>
  </div>
</ExampleFrame>

## Schriftstärke, Ausrichtung und Transformation {#weight-alignment-and-transform}

Du kannst `font-weight`, `text-align` und `text-transform` mit jeder Größe und Variante kombinieren. Bevorzuge eine semantische Schriftstärke und Transformation, die den Inhalt lesbar hält, wenn sich das Theme ändert.

Text wird standardmäßig an `start` ausgerichtet. Das ist bei Text von links nach rechts der linke Rand und bei Text von rechts nach links der rechte Rand. Verwende `start` und `end` für Layouts, die sich spiegeln sollen, und `left` oder `right` nur, wenn die Seite in beiden Richtungen gleich bleiben muss.

<ExampleFrame :code="stylesExample" align="start">
  <div class="grid w-full gap-4 sm:grid-cols-2">
    <bo-text font-weight="light" font-size="lg">Light weight</bo-text>
    <bo-text font-weight="bold" font-size="lg">Bold weight</bo-text>
    <bo-text text-align="center" class="rounded bg-bo-muted p-2">Centered text</bo-text>
    <bo-text text-transform="uppercase" font-size="xs" font-weight="semibold">Uppercase label</bo-text>
  </div>
</ExampleFrame>

## Benutzerdefinierte Farbe {#custom-color}

Verwende `custom-color`, wenn ein Design-Token oder eine Produktfarbe nicht durch eine semantische Variante abgebildet wird. Die Prop akzeptiert CSS-Variablen, benannte Farben, Hex, RGB, RGBA und andere gültige CSS-Farbwerte.

<ExampleFrame :code="colorExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-text custom-color="#0d9488">Teal</bo-text>
    <bo-text custom-color="rgb(124, 58, 237)">Violet</bo-text>
    <bo-text custom-color="var(--color-orange-600)">Orange token</bo-text>
  </div>
</ExampleFrame>

## Hover-Zustände {#hover-states}

`bo-text` erzwingt keine Hover-Farbe. Kombiniere `clickable` mit einer `hover:`-Utility, wenn der Text selbst interaktiv ist, und füge einen Übergang hinzu, wenn sich die Farbe sanft ändern soll.

<ExampleFrame :code="hoverExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-text clickable class="transition-colors hover:text-blue-600">Hover to emphasize</bo-text>
    <bo-text clickable variant="secondary" class="transition-colors hover:text-bo-foreground">Hover secondary text</bo-text>
  </div>
</ExampleFrame>

## Interaktion und Überlauf {#interaction-and-overflow}

Setze `clickable`, um eine Zeigerinteraktion zu signalisieren, oder gib einen expliziten `cursor` an. `line-clamp` begrenzt die sichtbaren Zeilen, während `white-space` das Umbruchverhalten steuert.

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

## API-Referenz {#api-reference}

| Prop / Slot                                                 | Typ                                                                                                                             | Standardwert        | Beschreibung                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------- | --------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                         | `string`                                                                                                                        | Automatisch erzeugt | Elementattribute.                                                                 |
| `fontSize`                                                  | `xs` bis `9xl`                                                                                                                  | `sm`                | Textgröße.                                                                        |
| `fontWeight`                                                | `thin` bis `black`                                                                                                              | `regular`           | Schriftstärke.                                                                    |
| `fontFamily`                                                | `sans \| mono \| serif \| inherit`                                                                                              | `inherit`           | Schriftfamilie.                                                                   |
| `whiteSpace`                                                | `normal \| nowrap \| pre \| pre-line \| pre-wrap \| break-spaces`                                                               | `normal`            | Verhalten bei Leerraum.                                                           |
| `variant`                                                   | `default \| primary \| secondary \| disabled \| inherit \| currentColor \| success \| warning \| destructive \| white \| black` | `default`           | Token für die Textfarbe.                                                          |
| `customColor`                                               | `string`                                                                                                                        | -                   | Überschreibt die Farbe mit einem CSS-Wert.                                        |
| `clickable`                                                 | `boolean`                                                                                                                       | `false`             | Wendet das Styling für den Zeigercursor an.                                       |
| `textAlign` / `textTransform`                               | `start \| end \| left \| center \| right \| justify` / `none \| capitalize \| uppercase \| lowercase`                           | `start` / `none`    | Ausrichtung und Groß-/Kleinschreibung. `start` und `end` folgen der Textrichtung. |
| `cursor`                                                    | `BoCursor`                                                                                                                      | `cursor-auto`       | Cursor-Utility.                                                                   |
| `lineClamp`                                                 | `number \| string \| none`                                                                                                      | `none`              | Begrenzt die angezeigten Zeilen.                                                  |
| `role` / `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | native Barrierefreiheitstypen                                                                                                   | -                   | Semantik des Elements.                                                            |
| `ariaLive` / `lang`                                         | nativer Live-Region-Typ / `string`                                                                                              | -                   | Live-Region- und Sprachattribute.                                                 |
| `default`                                                   | Slot                                                                                                                            | -                   | Textinhalt.                                                                       |
