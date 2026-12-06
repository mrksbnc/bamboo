---
title: Label
description: Benenne ein Formularelement mit einer barrierefreien Beschriftung.
category: form
tags: [label, form, accessibility]
---

<script setup lang="ts">
import { BoIcon, BoInput, BoLabel } from '@mrksbnc/bamboo-vue';

const example = `<div class="grid w-full max-w-sm gap-2">
  <bo-label for="label-docs-email" required>Email</bo-label>
  <bo-input id="label-docs-email" placeholder="you@example.com" />
</div>`;
const sizeExample = `<div class="flex flex-wrap items-center gap-4">
  <bo-label size="sm">Small</bo-label>
  <bo-label>Default</bo-label>
  <bo-label size="lg">Large</bo-label>
</div>`;
const disabledExample = `<div class="grid w-full max-w-sm gap-2">
  <bo-label for="label-docs-company" disabled>Company</bo-label>
  <bo-input id="label-docs-company" model-value="Acme Inc." disabled />
</div>`;
const iconExample = `<div class="grid w-full max-w-sm gap-2">
  <bo-label for="label-docs-password">
    <bo-icon icon="lock" aria-hidden="true" />
    Password
  </bo-label>
  <bo-input id="label-docs-password" type="password" />
</div>`;
</script>

# Label

Verwende `bo-label`, um ein Formularelement zu benennen. Die Komponente rendert ein natives `<label>` mit Text in 14 px und mittlerer Schriftstärke, einer Zeilenhöhe von 1 und einem Abstand von 8 px zwischen einem Symbol und dem Text. Die anderen Bamboo-Formularelemente verwenden sie für ihre Prop `label`, sodass eigenständige Beschriftungen mit ihnen übereinstimmen.

## Verwendung {#usage}

Setze `for` auf die ID des Bedienelements. Wenn du `required` setzt, folgt ein Sternchen in der Farbe `destructive` direkt auf den Text. Das Sternchen ist für assistive Technologien ausgeblendet. Setze daher `required` auch auf dem Bedienelement.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-email" required>Email</bo-label>
    <bo-input id="label-docs-email" placeholder="you@example.com" />
  </div>
</ExampleFrame>

## Größen {#sizes}

Setze `size` auf `sm`, `default` oder `lg` für Text in 12 px, 14 px oder 16 px. Passe die Größe der Beschriftung an das Bedienelement an, das sie benennt.

<ExampleFrame :code="sizeExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-label size="sm">Small</bo-label>
    <bo-label>Default</bo-label>
    <bo-label size="lg">Large</bo-label>
  </div>
</ExampleFrame>

## Deaktivierter Zustand {#disabled-state}

Wenn du `disabled` setzt, wird die Beschriftung abgeblendet und zeigt den Cursor für nicht erlaubte Aktionen, passend zu einem deaktivierten Bedienelement. Setze `disabled` auch auf dem Bedienelement.

<ExampleFrame :code="disabledExample">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-company" disabled>Company</bo-label>
    <bo-input id="label-docs-company" model-value="Acme Inc." disabled />
  </div>
</ExampleFrame>

## Mit einem Symbol {#with-an-icon}

Platziere ein Symbol vor dem Text im Standard-Slot. Die Beschriftung fügt einen Abstand von 8 px zwischen beiden ein. Blende ein dekoratives Symbol mit `aria-hidden="true"` aus.

<ExampleFrame :code="iconExample">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-password">
      <bo-icon icon="lock" aria-hidden="true" />
      Password
    </bo-label>
    <bo-input id="label-docs-password" type="password" />
  </div>
</ExampleFrame>

## API {#api}

### Props {#props}

| Prop                | Typ                   | Standardwert        | Beschreibung                                                                                   |
| ------------------- | --------------------- | ------------------- | ---------------------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`              | Automatisch erzeugt | Die ID und die Test-ID der Beschriftung.                                                       |
| `for`               | `string`              | -                   | Die ID des Bedienelements, das die Beschriftung benennt.                                       |
| `required`          | `boolean`             | `false`             | Bei `true` folgt ein Sternchen in der Farbe `destructive` auf den Text.                        |
| `disabled`          | `boolean`             | `false`             | Bei `true` wird die Beschriftung abgeblendet und zeigt den Cursor für nicht erlaubte Aktionen. |
| `size`              | `sm \| default \| lg` | `'default'`         | Die Textgröße: 12 px, 14 px oder 16 px.                                                        |
| `role`              | `string`              | -                   | Die ARIA-Rolle der Beschriftung.                                                               |
| `ariaLabel`         | `string`              | -                   | Der zugängliche Name, wenn er vom sichtbaren Text abweichen muss.                              |

### Slots {#slots}

| Name      | Beschreibung                                                         |
| --------- | -------------------------------------------------------------------- |
| `default` | Der Text der Beschriftung und ein optionales vorangestelltes Symbol. |
