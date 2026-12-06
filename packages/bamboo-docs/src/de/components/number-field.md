---
title: Number Field
description: Ein numerisches Eingabefeld mit begrenzten Bedienelementen zum Erhöhen und Verringern.
category: form
tags:
  - number-field
  - input
  - form
  - validation
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoNumberField } from '@mrksbnc/bamboo-vue';

const quantity = ref(2);
const seats = ref(2);
const price = ref(4.5);

const basicExample = `<div class="grid w-full max-w-xs gap-2">
  <bo-number-field
    v-model="quantity"
    label="Quantity"
    min="1"
    max="10"
    hint="Choose between 1 and 10."
  />
  <span class="text-sm text-bo-muted-foreground">Value: {{ quantity }}</span>
</div>`;
const boundsExample = `<div class="grid w-full max-w-xs gap-4">
  <bo-number-field v-model="seats" label="Seats" min="0" step="2" description="Changes in steps of two." />
  <bo-number-field v-model="price" label="Price" min="0" step="0.25" description="Changes in steps of 0.25." />
</div>`;
const statesExample = `<div class="grid w-full max-w-xs gap-4">
  <bo-number-field label="Disabled value" :model-value="4" disabled />
  <bo-number-field label="Read-only value" :model-value="8" read-only />
</div>`;
const validationExample = `<div class="grid w-full max-w-xs gap-4">
  <bo-number-field label="Guests" min="1" required hint="Enter at least one guest." />
  <bo-number-field label="Invalid value" :model-value="0" error="Enter a valid quantity." />
</div>`;
</script>

# Number Field

`bo-number-field` kombiniert ein natives Zahleneingabefeld mit Buttons zum Verringern und Erhöhen. Sein Model ist `number | undefined`, und ein leeres Eingabefeld ergibt `undefined`. Buchstaben, einschließlich der Exponentialschreibweise, werden abgelehnt, sofern du nicht `allow-exponent` setzt.

## Verwendung {#usage}

Binde `v-model` an eine Zahl. Benutzer können einen Wert eingeben, die Buttons verwenden oder den Wert mit <kbd>Pfeiltaste oben</kbd> und <kbd>Pfeiltaste unten</kbd> um einen Schritt ändern.

<ExampleFrame :code="basicExample">
  <div class="grid w-full max-w-xs gap-2">
    <bo-number-field
      v-model="quantity"
      label="Quantity"
      min="1"
      max="10"
      hint="Choose between 1 and 10."
    />
    <span class="text-sm text-bo-muted-foreground">Value: {{ quantity }}</span>
  </div>
</ExampleFrame>

## Grenzen und Schritt {#bounds-and-step}

`min`, `max` und `step` beschränken die Buttons und die Pfeiltasten, und ein Button ist deaktiviert, wenn der nächste Schritt den Bereich verlassen würde. `step` akzeptiert Dezimalzahlen, zum Beispiel `0.25` für einen Preis.

<ExampleFrame :code="boundsExample">
  <div class="grid w-full max-w-xs gap-4">
    <bo-number-field v-model="seats" label="Seats" min="0" step="2" description="Changes in steps of two." />
    <bo-number-field v-model="price" label="Price" min="0" step="0.25" description="Changes in steps of 0.25." />
  </div>
</ExampleFrame>

## Deaktiviert und schreibgeschützt {#disabled-and-read-only}

Wenn du `disabled` setzt, sind das Eingabefeld und die Buttons deaktiviert, und das Feld wird abgeblendet. Wenn du `read-only` setzt, bleibt der Wert lesbar und fokussierbar, kann aber weder bearbeitet noch schrittweise geändert werden.

<ExampleFrame :code="statesExample">
  <div class="grid w-full max-w-xs gap-4">
    <bo-number-field label="Disabled value" :model-value="4" disabled />
    <bo-number-field label="Read-only value" :model-value="8" read-only />
  </div>
</ExampleFrame>

## Validierung {#validation}

Wenn du `required` setzt, ist das Eingabefeld ein Pflichtfeld, und die Beschriftung zeigt eine Markierung. Wenn du `error` setzt, rendert das Feld den Rahmen für ungültige Werte und setzt `aria-invalid="true"`, und die Meldung ersetzt den Hinweis.

<ExampleFrame :code="validationExample">
  <div class="grid w-full max-w-xs gap-4">
    <bo-number-field label="Guests" min="1" required hint="Enter at least one guest." />
    <bo-number-field label="Invalid value" :model-value="0" error="Enter a valid quantity." />
  </div>
</ExampleFrame>

## API {#api}

### Props {#props}

| Prop                                               | Typ                   | Standardwert        | Beschreibung                                                                                               |
| -------------------------------------------------- | --------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`              | Automatisch erzeugt | Die ID des nativen Eingabefelds und die Test-ID des Wurzelelements.                                        |
| `modelValue`                                       | `number \| undefined` | `undefined`         | Der mit `v-model` gebundene Wert.                                                                          |
| `min` / `max`                                      | `string`              | -                   | Die nativen Grenzen. Die Buttons gehen nicht über sie hinaus.                                              |
| `step`                                             | `string`              | `'1'`               | Der Betrag, den die Buttons hinzufügen oder abziehen. Ein Wert von null oder weniger fällt auf `1` zurück. |
| `allowExponent`                                    | `boolean`             | `false`             | Bei `true` akzeptiert das Eingabefeld die Exponentialschreibweise, etwa `1e3`.                             |
| `placeholder` / `name`                             | `string`              | -                   | Der native Platzhalter und der Formularname.                                                               |
| `inputMode`                                        | nativer Eingabemodus  | `'decimal'`         | Der Hinweis für die virtuelle Tastatur.                                                                    |
| `label`                                            | `string`              | -                   | Die sichtbare Beschriftung.                                                                                |
| `description` / `hint`                             | `string`              | -                   | Der ergänzende Text unter dem Feld.                                                                        |
| `error`                                            | `string`              | -                   | Die Fehlermeldung. Wenn du sie setzt, ist das Feld ungültig, und die Meldung ersetzt anderen Text.         |
| `required`                                         | `boolean`             | `false`             | Bei `true` ist das Eingabefeld erforderlich, und die Beschriftung zeigt eine Markierung.                   |
| `disabled`                                         | `boolean`             | `false`             | Bei `true` sind das Eingabefeld und die Buttons deaktiviert, und das Feld wird abgeblendet.                |
| `readOnly`                                         | `boolean`             | `false`             | Bei `true` kann der Benutzer den Wert weder bearbeiten noch schrittweise ändern.                           |
| `autofocus`                                        | `boolean`             | `false`             | Bei `true` erhält das Eingabefeld beim Mounten den Fokus.                                                  |
| `role`                                             | `string`              | `'spinbutton'`      | Die ARIA-Rolle des Eingabefelds.                                                                           |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`              | -                   | Der zugängliche Name und die Beschreibung.                                                                 |
| `ariaInvalid`                                      | `boolean \| string`   | -                   | Der ungültige Zustand. Bei `true` oder `'true'` rendert das Feld den Rahmen für ungültige Werte.           |

### Events und Methoden {#events-and-methods}

| Name                        | Art                     | Beschreibung                                    |
| --------------------------- | ----------------------- | ----------------------------------------------- |
| `update:modelValue`         | Event                   | Der Wert hat sich geändert.                     |
| `focus` / `blur` / `change` | Event                   | Das native Eingabefeld hat das Event ausgelöst. |
| `focus`                     | bereitgestellte Methode | Setzt den Fokus auf das native Eingabefeld.     |
