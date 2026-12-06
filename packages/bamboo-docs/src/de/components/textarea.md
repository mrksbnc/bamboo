---
title: Textarea
description: Erfasse mehrzeiligen Text mit Formularzuständen.
category: form
tags: [textarea, form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTextarea } from '@mrksbnc/bamboo-vue';

const message = ref('');
const notes = ref('');
const bio = ref('I build design systems for product teams.');
const summary = ref('Too short');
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

const variantsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Default" placeholder="A transparent surface." />
  <bo-textarea variant="filled" label="Filled" placeholder="A muted surface." />
</div>`;
const validationExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea v-model="bio" label="Bio" state="valid" hint="Looks good." />
  <bo-textarea v-model="summary" label="Summary" state="invalid" error="Write at least 20 characters." />
</div>`;
const iconsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Note" prefix-icon="edit_2" placeholder="Add a note." />
  <bo-textarea label="Reply" suffix-icon="send" placeholder="Write a reply." />
</div>`;
const disabledExample = `<div class="grid w-full max-w-md gap-3">
  <bo-textarea label="Disabled" model-value="You can't change or copy this text." disabled />
  <bo-textarea label="Read-only" model-value="You can select and copy this text." read-only />
</div>`;
</script>

# Textarea

Verwende `bo-textarea` für mehrzeilige Werte. Die Textarea ist mindestens 64px hoch und hat einen horizontalen Innenabstand von 12px, einen vertikalen Innenabstand von 8px, einen Radius von 8px und einen 2px breiten Fokusrahmen.

## Verwendung {#usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-md">
    <bo-textarea v-model="message" label="Message" placeholder="Type your message here." />
  </div>
</ExampleFrame>

## Varianten {#variants}

Die Variante `default` hat im hellen Modus einen transparenten Hintergrund und im dunklen Modus einen leichten Farbton der Eingabefarbe. Die Variante `filled` hat in beiden Modi den gedämpften Hintergrund. Beide Varianten haben einen Rahmen und einen kleinen Schatten.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Default" placeholder="A transparent surface." />
    <bo-textarea variant="filled" label="Filled" placeholder="A muted surface." />
  </div>
</ExampleFrame>

## Meldungen und Validierung {#messages-and-validation}

Der Text aus `description`, `error` und `hint` erscheint unter der Textarea. Wenn du `error` setzt, rendert die Textarea den Rahmen für ungültige Werte und setzt `aria-invalid="true"`, auch wenn `state` nicht `invalid` ist.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Description" description="Keep it short." />
    <bo-textarea label="Comment" error="Comment is required." required />
  </div>
</ExampleFrame>

## Validierungszustände {#validation-states}

Setze `state` auf `valid`, um einen Erfolgsrahmen anzuzeigen, zum Beispiel nach einer Prüfung auf dem Server. Setze den Wert auf `invalid` oder setze `error`, um den destruktiven Rahmen anzuzeigen. Der Fokusrahmen übernimmt die Farbe des Zustands.

<ExampleFrame :code="validationExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea v-model="bio" label="Bio" state="valid" hint="Looks good." />
    <bo-textarea v-model="summary" label="Summary" state="invalid" error="Write at least 20 characters." />
  </div>
</ExampleFrame>

## Größe {#sizing}

Wenn du `rows` setzt, ist die Textarea genau so viele Zeilen hoch; andernfalls ist sie mindestens 64px hoch. Wenn du `auto-resize` setzt, wächst sie stattdessen mit ihrem Inhalt. Verwende `resizable`, damit der Benutzer die Höhe ziehen kann, und `height`, `max-height` oder `expand` für feste Layouts.

<ExampleFrame :code="sizingExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Two rows" :rows="2" resizable />
    <bo-textarea v-model="notes" label="Grows with its content" auto-resize />
  </div>
</ExampleFrame>

## Symbole {#icons}

Setze `prefixIcon` oder `suffixIcon`, um ein 16px großes Symbol in der oberen Ecke am Anfang oder am Ende anzuzeigen. Die Textarea erhält auf dieser Seite mehr Innenabstand, damit der Text nie unter das Symbol läuft. Die Symbole sind dekorativ: Beschreibe den Zweck der Textarea in ihrer Beschriftung.

<ExampleFrame :code="iconsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Note" prefix-icon="edit_2" placeholder="Add a note." />
    <bo-textarea label="Reply" suffix-icon="send" placeholder="Write a reply." />
  </div>
</ExampleFrame>

## Deaktiviert und schreibgeschützt {#disabled-and-read-only}

Eine schreibgeschützte Textarea sieht aus wie eine aktive: Benutzer können sie fokussieren, den Text auswählen und kopieren, aber nicht ändern. Eine deaktivierte Textarea ist auf 50 % Deckkraft abgeblendet, kann keinen Fokus erhalten und wird nicht mit ihrem Formular gesendet.

<ExampleFrame :code="disabledExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-textarea label="Disabled" model-value="You can't change or copy this text." disabled />
    <bo-textarea label="Read-only" model-value="You can select and copy this text." read-only />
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
| `error`                                  | `string`                      | -                   | Die Fehlermeldung. Wenn du sie setzt, ist die Textarea ungültig, und die Meldung ersetzt `hint`.     |
| `state`                                  | `default \| valid \| invalid` | `'default'`         | Das Erscheinungsbild der Validierung.                                                                |
| `variant`                                | `default \| filled`           | `'default'`         | Die Oberfläche: transparent oder mit gedämpfter Füllung.                                             |
| `placeholder` / `name`                   | `string`                      | -                   | Der native Platzhalter und der Formularname.                                                         |
| `rows`                                   | `number`                      | -                   | Die Anzahl der sichtbaren Zeilen. Wenn du sie nicht setzt, ist die Textarea mindestens 64px hoch.    |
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
