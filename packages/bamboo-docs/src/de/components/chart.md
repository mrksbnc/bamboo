---
title: Chart
description: Responsive SVG-Diagramme für gängige Datenvisualisierungen.
category: display
tags:
  - chart
  - data
  - visualization
outline: deep
---

<script setup lang="ts">
import { BoChart } from '@mrksbnc/bamboo-vue';

const lineExample = `<bo-chart
  type="line"
  :labels="['Jan', 'Feb', 'Mar', 'Apr']"
  :series="[{ name: 'Revenue', data: [18, 26, 22, 34] }]"
  title="Monthly revenue"
/>`;

const comparisonExample = `<bo-chart
  type="bar"
  :labels="['Q1', 'Q2', 'Q3', 'Q4']"
  :series="[
    { name: 'Current year', data: [42, 58, 64, 78] },
    { name: 'Previous year', data: [36, 49, 57, 63] }
  ]"
  title="Quarterly comparison"
/>`;

const shareExample = `<bo-chart
  type="donut"
  :labels="['Desktop', 'Mobile', 'Tablet']"
  :series="[{ name: 'Traffic', data: [58, 32, 10] }]"
  title="Traffic sources"
/>`;

const formatExample = `<bo-chart
  type="area"
  :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
  :series="[
    { name: 'Desktop', data: [186, 305, 237, 73, 209, 214] },
    { name: 'Mobile', data: [80, 200, 120, 190, 130, 140] }
  ]"
  :format-value="formatVisits"
  title="Visits"
/>`;
</script>

# Chart

`bo-chart` rendert gängige Linien-, Flächen-, Balken-, Kreis- und Ringdiagramme ohne Laufzeitabhängigkeit von einer Diagrammbibliothek. Die Komponente verwendet responsives SVG und hält das Datenmodell über alle Diagrammtypen hinweg einheitlich.

## Linien und Flächen {#line-and-area}

Übergeben Sie Kategorienamen über `labels` und eine oder mehrere benannte Datenreihen über `series`. Flächendiagramme verwenden dasselbe Datenmodell wie Liniendiagramme.

<ExampleFrame :code="lineExample">
  <BoChart
    type="line"
    :labels="['Jan', 'Feb', 'Mar', 'Apr']"
    :series="[{ name: 'Revenue', data: [18, 26, 22, 34] }]"
    title="Monthly revenue"
  />
</ExampleFrame>

## Balken {#bars}

Die Balken einer Kategorie stehen nebeneinander. Setzen Sie `stacked`, um sie zu stapeln. Die Achse endet dann oberhalb des höchsten Stapels.

<ExampleFrame :code="comparisonExample">
  <BoChart
    type="bar"
    :labels="['Q1', 'Q2', 'Q3', 'Q4']"
    :series="[
      { name: 'Current year', data: [42, 58, 64, 78] },
      { name: 'Previous year', data: [36, 49, 57, 63] }
    ]"
    title="Quarterly comparison"
  />
</ExampleFrame>

## Kreis und Ring {#pie-and-donut}

Kreis- und Ringdiagramme verwenden die erste Datenreihe und ordnen jeden Wert der entsprechenden Beschriftung zu. Verwenden Sie sie für Teil-Ganzes-Beziehungen mit wenigen Kategorien.

<ExampleFrame :code="shareExample">
  <BoChart
    type="donut"
    :labels="['Desktop', 'Mobile', 'Tablet']"
    :series="[{ name: 'Traffic', data: [58, 32, 10] }]"
    title="Traffic sources"
  />
</ExampleFrame>

## Tooltip {#tooltip}

Bewegen Sie den Zeiger über ein Diagramm, um die Werte einer Kategorie abzulesen. Linien- und Flächendiagramme markieren die nächstgelegene Kategorie, sodass Sie die Linie nicht genau treffen müssen. Setzen Sie `show-tooltip` auf `false`, um den Tooltip auszuschalten.

Verwenden Sie `format-value`, um eine Einheit hinzuzufügen oder große Zahlen zu kürzen. Die Funktion gilt für die Achse, den Tooltip und die Tabelle für Screenreader.

<ExampleFrame :code="formatExample">
  <BoChart
    type="area"
    :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
    :series="[
      { name: 'Desktop', data: [186, 305, 237, 73, 209, 214] },
      { name: 'Mobile', data: [80, 200, 120, 190, 130, 140] }
    ]"
    :format-value="(value) => `${value} visits`"
    title="Visits"
  />
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Diagramm ist eine Abbildung (Figure). Sein Name ist `aria-label`, andernfalls der Titel, andernfalls der Diagrammtyp.
- Eine visuell verborgene Tabelle enthält alle Werte, sodass ein Screenreader den Tooltip nicht benötigt.
- Der Plotbereich erhält den Fokus, wenn er einen Tooltip hat. Die Pfeiltasten, <kbd>Home</kbd> und <kbd>End</kbd> wechseln zwischen den Kategorien, und die Werte werden angekündigt. <kbd>Esc</kbd> schließt den Tooltip.
- Die Legende unterscheidet die Datenreihen nur anhand der Farbe. Nennen Sie die Werte, die Leser nicht übersehen dürfen, in nahe gelegenem Text.

## API-Referenz {#api-reference}

### Props {#props}

| Prop          | Typ                                             | Standardwert        | Beschreibung                                                                                    |
| ------------- | ----------------------------------------------- | ------------------- | ----------------------------------------------------------------------------------------------- |
| `id`          | `string`                                        | Automatisch erzeugt | ID des Wurzelelements.                                                                          |
| `dataTestId`  | `string`                                        | Automatisch erzeugt | Test-ID-Attribut.                                                                               |
| `type`        | `'line' \| 'area' \| 'bar' \| 'pie' \| 'donut'` | `'line'`            | Visualisierungstyp.                                                                             |
| `title`       | `string`                                        | -                   | Optionaler sichtbarer Diagrammtitel.                                                            |
| `labels`      | `string[]`                                      | `[]`                | Beschriftungen der Kategorien.                                                                  |
| `series`      | `BoChartSeries[]`                               | `[]`                | Benannte numerische Datenreihen.                                                                |
| `height`      | `number`                                        | `320`               | SVG-Höhe in Pixeln, mindestens `180`.                                                           |
| `showLegend`  | `boolean`                                       | `true`              | Zeigt die visuelle Legende an.                                                                  |
| `showGrid`    | `boolean`                                       | `true`              | Zeigt kartesische Gitterlinien an.                                                              |
| `showTooltip` | `boolean`                                       | `true`              | Zeigt die Werte der Kategorie unter dem Zeiger an.                                              |
| `formatValue` | `(value: number) => string`                     | -                   | Gibt den Text eines Werts auf der Achse, im Tooltip und in der Tabelle für Screenreader zurück. |
| `stacked`     | `boolean`                                       | `false`             | Stapelt Balken-Datenreihen, statt sie zu gruppieren.                                            |
| `ariaLabel`   | `string`                                        | Titel               | Überschreibt den zugänglichen Namen.                                                            |

### Datenreihen {#series}

```ts
interface BoChartSeries {
	name: string;
	data: number[];
	color?: string;
}
```

### Slots {#slots}

| Name      | Props              | Beschreibung                                                                    |
| --------- | ------------------ | ------------------------------------------------------------------------------- |
| `tooltip` | `{ label, items }` | Der Inhalt des Tooltips. Jedes Element hat `name`, `value`, `text` und `color`. |
