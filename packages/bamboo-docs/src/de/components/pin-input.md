---
title: PIN Input
description: Geben Sie eine kurze PIN oder einen Code in separaten Zellen ein.
category: form
tags: [pin-input, pin, verification]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoPinInput } from '@mrksbnc/bamboo-vue';

const pin = ref('');
const completed = ref('');
const masked = ref('');
const example = `<div class="grid gap-2">
  <bo-pin-input v-model="pin" label="Verification code" @complete="completed = $event" />
  <span class="text-sm text-bo-muted-foreground">
    {{ completed ? \`Completed: \${completed}\` : 'Waiting for code' }}
  </span>
</div>`;
const maskedExample = `<bo-pin-input v-model="masked" type="password" :length="4" label="Card PIN" placeholder="○" />`;
const errorExample = `<bo-pin-input model-value="48" :length="4" label="Code" error="The code is incorrect." />`;
</script>

# PIN Input

Verwenden Sie `bo-pin-input` für kurze numerische oder alphanumerische Codes. Die Komponente rendert eine Zelle pro Zeichen, jede in einem eigenen Feld, und unterstützt Tippen, Navigation mit den Pfeiltasten, die Rücktaste und Einfügen. Standardmäßig hat sie 6 sichtbare Zellen, genau wie `bo-input-otp`.

## Verwendung {#usage}

Die Komponente löst `complete` mit dem vollständigen Wert aus, wenn die letzte Zelle ausgefüllt ist, mit oder ohne `v-model`.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-pin-input v-model="pin" label="Verification code" @complete="completed = $event" />
    <span class="text-sm text-bo-muted-foreground">{{ completed ? `Completed: ${completed}` : 'Waiting for code' }}</span>
  </div>
</ExampleFrame>

## Maskierte PIN {#masked-pin}

Die Zeichen sind standardmäßig sichtbar. Setzen Sie `type="password"`, um sie zu maskieren, und verwenden Sie `placeholder`, um leere Zellen zu kennzeichnen.

<ExampleFrame :code="maskedExample">
  <div class="grid gap-2">
    <bo-pin-input v-model="masked" type="password" :length="4" label="Card PIN" placeholder="○" />
  </div>
</ExampleFrame>

## Fehler {#errors}

Wenn Sie `error` setzen, rendert jede Zelle den Rahmen für ungültige Eingaben und `aria-invalid="true"`.

<ExampleFrame :code="errorExample">
  <div class="grid gap-2">
    <bo-pin-input model-value="48" :length="4" label="Code" error="The code is incorrect." />
  </div>
</ExampleFrame>

## Verwendung mit einem Formularfeld {#use-with-a-form-field}

Die erste Zelle trägt die `id`, die übrigen Zellen erhalten `<id>-2`, `<id>-3` und so weiter. Wenn Sie die `id` aus einem `bo-form-field`-Slot übergeben, verweist die Beschriftung des Felds auf die erste Zelle. Nur die erste Zelle sendet den `name`.

## API {#api}

### Props {#props}

| Prop                                               | Typ                             | Standardwert            | Beschreibung                                                                                          |
| -------------------------------------------------- | ------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`                        | Automatisch erzeugt     | Die ID der ersten Zelle und die Test-ID des Wurzelelements.                                           |
| `modelValue`                                       | `string`                        | `''`                    | Der Wert, gebunden mit `v-model`.                                                                     |
| `length`                                           | `number`                        | `6`                     | Die Anzahl der Zellen.                                                                                |
| `type`                                             | `text \| password`              | `'text'`                | Der Eingabetyp jeder Zelle. `password` maskiert die Zeichen.                                          |
| `pattern` / `inputMode`                            | `string` / nativer Eingabemodus | `'[0-9]'` / `'numeric'` | Das Muster, dem jedes Zeichen entsprechen muss, und der Hinweis für die virtuelle Tastatur.           |
| `placeholder`                                      | `string`                        | -                       | Der Platzhalter, der in leeren Zellen angezeigt wird.                                                 |
| `name`                                             | `string`                        | -                       | Der Formularname der ersten Zelle.                                                                    |
| `label`                                            | `string`                        | -                       | Die sichtbare Beschriftung.                                                                           |
| `description` / `hint`                             | `string`                        | -                       | Der ergänzende Text unter den Zellen.                                                                 |
| `error`                                            | `string`                        | -                       | Die Fehlermeldung. Wenn Sie sie setzen, sind die Zellen ungültig.                                     |
| `required` / `disabled` / `readOnly`               | `boolean`                       | `false`                 | Bei `true` sind die Zellen erforderlich, deaktiviert oder schreibgeschützt.                           |
| `autofocus`                                        | `boolean`                       | `false`                 | Bei `true` erhält die erste Zelle beim Einbinden den Fokus.                                           |
| `role`                                             | `string`                        | `'group'`               | Die ARIA-Rolle des Elements um die Zellen.                                                            |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`                        | -                       | Der zugängliche Name und die Beschreibung.                                                            |
| `ariaInvalid`                                      | `boolean \| string`             | -                       | Der ungültige Zustand. Bei `true` oder `'true'` rendern die Zellen den Rahmen für ungültige Eingaben. |

### Events und Methoden {#events-and-methods}

| Name                | Art                     | Beschreibung                                     |
| ------------------- | ----------------------- | ------------------------------------------------ |
| `update:modelValue` | Event                   | Der Wert hat sich geändert.                      |
| `complete`          | `(value: string)` Event | Jede Zelle enthält ein Zeichen.                  |
| `focus` / `blur`    | Event                   | Eine Zelle hat den Fokus erhalten oder verloren. |
| `focus`             | bereitgestellte Methode | Verschiebt den Fokus auf die erste Zelle.        |
