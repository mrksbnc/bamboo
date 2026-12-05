---
title: Input OTP
description: Gib ein Einmalpasswort in separaten Feldern ein.
category: form
tags: [input-otp, otp, verification]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoInputOtp } from '@mrksbnc/bamboo-vue';

const code = ref('');
const completed = ref('');
const recovery = ref('');
const grouped = ref('');
const example = `<div class="grid gap-2">
  <bo-input-otp
    v-model="code"
    label="Verification code"
    hint="Enter the code sent to your email."
    @complete="completed = $event"
  />
  <span class="text-sm text-bo-muted-foreground">
    {{ completed ? \`Completed: \${completed}\` : 'Waiting for code' }}
  </span>
</div>`;
const groupExample = `<bo-input-otp v-model="grouped" :group-size="3" label="Sign-in code" />`;
const passwordExample = `<bo-input-otp
  v-model="recovery"
  type="password"
  :length="4"
  label="Recovery code"
  error="The code is incorrect."
/>`;
</script>

# Input OTP

Verwende `bo-input-otp` für kurze Bestätigungscodes. Die Komponente rendert ein Feld pro Zeichen und unterstützt Tippen, Navigation mit den Pfeiltasten, die Rücktaste, Einfügen und das automatische Ausfüllen von Einmalcodes.

## Verwendung {#usage}

Die Komponente löst `complete` mit dem vollständigen Code aus, wenn die letzte Zelle ausgefüllt ist, mit oder ohne `v-model`.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-input-otp
      v-model="code"
      label="Verification code"
      hint="Enter the code sent to your email."
      @complete="completed = $event"
    />
    <span class="text-sm text-bo-muted-foreground">{{ completed ? `Completed: ${completed}` : 'Waiting for code' }}</span>
  </div>
</ExampleFrame>

## Gruppen {#groups}

Wenn du `group-size` setzt, werden die Zellen in Gruppen mit einem Trennzeichen dazwischen aufgeteilt.

<ExampleFrame :code="groupExample">
  <bo-input-otp v-model="grouped" :group-size="3" label="Sign-in code" />
</ExampleFrame>

## Passwortmodus und Fehler {#password-mode-and-errors}

Setze `type="password"`, um die Zeichen zu maskieren. Wenn du `error` setzt, rendert jede Zelle den Rahmen für ungültige Eingaben und `aria-invalid="true"`.

<ExampleFrame :code="passwordExample">
  <bo-input-otp v-model="recovery" type="password" :length="4" label="Recovery code" error="The code is incorrect." />
</ExampleFrame>

## Verwendung mit einem Formularfeld {#use-with-a-form-field}

Die erste Zelle trägt `id`, und die anderen Zellen erhalten `<id>-2`, `<id>-3` und so weiter. Wenn du die `id` aus einem Slot von `bo-form-field` übergibst, verweist die Beschriftung des Felds auf die erste Zelle.

## API {#api}

### Props {#props}

| Prop                                               | Typ                             | Standardwert            | Beschreibung                                                                                           |
| -------------------------------------------------- | ------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `id` / `dataTestId`                                | `string`                        | Automatisch erzeugt     | Die ID der ersten Zelle und die Test-ID des Wurzelelements.                                            |
| `modelValue`                                       | `string`                        | `''`                    | Der mit `v-model` gebundene Code.                                                                      |
| `length`                                           | `number`                        | `6`                     | Die Anzahl der Zellen.                                                                                 |
| `groupSize`                                        | `number`                        | -                       | Die Anzahl der Zellen pro Gruppe. Wenn du die Prop nicht setzt, bilden die Zellen eine einzige Gruppe. |
| `type`                                             | `text \| password`              | `'text'`                | Der Eingabetyp jeder Zelle. `password` maskiert die Zeichen.                                           |
| `pattern` / `inputMode`                            | `string` / nativer Eingabemodus | `'[0-9]'` / `'numeric'` | Das Muster, dem jedes Zeichen entsprechen muss, und der Hinweis für die virtuelle Tastatur.            |
| `name`                                             | `string`                        | -                       | Der Formularname eines versteckten Eingabefelds, das den gesamten Code enthält.                        |
| `autocomplete`                                     | `string`                        | `'one-time-code'`       | Der Hinweis zum automatischen Ausfüllen für die erste Zelle.                                           |
| `placeholder`                                      | `string`                        | -                       | Das Zeichen, das in jeder leeren Zelle steht, zum Beispiel `○`.                                        |
| `label`                                            | `string`                        | -                       | Die sichtbare Beschriftung.                                                                            |
| `description` / `hint`                             | `string`                        | -                       | Der ergänzende Text unter den Zellen.                                                                  |
| `error`                                            | `string`                        | -                       | Die Fehlermeldung. Wenn du sie setzt, sind die Zellen ungültig.                                        |
| `required` / `disabled` / `readOnly`               | `boolean`                       | `false`                 | Bei `true` sind die Zellen erforderlich, deaktiviert oder schreibgeschützt.                            |
| `autofocus`                                        | `boolean`                       | `false`                 | Bei `true` erhält die erste Zelle beim Mounten den Fokus.                                              |
| `role`                                             | `string`                        | `'group'`               | Die ARIA-Rolle des Elements um die Zellen.                                                             |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`                        | -                       | Der zugängliche Name und die Beschreibung.                                                             |
| `ariaInvalid`                                      | `boolean \| string`             | -                       | Der ungültige Zustand. Bei `true` oder `'true'` rendern die Zellen den Rahmen für ungültige Eingaben.  |

### Events und Methoden {#events-and-methods}

| Name                | Art                     | Beschreibung                                     |
| ------------------- | ----------------------- | ------------------------------------------------ |
| `update:modelValue` | Event                   | Der Code hat sich geändert.                      |
| `complete`          | `(value: string)` Event | Jede Zelle enthält ein Zeichen.                  |
| `focus` / `blur`    | Event                   | Eine Zelle hat den Fokus erhalten oder verloren. |
| `focus`             | bereitgestellte Methode | Verschiebt den Fokus in die erste Zelle.         |
