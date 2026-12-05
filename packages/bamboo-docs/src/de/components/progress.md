---
title: Progress
description: Ein determinierter Fortschrittsindikator mit Varianten und Wertanzeige.
category: feedback
tags:
  - progress
  - loading
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoProgress } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-progress :value="65" label="Uploading" show-value />`;

const variantsExample = `<bo-progress :value="25" variant="primary" />
<bo-progress :value="40" variant="secondary" />
<bo-progress :value="55" variant="destructive" />
<bo-progress :value="70" variant="warning" />
<bo-progress :value="85" variant="success" />`;

const sizesExample = `<div class="grid w-full max-w-xl gap-4">
  <bo-progress :value="45" size="sm" label="Small" />
  <bo-progress :value="60" size="default" label="Default" />
  <bo-progress :value="75" size="lg" label="Large" />
</div>`;

const maxExample = `<bo-progress :value="75" :max="150" label="Processing records" show-value />
<bo-progress :value="-10" label="Clamped to zero" />
<bo-progress :value="120" label="Clamped to one hundred" />`;
</script>

# Progress

`bo-progress` zeigt einen determinierten Wert als Prozentsatz von `max` an. Die Komponente ist kein unbestimmter Lade-Spinner: Geben Sie einen Wert an, der messbaren Fortschritt darstellt.

## Grundlegende Verwendung {#basic-usage}

Der Standardwert von `max` ist `100`. Fügen Sie `label` für sichtbaren Kontext hinzu und `showValue`, wenn der Prozentsatz für den Benutzer nützlich ist.

<ExampleFrame :code="basicExample">
  <bo-progress :value="65" label="Uploading" show-value />
</ExampleFrame>

## Varianten {#variants}

Der Indikator unterstützt alle fünf Werte von `BoProgressVariant`.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-xl gap-3">
    <bo-progress :value="25" variant="primary" />
    <bo-progress :value="40" variant="secondary" />
    <bo-progress :value="55" variant="destructive" />
    <bo-progress :value="70" variant="warning" />
    <bo-progress :value="85" variant="success" />
  </div>
</ExampleFrame>

## Größen {#sizes}

Verwenden Sie `sm`, `default` oder `lg`, um die Höhe der Spur zu wählen.

<ExampleFrame :code="sizesExample">
  <div class="grid w-full max-w-xl gap-4">
    <bo-progress :value="45" size="sm" label="Small" />
    <bo-progress :value="60" size="default" label="Default" />
    <bo-progress :value="75" size="lg" label="Large" />
  </div>
</ExampleFrame>

## Maximum und Begrenzung {#max-and-clamping}

Der Prozentsatz wird als `value / max * 100` berechnet und auf die nächste ganze Zahl gerundet. Werte unter null und über `max` werden visuell auf `0%` und `100%` begrenzt. Der ARIA-Wert erhält weiterhin die ursprünglichen Werte von `value` und `max`.

<ExampleFrame :code="maxExample">
  <div class="grid w-full max-w-xl gap-4">
    <bo-progress :value="75" :max="150" label="Processing records" show-value />
    <bo-progress :value="-10" label="Clamped to zero" />
    <bo-progress :value="120" label="Clamped to one hundred" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

Die Spur verwendet `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"` und `aria-valuemax`. Das sichtbare `label` dient als zugänglicher Name, sofern `ariaLabel` es nicht überschreibt. Wenn keines von beiden angegeben ist, setzen Sie in der Produktion `ariaLabel`. Ein `value` außerhalb des Bereichs von `0` bis `max` wird begrenzt.

## Hinweise zur Verwendung {#usage-guidance}

- Aktualisieren Sie `value`, während die Arbeit voranschreitet, und halten Sie `max` für den Vorgang konstant.
- Verwenden Sie `showValue`, wenn Benutzer von einem genauen Prozentsatz profitieren und nicht nur von einer visuellen Anzeige.
- Verwenden Sie `variant="destructive"` für fehlgeschlagene oder gefährliche Fortschrittszustände nur dann, wenn die umgebende Benutzeroberfläche die Bedeutung erklärt.
- Verwenden Sie einen Lade-Spinner für Arbeit ohne aussagekräftigen Prozentsatz.

## API-Referenz {#api-reference}

### Props {#props}

| Prop         | Typ                            | Standardwert        | Beschreibung                                                                           |
| ------------ | ------------------------------ | ------------------- | -------------------------------------------------------------------------------------- |
| `id`         | `string`                       | Automatisch erzeugt | Die ID des Progress-Wurzelelements.                                                    |
| `dataTestId` | `string`                       | Automatisch erzeugt | Das Test-ID-Attribut.                                                                  |
| `value`      | `number`                       | `0`                 | Aktueller Fortschrittswert.                                                            |
| `max`        | `number`                       | `100`               | Maximaler Fortschrittswert.                                                            |
| `variant`    | `BoProgressVariant`            | `primary`           | Farbe des Indikators: `primary`, `secondary`, `destructive`, `warning` oder `success`. |
| `size`       | `BoProgressSize`               | `default`           | Größe der Spur: `sm`, `default` oder `lg`.                                             |
| `label`      | `string`                       | -                   | Sichtbare Fortschrittsbeschriftung und standardmäßiger zugänglicher Name.              |
| `showValue`  | `boolean`                      | `false`             | Zeigt den gerundeten berechneten Prozentsatz an.                                       |
| `role`       | `HTMLAttributes['role']`       | `progressbar`       | ARIA-Rolle der Spur.                                                                   |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                   | Überschreibt den zugänglichen Namen.                                                   |
