---
title: Textarea
description: Erfassen Sie mehrzeiligen Text mit Formularzuständen.
category: form
tags: [textarea, form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTextarea } from '@mrksbnc/bamboo-vue';

const message = ref('');
const notes = ref('');
const basicExample = `<div class="w-full max-w-md">
  <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
</div>`;
const stateExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Description" description="Keep it short." />
  <bo-textarea label="Comment" error="Comment is required." required />
</div>`;
const sizingExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Two rows" :rows="2" resizable />
  <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
</div>`;
</script>

# Textarea

Verwenden Sie `bo-textarea` für mehrzeilige Werte. Die Textarea ist mindestens 64px hoch und hat einen horizontalen Innenabstand von 12px, einen vertikalen Innenabstand von 8px, einen Radius von 8px und einen 2px breiten Fokusrahmen.

## Verwendung {#usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-md">
    <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
  </div>
</ExampleFrame>

## Meldungen und Validierung {#messages-and-validation}

Der Text aus `description`, `error` und `hint` erscheint unter der Textarea. Wenn Sie `error` setzen, rendert die Textarea den Rahmen für ungültige Werte und setzt `aria-invalid="true"`, auch wenn `state` nicht `invalid` ist.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Description" description="Keep it short." />
    <bo-textarea label="Comment" error="Comment is required." required />
  </div>
</ExampleFrame>

## Größe {#sizing}

Wenn Sie `rows` setzen, ist die Textarea genau so viele Zeilen hoch; andernfalls ist sie mindestens 64px hoch. Wenn Sie `auto-resize` setzen, wächst sie stattdessen mit ihrem Inhalt. Verwenden Sie `resizable`, damit der Benutzer die Höhe ziehen kann, und `height`, `max-height` oder `expand` für feste Layouts.

<ExampleFrame :code="sizingExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Two rows" :rows="2" resizable />
    <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
  </div>
</ExampleFrame>

## API {#api}

### Props {#props}

| Prop                                     | Typ                           | Standardwert        | Beschreibung                                                                                         |
| ---------------------------------------- | ----------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                      | `string`                      | Automatisch erzeugt | Die ID und die Test-ID der nativen Textarea.                                                         |
| `modelValue`                             | `string`                      | `''`                | Der mit `v-model` gebundene Text.                                                                    |
| `label`                                  | `string`                      | -                   | Die sichtbare Beschriftung.                                                                          |
| `description` / `hint`                   | `string`                      | -                   | Der ergänzende Text unter der Textarea.                                                              |
| `error`                                  | `string`                      | -                   | Die Fehlermeldung. Wenn Sie sie setzen, ist die Textarea ungültig, und die Meldung ersetzt `hint`.   |
| `state`                                  | `default \| valid \| invalid` | `'default'`         | Das Erscheinungsbild der Validierung.                                                                |
| `variant`                                | `default \| filled`           | `'default'`         | Die Oberfläche: transparent oder mit gedämpfter Füllung.                                             |
| `placeholder` / `name`                   | `string`                      | -                   | Der native Platzhalter und der Formularname.                                                         |
| `rows`                                   | `number`                      | -                   | Die Anzahl der sichtbaren Zeilen. Wenn Sie sie nicht setzen, ist die Textarea mindestens 64px hoch.  |
| `maxLength`                              | `number`                      | -                   | Die maximale Anzahl an Zeichen.                                                                      |
| `autoResize`                             | `boolean`                     | `false`             | Bei `true` wächst die Textarea mit ihrem Inhalt.                                                     |
| `resizable`                              | `boolean`                     | `false`             | Bei `true` kann der Benutzer die Höhe ziehen.                                                        |
| `expand`                                 | `boolean`                     | `false`             | Bei `true` wächst die Textarea, bis sie ihren Container füllt.                                       |
| `height` / `maxHeight`                   | `number \| string`            | -                   | Die CSS-Höhe und die maximale Höhe. Zahlen sind Pixel.                                               |
| `required`                               | `boolean`                     | `false`             | Bei `true` ist die Textarea erforderlich, und die Beschriftung zeigt eine Markierung.                |
| `disabled` / `readOnly`                  | `boolean`                     | `false`             | Bei `true` ist die Textarea deaktiviert bzw. schreibgeschützt.                                       |
| `autofocus`                              | `boolean`                     | `false`             | Bei `true` erhält die Textarea beim Mounten den Fokus.                                               |
| `prefixIcon` / `suffixIcon`              | `Icon`                        | -                   | Die Icons in den oberen Ecken.                                                                       |
| `role` / `ariaLabel` / `ariaDescribedBy` | `string`                      | -                   | Die ARIA-Rolle, der zugängliche Name und die Beschreibung.                                           |
| `ariaInvalid`                            | `boolean \| string`           | -                   | Der ungültige Zustand. Bei `true` oder `'true'` rendert die Textarea den Rahmen für ungültige Werte. |

### Events und Methoden {#events-and-methods}

| Name                        | Art                     | Beschreibung                                 |
| --------------------------- | ----------------------- | -------------------------------------------- |
| `update:modelValue`         | Event                   | Der Text hat sich geändert.                  |
| `focus` / `blur` / `change` | Event                   | Die native Textarea hat das Event ausgelöst. |
| `focus`                     | bereitgestellte Methode | Setzt den Fokus auf die native Textarea.     |
