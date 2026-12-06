---
title: Loading Spinner
description: Zeige mit einem drehenden Ring, dass ein Vorgang läuft.
category: feedback
tags: [loading, spinner, feedback]
outline: deep
---

<script setup lang="ts">
import { BoButton, BoLoadingSpinner } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-spinner />`;
const textExample = `<bo-loading-spinner loader-text="Loading" />`;
const sizesExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-spinner size="xs" />
  <bo-loading-spinner size="sm" />
  <bo-loading-spinner size="default" />
  <bo-loading-spinner size="lg" />
  <bo-loading-spinner size="xl" />
</div>`;
const sizesTextExample = `<div class="flex flex-col items-start gap-3">
  <bo-loading-spinner size="xs" loader-text="Extra small" />
  <bo-loading-spinner size="sm" loader-text="Small" />
  <bo-loading-spinner size="default" loader-text="Default" />
  <bo-loading-spinner size="lg" loader-text="Large" />
  <bo-loading-spinner size="xl" loader-text="Extra large" />
</div>`;
const variantsExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-spinner variant="primary" loader-text="Primary" />
  <bo-loading-spinner variant="secondary" loader-text="Secondary" />
  <bo-loading-spinner variant="success" loader-text="Success" />
  <bo-loading-spinner variant="warning" loader-text="Warning" />
  <bo-loading-spinner variant="destructive" loader-text="Destructive" />
</div>`;
const whiteExample = `<div class="rounded-md bg-bo-primary px-4 py-3">
  <bo-loading-spinner variant="white" loader-text="Uploading" />
</div>`;
const currentExample = `<div class="text-bo-destructive">
  <bo-loading-spinner variant="current" loader-text="Retrying the payment" />
</div>`;
const positionsExample = `<div class="flex flex-wrap items-center gap-8">
  <bo-loading-spinner text-position="before" loader-text="Before" />
  <bo-loading-spinner text-position="after" loader-text="After" />
  <bo-loading-spinner text-position="top" loader-text="Top" />
  <bo-loading-spinner text-position="bottom" loader-text="Bottom" />
</div>`;
const customColorExample = `<bo-loading-spinner custom-color="#7c3aed" loader-text="Syncing" />`;
const buttonExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button is-loading>Save</bo-button>
  <bo-button is-loading kind="outline" variant="secondary">Save</bo-button>
</div>`;
</script>

# Loading Spinner

Verwende `bo-loading-spinner`, um zu zeigen, dass ein Vorgang läuft, dessen Dauer du nicht kennst. Ein Ring dreht sich auf einer blassen Spur, auf Wunsch mit einem Text daneben.

## Grundlegende Verwendung {#basic-usage}

Ohne Props zeigt der Loader einen Ring in der Primärfarbe und hat den zugänglichen Namen `Loading`.

<ExampleFrame :code="basicExample">
  <bo-loading-spinner />
</ExampleFrame>

## Text {#text}

Setze `loaderText`, um neben dem Ring einen Text anzuzeigen. Der Text hat die Vordergrundfarbe und eine Größe, die zum Loader passt.

<ExampleFrame :code="textExample">
  <bo-loading-spinner loader-text="Loading" />
</ExampleFrame>

## Größen {#sizes}

Die Prop `size` legt die Größe des Rings fest. Der Text wächst mit:

| Größe     | Ring  | Text  |
| --------- | ----- | ----- |
| `xs`      | 12 px | 12 px |
| `sm`      | 14 px | 12 px |
| `default` | 16 px | 14 px |
| `lg`      | 24 px | 14 px |
| `xl`      | 32 px | 16 px |

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-spinner size="xs" />
    <bo-loading-spinner size="sm" />
    <bo-loading-spinner size="default" />
    <bo-loading-spinner size="lg" />
    <bo-loading-spinner size="xl" />
  </div>
</ExampleFrame>

<ExampleFrame :code="sizesTextExample">
  <div class="flex flex-col items-start gap-3">
    <bo-loading-spinner size="xs" loader-text="Extra small" />
    <bo-loading-spinner size="sm" loader-text="Small" />
    <bo-loading-spinner size="default" loader-text="Default" />
    <bo-loading-spinner size="lg" loader-text="Large" />
    <bo-loading-spinner size="xl" loader-text="Extra large" />
  </div>
</ExampleFrame>

## Varianten {#variants}

Die Prop `variant` legt die Farbe des Rings fest. Der Text behält die Vordergrundfarbe und bleibt so mit jeder Variante lesbar. `secondary` verwendet die gedämpfte Vordergrundfarbe, für einen Loader, der keine Aufmerksamkeit auf sich ziehen soll.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-spinner variant="primary" loader-text="Primary" />
    <bo-loading-spinner variant="secondary" loader-text="Secondary" />
    <bo-loading-spinner variant="success" loader-text="Success" />
    <bo-loading-spinner variant="warning" loader-text="Warning" />
    <bo-loading-spinner variant="destructive" loader-text="Destructive" />
  </div>
</ExampleFrame>

### Weiß {#white}

Verwende `white` auf einer farbigen oder dunklen Fläche. Mit `white` ist auch der Text weiß.

<ExampleFrame :code="whiteExample">
  <div class="rounded-md bg-bo-primary px-4 py-3">
    <bo-loading-spinner variant="white" loader-text="Uploading" />
  </div>
</ExampleFrame>

### Aktuelle Farbe {#current-color}

Mit `current` übernehmen der Ring und der Text die Farbe des umgebenden Texts. Verwende es in farbigem Text oder in einer Komponente, die ihre eigene Farbe setzt.

<ExampleFrame :code="currentExample">
  <div class="text-bo-destructive">
    <bo-loading-spinner variant="current" loader-text="Retrying the payment" />
  </div>
</ExampleFrame>

## Textposition {#text-position}

Die Prop `textPosition` platziert den Text relativ zu dem Ring: `after` (Standard), `before`, `top` oder `bottom`. Neben einem Text sitzt der Ring wie ein Icon in der Mitte der Zeile.

<ExampleFrame :code="positionsExample">
  <div class="flex flex-wrap items-center gap-8">
    <bo-loading-spinner text-position="before" loader-text="Before" />
    <bo-loading-spinner text-position="after" loader-text="After" />
    <bo-loading-spinner text-position="top" loader-text="Top" />
    <bo-loading-spinner text-position="bottom" loader-text="Bottom" />
  </div>
</ExampleFrame>

## Eigene Farbe {#custom-color}

`customColor` nimmt jede CSS-Farbe an und ersetzt die Farbe von `variant`. Sie färbt nur den Ring: Der Text behält die Vordergrundfarbe.

<ExampleFrame :code="customColorExample">
  <bo-loading-spinner custom-color="#7c3aed" loader-text="Syncing" />
</ExampleFrame>

## In einem Button {#in-a-button}

Ein Button mit `isLoading` verdeckt seinen Inhalt mit einem Loader, behält seine Größe und setzt `aria-busy`. Der Spinner ist der Standard-Loader eines Buttons. Mehr dazu findest du unter [Button](./button#states).

<ExampleFrame :code="buttonExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button is-loading>Save</bo-button>
    <bo-button is-loading kind="outline" variant="secondary">Save</bo-button>
  </div>
</ExampleFrame>

## Pulse oder Spinner {#pulse-or-spinner}

Beide Loader zeigen einen Vorgang unbekannter Dauer und verhalten sich gleich. Der Pulse ist unauffälliger und passt in eine Textzeile, etwa als Status neben einem Feld. Der Spinner ist die vertraute Wahl für einen Bereich oder eine Seite, die lädt, und der Standard-Loader eines Buttons. Wähle für jede Art von Wartezeit einen Loader, und verwende ihn in deiner ganzen App gleich.

Siehe [Loading Pulse](./loading-pulse).

## Barrierefreiheit {#accessibility}

- Der Loader hat die Rolle `status`, deshalb kündigt ein Screenreader ihn an, ohne den Benutzer zu unterbrechen. Um das zu ändern, setze `ariaLive`.
- Der ring ist vor assistiven Technologien verborgen. Den zugänglichen Namen liefert `ariaLabel`, standardmäßig `Loading`.
- Wenn eine Seite mehr als einen Loader zeigt, gib jedem einen eindeutigen Namen, etwa `Loading orders`.
- Setze `aria-busy` für den Bereich, der lädt, nicht nur für den Loader, und entferne den Loader, sobald der Inhalt da ist:

  ```vue
  <template>
  	<section :aria-busy="isLoading">
  		<bo-loading-spinner
  			v-if="isLoading"
  			aria-label="Loading orders"
  			loader-text="Loading orders"
  		/>
  		<orders-table v-else :orders="orders" />
  	</section>
  </template>
  ```

- Die Animation läuft auch, wenn der Benutzer reduzierte Bewegung eingestellt hat, weil sie zeigt, dass der Vorgang noch läuft.

## Hinweise zur Verwendung {#usage-guidance}

- Zeige einen Loader nur für Wartezeiten, die länger als etwa eine Sekunde dauern. Ein Loader, der sofort wieder verschwindet, wirkt wie ein Flackern.
- Wenn du das Layout des Inhalts kennst, etwa eine Liste oder eine Karte, zeige stattdessen ein [`bo-skeleton`](./skeleton).
- Wenn du weißt, wie viel der Arbeit erledigt ist, zeige stattdessen einen Fortschrittsbalken mit [`bo-progress`](./progress).
- Halte den Text kurz und konkret, etwa „Wird gespeichert“ oder „Bestellungen werden geladen“. Lass die Auslassungspunkte weg: Die Animation zeigt bereits, dass der Vorgang läuft.
- Zeige einen Loader für jeden Bereich, der lädt, nicht einen für jedes Element.

## API-Referenz {#api-reference}

### Props {#props}

| Prop           | Typ                            | Standardwert        | Beschreibung                                                                                              |
| -------------- | ------------------------------ | ------------------- | --------------------------------------------------------------------------------------------------------- |
| `id`           | `string`                       | Automatisch erzeugt | Die ID des Loader-Elements.                                                                               |
| `dataTestId`   | `string`                       | Automatisch erzeugt | Die `data-testid` des Loader-Elements.                                                                    |
| `size`         | `BoLoaderSize`                 | `default`           | Die Größe des Rings: `xs`, `sm`, `default`, `lg` oder `xl`. Der Text wächst mit.                          |
| `variant`      | `BoLoaderVariant`              | `primary`           | Die Farbe des Rings: `primary`, `secondary`, `success`, `warning`, `destructive`, `white` oder `current`. |
| `loaderText`   | `string`                       | -                   | Ein sichtbarer Text neben dem Ring.                                                                       |
| `textPosition` | `BoLoaderTextPosition`         | `after`             | Wo der Text steht: `before`, `after`, `top` oder `bottom`.                                                |
| `customColor`  | `string`                       | -                   | Eine CSS-Farbe für den Ring. Sie ersetzt die Farbe von `variant`.                                         |
| `role`         | `HTMLAttributes['role']`       | `status`            | Die ARIA-Rolle des Loader-Elements.                                                                       |
| `ariaLive`     | `HTMLAttributes['aria-live']`  | -                   | Wie ein Screenreader Änderungen ankündigt. Ohne die Prop macht die Rolle `status` den Loader `polite`.    |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Loading`           | Der zugängliche Name des Loaders.                                                                         |
| `ariaBusy`     | `HTMLAttributes['aria-busy']`  | -                   | Markiert den Loader als beschäftigt.                                                                      |
