---
title: Icon
description: Zeige ein SVG-Symbol aus dem Bamboo-Symbolsatz an.
category: display
tags:
  - icon
  - svg
  - image
outline: deep
---

<script setup lang="ts">
import { BoIcon, BoInput } from '@mrksbnc/bamboo-vue';
import { BO_ICON_REGISTRY } from '@workspace/bamboo-core';
import { ref, computed } from 'vue';

const iconNames = Object.keys(BO_ICON_REGISTRY);

const searchString = ref('');

const filteredIconNames = computed(() => {
  return iconNames.filter((icon) => icon.toLowerCase().includes(searchString.value.toLowerCase()));
});

const basicExample = `<div class="flex gap-4">
  <bo-icon icon="home" />
  <bo-icon icon="search" />
  <bo-icon icon="bell" />
</div>`;

const variantsExample = `<div class="flex gap-4 items-center" style="padding: 0.5rem;">
  <bo-icon icon="home" variant="primary" />
  <bo-icon icon="home" variant="secondary" />
  <bo-icon icon="home" variant="success" />
  <bo-icon icon="home" variant="warning" />
  <bo-icon icon="home" variant="destructive" />
  <span class="bg-neutral-600 rounded-md py-1.5 px-1 justify-center items-center flex" >
    <bo-icon icon="home" variant="white" />
  </span>
  <span class="bg-neutral-300 rounded-md py-1.5 px-1 justify-center items-center flex" >
    <bo-icon icon="home" variant="black" />
  </span>
</div>`;

const sizesExample = `<div class="flex items-center gap-4">
  <bo-icon icon="home" size="xs" />
  <bo-icon icon="home" size="sm" />
  <bo-icon icon="home" size="default" />
  <bo-icon icon="home" size="lg" />
  <bo-icon icon="home" size="xl" />
  <bo-icon icon="home" :size="100" />
</div>`;

const cursorExample = `<div class="flex gap-4">
  <bo-icon icon="home" cursor="cursor-auto" />
  <bo-icon icon="home" cursor="cursor-pointer" />
  <bo-icon icon="home" cursor="cursor-not-allowed" />
</div>`;

const accessibilityExample = `<div class="flex gap-4">
  <bo-icon icon="alert_triangle" variant="warning" aria-label="Warning" />
  <bo-icon icon="info" title="More information" />
</div>`;

const customColorsExample = `<div class="flex gap-4">
  <bo-icon icon="home" custom-color="violet" />
  <bo-icon icon="home" custom-color="#ff0000" />
  <bo-icon icon="home" custom-color="oklch(79.5% 0.184 86.047)" />
  <bo-icon icon="home" custom-color="rgba(255, 0, 0, 0.5)" />
</div>`;
</script>

# Icon

Verwende `bo-icon`, um ein SVG-Symbol aus dem Bamboo-Symbolsatz anzuzeigen. Standardmäßig übernimmt ein Symbol die Textfarbe seines übergeordneten Elements und ist für assistive Technologien ausgeblendet.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <div class="flex gap-4">
    <bo-icon icon="home" />
    <bo-icon icon="search" />
    <bo-icon icon="bell" />
  </div>
</ExampleFrame>

## Varianten {#variants}

Verwende `variant`, um die Farbe des Symbols festzulegen. Die verfügbaren Werte sind `current`, `inherit`, `primary`, `secondary`, `success`, `warning`, `destructive`, `white` und `black`.

<ExampleFrame :code="variantsExample">
  <div class="flex gap-4 items-center" style="padding: 0.5rem;">
    <bo-icon icon="home" variant="primary" />
    <bo-icon icon="home" variant="secondary" />
    <bo-icon icon="home" variant="success" />
    <bo-icon icon="home" variant="warning" />
    <bo-icon icon="home" variant="destructive" />
    <span class="bg-neutral-600 rounded-md py-1.5 px-1 justify-center items-center flex" >
      <bo-icon icon="home" variant="white" />
    </span>
    <span class="bg-neutral-300 rounded-md py-1.5 px-1 justify-center items-center flex" >
      <bo-icon icon="home" variant="black" />
    </span>

</div>
</ExampleFrame>

## Größen {#sizes}

Verwende `size`, um die Größe des Symbols festzulegen. Setze einen der Werte `xs`, `sm`, `default`, `lg` und `xl` oder eine Anzahl von Pixeln.

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-4">
    <bo-icon icon="home" size="xs" />
    <bo-icon icon="home" size="sm" />
    <bo-icon icon="home" size="default" />
    <bo-icon icon="home" size="lg" />
    <bo-icon icon="home" size="xl" />
    <bo-icon icon="home" :size="100" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

Symbole sind standardmäßig dekorativ, daher blendet Bamboo sie für assistive Technologien aus. Wenn ein Symbol Informationen vermittelt, die der umgebende Text nicht enthält, setze `ariaLabel`. Bamboo gibt dem Symbol dann die Rolle `img` und verwendet die Beschriftung als zugänglichen Namen.

Wenn du `title` setzt, zeigt der Browser den Wert als Tooltip an. Wenn du nicht zusätzlich `ariaLabel` setzt, wird der Titel zum zugänglichen Namen. Um ein Symbol mit Titel weiterhin vor assistiven Technologien zu verbergen, setze `decorative` auf `true`.

<ExampleFrame :code="accessibilityExample">
  <div class="flex gap-4">
    <bo-icon icon="alert_triangle" variant="warning" aria-label="Warning" />
    <bo-icon icon="info" title="More information" />
  </div>
</ExampleFrame>

## Cursor {#cursor}

Verwende `cursor`, um den Cursor festzulegen, der über dem Symbol erscheint. Der Wert ist eine Tailwind-Cursorklasse, zum Beispiel `cursor-pointer`. Wenn du ihn nicht setzt, verwendet das Symbol den Cursor seines übergeordneten Elements.

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4">
    <bo-icon icon="home" cursor="cursor-auto" />
    <bo-icon icon="home" cursor="cursor-pointer" />
    <bo-icon icon="home" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## Eigene Farben {#custom-colors}

Verwende `customColor`, um eine Farbe festzulegen, die keiner der Varianten entspricht. Du kannst einen Farbnamen, einen Hex-Wert, einen `rgb()`-, `rgba()`- oder `oklch()`-Wert oder eine CSS-Variable verwenden.

<ExampleFrame :code="customColorsExample">
  <div class="flex gap-4">
    <bo-icon icon="home" custom-color="violet" />
    <bo-icon icon="home" custom-color="#ff0000" />
    <bo-icon icon="home" custom-color="oklch(79.5% 0.184 86.047)" />
    <bo-icon icon="home" custom-color="rgba(255, 0, 0, 0.5)" />
  </div>
</ExampleFrame>

## Symbol registrieren {#register-an-icon}

Verwende `registerIcons`, um ein Symbol zu ersetzen oder um ein Symbol verfügbar zu machen, wenn du aus dem [`slim`-Einstiegspunkt](/de/guide/getting-started#ship-only-the-icons-you-use) importierst. Das Symbol ändert sich überall, wo eine Komponente es rendert.

```ts
import { registerIcons } from '@mrksbnc/bamboo-vue';

registerIcons({
	check:
		'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor"><path d="M4 12l5 5L20 6" /></svg>',
});
```

Komponenten rendern die Quelle als HTML. Registriere daher nur SVG, dem du vertraust.

## API-Referenz {#api-reference}

### Props {#props}

| Prop          | Typ                      | Standardwert        | Beschreibung                                                                                                                                     |
| ------------- | ------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`          | `string`                 | Automatisch erzeugt | Die ID des Elements.                                                                                                                             |
| `dataTestId`  | `string`                 | Automatisch erzeugt | Das Attribut `data-testid` des Elements.                                                                                                         |
| `icon`        | `Icon`                   | -                   | Erforderlich. Der Name des anzuzeigenden Symbols.                                                                                                |
| `size`        | `BoIconSize`             | `default`           | Die Größe des Symbols, als Größenname oder Anzahl von Pixeln.                                                                                    |
| `variant`     | `BoIconVariant`          | `current`           | Die Farbe des Symbols.                                                                                                                           |
| `customColor` | `string`                 | -                   | Eine CSS-Farbe, die `variant` überschreibt.                                                                                                      |
| `cursor`      | `BoCursor`               | -                   | Der Cursor, der über dem Symbol erscheint. Wenn du ihn nicht setzt, verwendet das Symbol den Cursor seines übergeordneten Elements.              |
| `title`       | `string`                 | -                   | Der Tooltip-Text des Symbols. Wenn du `ariaLabel` nicht setzt, ist der Titel auch der zugängliche Name.                                          |
| `ariaLabel`   | `string`                 | -                   | Der zugängliche Name des Symbols. Wenn du ihn setzt, ist das Symbol nicht dekorativ.                                                             |
| `role`        | `HTMLAttributes['role']` | `img`               | Die Rolle eines nicht dekorativen Symbols.                                                                                                       |
| `decorative`  | `boolean`                | -                   | Bei `true` wird das Symbol für assistive Technologien ausgeblendet. Der Standardwert ist `true`, sofern du nicht `title` oder `ariaLabel` setzt. |

## Verfügbare Symbole {#available-icons}

Der Bamboo-Symbolsatz enthält die folgenden Symbole:

<div class="vp-raw flex flex-col gap-4">
  <div class="flex pb-3 border-b border-bo-border">
    <bo-input v-model="searchString" class="max-w-xs" placeholder="Symbole suchen" aria-label="Symbole suchen" />
  </div>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2">
    <div v-for="icon in filteredIconNames" :key="icon" class="flex flex-col gap-2 items-center border border-bo-border rounded-md px-4 pt-4">
      <bo-icon :icon="icon" size="xl"/>
      <p class="font-semibold text-xs cursor-default">{{ icon }}</p>
    </div>
  </div>
</div>
