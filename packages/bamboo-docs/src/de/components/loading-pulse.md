---
title: Loading Pulse
description: Zeige mit drei pulsierenden Punkten, dass ein Vorgang läuft.
category: feedback
tags: [loading, pulse, feedback]
outline: deep
---

<script setup lang="ts">
import { BoButton, BoLoadingPulse } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-pulse />`;
const textExample = `<bo-loading-pulse loader-text="Loading" />`;
const sizesExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-pulse size="xs" />
  <bo-loading-pulse size="sm" />
  <bo-loading-pulse size="default" />
  <bo-loading-pulse size="lg" />
  <bo-loading-pulse size="xl" />
</div>`;
const sizesTextExample = `<div class="flex flex-col items-start gap-3">
  <bo-loading-pulse size="xs" loader-text="Extra small" />
  <bo-loading-pulse size="sm" loader-text="Small" />
  <bo-loading-pulse size="default" loader-text="Default" />
  <bo-loading-pulse size="lg" loader-text="Large" />
  <bo-loading-pulse size="xl" loader-text="Extra large" />
</div>`;
const variantsExample = `<div class="flex flex-wrap items-center gap-6">
  <bo-loading-pulse variant="primary" loader-text="Primary" />
  <bo-loading-pulse variant="secondary" loader-text="Secondary" />
  <bo-loading-pulse variant="success" loader-text="Success" />
  <bo-loading-pulse variant="warning" loader-text="Warning" />
  <bo-loading-pulse variant="destructive" loader-text="Destructive" />
</div>`;
const whiteExample = `<div class="rounded-md bg-bo-primary px-4 py-3">
  <bo-loading-pulse variant="white" loader-text="Uploading" />
</div>`;
const currentExample = `<div class="text-bo-destructive">
  <bo-loading-pulse variant="current" loader-text="Retrying the payment" />
</div>`;
const positionsExample = `<div class="flex flex-wrap items-center gap-8">
  <bo-loading-pulse text-position="before" loader-text="Before" />
  <bo-loading-pulse text-position="after" loader-text="After" />
  <bo-loading-pulse text-position="top" loader-text="Top" />
  <bo-loading-pulse text-position="bottom" loader-text="Bottom" />
</div>`;
const customColorExample = `<bo-loading-pulse custom-color="#7c3aed" loader-text="Syncing" />`;
const buttonExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button is-loading loader-type="pulse">Save</bo-button>
  <bo-button is-loading loader-type="pulse" kind="outline" variant="secondary">Save</bo-button>
</div>`;
</script>

# Loading Pulse

Verwende `bo-loading-pulse`, um zu zeigen, dass ein Vorgang läuft, dessen Dauer du nicht kennst. Drei Punkte pulsieren nacheinander, auf Wunsch mit einem Text daneben.

## Grundlegende Verwendung {#basic-usage}

Ohne Props zeigt der Loader die Punkte in der Primärfarbe und hat den zugänglichen Namen `Loading`.

<ExampleFrame :code="basicExample">
  <bo-loading-pulse />
</ExampleFrame>

## Text {#text}

Setze `loaderText`, um neben den Punkten einen Text anzuzeigen. Der Text hat die Vordergrundfarbe und eine Größe, die zum Loader passt.

<ExampleFrame :code="textExample">
  <bo-loading-pulse loader-text="Loading" />
</ExampleFrame>

## Größen {#sizes}

Die Prop `size` legt die Größe der Punkte fest. Der Text wächst mit:

| Größe     | Punkte | Text  |
| --------- | ------ | ----- |
| `xs`      | 4 px   | 12 px |
| `sm`      | 6 px   | 12 px |
| `default` | 8 px   | 14 px |
| `lg`      | 10 px  | 14 px |
| `xl`      | 12 px  | 16 px |

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-pulse size="xs" />
    <bo-loading-pulse size="sm" />
    <bo-loading-pulse size="default" />
    <bo-loading-pulse size="lg" />
    <bo-loading-pulse size="xl" />
  </div>
</ExampleFrame>

<ExampleFrame :code="sizesTextExample">
  <div class="flex flex-col items-start gap-3">
    <bo-loading-pulse size="xs" loader-text="Extra small" />
    <bo-loading-pulse size="sm" loader-text="Small" />
    <bo-loading-pulse size="default" loader-text="Default" />
    <bo-loading-pulse size="lg" loader-text="Large" />
    <bo-loading-pulse size="xl" loader-text="Extra large" />
  </div>
</ExampleFrame>

## Varianten {#variants}

Die Prop `variant` legt die Farbe der Punkte fest. Der Text behält die Vordergrundfarbe und bleibt so mit jeder Variante lesbar. `secondary` verwendet die gedämpfte Vordergrundfarbe, für einen Loader, der keine Aufmerksamkeit auf sich ziehen soll.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-pulse variant="primary" loader-text="Primary" />
    <bo-loading-pulse variant="secondary" loader-text="Secondary" />
    <bo-loading-pulse variant="success" loader-text="Success" />
    <bo-loading-pulse variant="warning" loader-text="Warning" />
    <bo-loading-pulse variant="destructive" loader-text="Destructive" />
  </div>
</ExampleFrame>

### Weiß {#white}

Verwende `white` auf einer farbigen oder dunklen Fläche. Mit `white` ist auch der Text weiß.

<ExampleFrame :code="whiteExample">
  <div class="rounded-md bg-bo-primary px-4 py-3">
    <bo-loading-pulse variant="white" loader-text="Uploading" />
  </div>
</ExampleFrame>

### Aktuelle Farbe {#current-color}

Mit `current` übernehmen die Punkte und der Text die Farbe des umgebenden Texts. Verwende es in farbigem Text oder in einer Komponente, die ihre eigene Farbe setzt.

<ExampleFrame :code="currentExample">
  <div class="text-bo-destructive">
    <bo-loading-pulse variant="current" loader-text="Retrying the payment" />
  </div>
</ExampleFrame>

## Textposition {#text-position}

Die Prop `textPosition` platziert den Text relativ zu den Punkten: `after` (Standard), `before`, `top` oder `bottom`. Neben einem Text stehen die Punkte auf der Höhe der Mitte der Kleinbuchstaben.

<ExampleFrame :code="positionsExample">
  <div class="flex flex-wrap items-center gap-8">
    <bo-loading-pulse text-position="before" loader-text="Before" />
    <bo-loading-pulse text-position="after" loader-text="After" />
    <bo-loading-pulse text-position="top" loader-text="Top" />
    <bo-loading-pulse text-position="bottom" loader-text="Bottom" />
  </div>
</ExampleFrame>

## Eigene Farbe {#custom-color}

`customColor` nimmt jede CSS-Farbe an und ersetzt die Farbe von `variant`. Sie färbt nur die Punkte: Der Text behält die Vordergrundfarbe.

<ExampleFrame :code="customColorExample">
  <bo-loading-pulse custom-color="#7c3aed" loader-text="Syncing" />
</ExampleFrame>

## In einem Button {#in-a-button}

Ein Button mit `isLoading` verdeckt seinen Inhalt mit einem Loader, behält seine Größe und setzt `aria-busy`. Setze `loaderType` auf `pulse`, um die Punkte anzuzeigen. Mehr dazu findest du unter [Button](./button#states).

<ExampleFrame :code="buttonExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button is-loading loader-type="pulse">Save</bo-button>
    <bo-button is-loading loader-type="pulse" kind="outline" variant="secondary">Save</bo-button>
  </div>
</ExampleFrame>

## Pulse oder Spinner {#pulse-or-spinner}

Beide Loader zeigen einen Vorgang unbekannter Dauer und verhalten sich gleich. Der Pulse ist unauffälliger und passt in eine Textzeile, etwa als Status neben einem Feld. Der Spinner ist die vertraute Wahl für einen Bereich oder eine Seite, die lädt, und der Standard-Loader eines Buttons. Wähle für jede Art von Wartezeit einen Loader, und verwende ihn in deiner ganzen App gleich.

Siehe [Loading Spinner](./loading-spinner).

## Barrierefreiheit {#accessibility}

- Der Loader hat die Rolle `status`, deshalb kündigt ein Screenreader ihn an, ohne den Benutzer zu unterbrechen. Um das zu ändern, setze `ariaLive`.
- Die punkte sind vor assistiven Technologien verborgen. Den zugänglichen Namen liefert `ariaLabel`, standardmäßig `Loading`.
- Wenn eine Seite mehr als einen Loader zeigt, gib jedem einen eindeutigen Namen, etwa `Loading orders`.
- Setze `aria-busy` für den Bereich, der lädt, nicht nur für den Loader, und entferne den Loader, sobald der Inhalt da ist:

  ```vue
  <template>
  	<section :aria-busy="isLoading">
  		<bo-loading-pulse v-if="isLoading" aria-label="Loading orders" loader-text="Loading orders" />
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

| Prop           | Typ                            | Standardwert        | Beschreibung                                                                                               |
| -------------- | ------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`           | `string`                       | Automatisch erzeugt | Die ID des Loader-Elements.                                                                                |
| `dataTestId`   | `string`                       | Automatisch erzeugt | Die `data-testid` des Loader-Elements.                                                                     |
| `size`         | `BoLoaderSize`                 | `default`           | Die Größe der Punkte: `xs`, `sm`, `default`, `lg` oder `xl`. Der Text wächst mit.                          |
| `variant`      | `BoLoaderVariant`              | `primary`           | Die Farbe der Punkte: `primary`, `secondary`, `success`, `warning`, `destructive`, `white` oder `current`. |
| `loaderText`   | `string`                       | -                   | Ein sichtbarer Text neben den Punkten.                                                                     |
| `textPosition` | `BoLoaderTextPosition`         | `after`             | Wo der Text steht: `before`, `after`, `top` oder `bottom`.                                                 |
| `customColor`  | `string`                       | -                   | Eine CSS-Farbe für die Punkte. Sie ersetzt die Farbe von `variant`.                                        |
| `role`         | `HTMLAttributes['role']`       | `status`            | Die ARIA-Rolle des Loader-Elements.                                                                        |
| `ariaLive`     | `HTMLAttributes['aria-live']`  | -                   | Wie ein Screenreader Änderungen ankündigt. Ohne die Prop macht die Rolle `status` den Loader `polite`.     |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Loading`           | Der zugängliche Name des Loaders.                                                                          |
| `ariaBusy`     | `HTMLAttributes['aria-busy']`  | -                   | Markiert den Loader als beschäftigt.                                                                       |
