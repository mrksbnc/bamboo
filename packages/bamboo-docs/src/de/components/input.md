---
title: Input
description: Erfassen Sie einzeiligen Text und Formularwerte.
category: form
tags: [input, form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoInput } from '@mrksbnc/bamboo-vue';

const password = ref('secret');
const basicExample = `<div class="w-full max-w-sm">
  <bo-input label="Email" placeholder="you@example.com" />
</div>`;
const descriptionExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-input label="Username" description="Choose a public name." />
  <bo-input label="Invite code" error="Code not found." />
</div>`;
const typeExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-input label="Email" type="email" required />
  <bo-input v-model="password" label="Password" type="password" reveal-password />
</div>`;
const iconExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-input prefix-icon="search" placeholder="Search" aria-label="Search" />
  <bo-input label="Disabled" model-value="Locked value" disabled />
</div>`;
</script>

# Input

Verwenden Sie `bo-input` für einzeilige Werte. Die Komponente rendert eine Beschriftung, das native Eingabefeld, optionale Icons und einen Hilfetext. Das Eingabefeld ist 36px hoch und hat einen Radius von 8px und einen 2px breiten Fokusrahmen.

## Verwendung {#usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-sm">
    <bo-input label="Email" placeholder="you@example.com" />
  </div>
</ExampleFrame>

## Beschreibung und Validierung {#description-and-validation}

Verwenden Sie `description` für ergänzenden Text. Wenn Sie `error` setzen, zeigt das Eingabefeld die Meldung, rendert den Rahmen für ungültige Werte und setzt `aria-invalid="true"`; Sie müssen nicht zusätzlich `state="invalid"` setzen.

<ExampleFrame :code="descriptionExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-input label="Username" description="Choose a public name." />
    <bo-input label="Invite code" error="Code not found." />
  </div>
</ExampleFrame>

## Typen {#types}

Die Prop `type` entspricht dem nativen Eingabetyp. Wenn Sie `reveal-password` bei einem Passwortfeld setzen, erscheint ein Button zum Ein- und Ausblenden des Werts, sobald das Feld einen Wert hat. Die Pflichtfeldmarkierung folgt auf den Beschriftungstext.

<ExampleFrame :code="typeExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-input label="Email" type="email" required />
    <bo-input v-model="password" label="Password" type="password" reveal-password />
  </div>
</ExampleFrame>

## Icons und deaktivierter Zustand {#icons-and-disabled-state}

<ExampleFrame :code="iconExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-input prefix-icon="search" placeholder="Search" aria-label="Search" />
    <bo-input label="Disabled" model-value="Locked value" disabled />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Eingabefeld behält die implizite Rolle seines `type`, sodass ein Texteingabefeld als Textfeld angekündigt wird.
- `description`, `hint` und `error` werden über `aria-describedby` verknüpft; `error` wird zusätzlich über `aria-errormessage` verknüpft.
- Binden Sie innerhalb eines `bo-form-field` das `ariaInvalid` des Slots an `aria-invalid`, damit das Eingabefeld den Rahmen für ungültige Werte zeigt.

## API {#api}

### Props {#props}

| Prop                                    | Typ                           | Standardwert        | Beschreibung                                                                                                                        |
| --------------------------------------- | ----------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                     | `string`                      | Automatisch erzeugt | Die ID und die Test-ID des nativen Eingabefelds.                                                                                    |
| `modelValue`                            | `string`                      | `''`                | Der mit `v-model` gebundene Wert.                                                                                                   |
| `type`                                  | nativer Eingabetyp            | `'text'`            | Der native Eingabetyp.                                                                                                              |
| `label`                                 | `string`                      | -                   | Die sichtbare Beschriftung.                                                                                                         |
| `placeholder` / `name` / `autocomplete` | `string`                      | -                   | Der native Platzhalter, der Formularname und der Hinweis für das automatische Ausfüllen.                                            |
| `state`                                 | `default \| valid \| invalid` | `'default'`         | Das Erscheinungsbild der Validierung.                                                                                               |
| `description` / `hint`                  | `string`                      | -                   | Der ergänzende Text unter dem Eingabefeld. Wenn Sie beide setzen, wird `description` angezeigt.                                     |
| `error`                                 | `string`                      | -                   | Die Fehlermeldung. Wenn Sie sie setzen, ist das Eingabefeld ungültig, und die Meldung ersetzt anderen Text.                         |
| `required`                              | `boolean`                     | `false`             | Bei `true` ist das Eingabefeld erforderlich, und die Beschriftung zeigt eine Markierung.                                            |
| `disabled` / `readOnly`                 | `boolean`                     | `false`             | Bei `true` ist das Eingabefeld deaktiviert bzw. schreibgeschützt. Ein deaktiviertes Eingabefeld blendet auch seine Beschriftung ab. |
| `autofocus`                             | `boolean`                     | `false`             | Bei `true` erhält das Eingabefeld beim Mounten den Fokus.                                                                           |
| `prefixIcon` / `suffixIcon`             | `Icon`                        | -                   | Die Icons im Eingabefeld vor und nach dem Wert.                                                                                     |
| `revealPassword`                        | `boolean`                     | `false`             | Bei `true` zeigt ein Passwortfeld einen Umschalter für die Sichtbarkeit, sobald es einen Wert hat.                                  |
| `fullWidth`                             | `boolean`                     | `false`             | Bei `true` füllt das Eingabefeld die verfügbare Breite.                                                                             |
| `role`                                  | `string`                      | -                   | Die ARIA-Rolle des nativen Eingabefelds. Lassen Sie sie ungesetzt, um die implizite Rolle beizubehalten.                            |
| `ariaLabel` / `ariaDescribedBy`         | `string`                      | -                   | Der zugängliche Name und die Beschreibung. `ariaDescribedBy` ersetzt die erzeugte Verknüpfung zum Hilfetext.                        |
| `ariaInvalid`                           | `boolean \| string`           | -                   | Der ungültige Zustand. Bei `true` oder `'true'` rendert das Eingabefeld den Rahmen für ungültige Werte.                             |

### Events, Slots und Methoden {#events-slots-and-methods}

| Name                                  | Art                     | Beschreibung                                                |
| ------------------------------------- | ----------------------- | ----------------------------------------------------------- |
| `update:modelValue`                   | Event                   | Der Wert hat sich geändert.                                 |
| `focus` / `blur` / `change`           | Event                   | Das native Eingabefeld hat das Event ausgelöst.             |
| `prefixIconClick` / `suffixIconClick` | Event                   | Der Benutzer hat auf das Präfix- oder Suffix-Icon geklickt. |
| `topRightContent`                     | Slot                    | Der Inhalt am Ende der Beschriftungszeile.                  |
| `focus`                               | bereitgestellte Methode | Setzt den Fokus auf das native Eingabefeld.                 |
