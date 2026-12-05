---
title: Label
description: Benennen Sie ein Formularelement mit einer barrierefreien Beschriftung.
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
  <bo-label disabled>Disabled</bo-label>
</div>`;
const iconExample = `<bo-label>
  <bo-icon icon="lock" aria-hidden="true" />
  Password
</bo-label>`;
</script>

# Label

Verwenden Sie `bo-label`, um ein Formularelement zu benennen. Die Komponente rendert ein natives `<label>` mit Text in 14 px und mittlerer Schriftstärke, einer Zeilenhöhe von 1 und einem Abstand von 8 px zwischen einem Symbol und dem Text. Die anderen Bamboo-Formularelemente verwenden sie für ihre Prop `label`, sodass eigenständige Beschriftungen mit ihnen übereinstimmen.

## Verwendung {#usage}

Setzen Sie `for` auf die ID des Bedienelements. Wenn Sie `required` setzen, folgt ein Sternchen in der Farbe `destructive` direkt auf den Text. Das Sternchen ist für assistive Technologien ausgeblendet. Setzen Sie daher `required` auch auf dem Bedienelement.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-sm gap-2">
    <bo-label for="label-docs-email" required>Email</bo-label>
    <bo-input id="label-docs-email" placeholder="you@example.com" />
  </div>
</ExampleFrame>

## Größen und deaktivierter Zustand {#sizes-and-disabled-state}

Wenn Sie `disabled` setzen, wird die Beschriftung abgeblendet, passend zu einem deaktivierten Bedienelement.

<ExampleFrame :code="sizeExample">
  <div class="flex flex-wrap items-center gap-4">
    <bo-label size="sm">Small</bo-label>
    <bo-label>Default</bo-label>
    <bo-label size="lg">Large</bo-label>
    <bo-label disabled>Disabled</bo-label>
  </div>
</ExampleFrame>

## Mit einem Symbol {#with-an-icon}

<ExampleFrame :code="iconExample">
  <bo-label>
    <bo-icon icon="lock" aria-hidden="true" />
    Password
  </bo-label>
</ExampleFrame>

## API {#api}

### Props {#props}

| Prop                | Typ                   | Standardwert        | Beschreibung                                                                 |
| ------------------- | --------------------- | ------------------- | ---------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`              | Automatisch erzeugt | Die ID und die Test-ID der Beschriftung.                                     |
| `for`               | `string`              | -                   | Die ID des Bedienelements, das die Beschriftung benennt.                     |
| `required`          | `boolean`             | `false`             | Bei `true` folgt ein Sternchen in der Farbe `destructive` auf den Text.      |
| `disabled`          | `boolean`             | `false`             | Bei `true` wird die Beschriftung abgeblendet und ignoriert Zeigerereignisse. |
| `size`              | `sm \| default \| lg` | `'default'`         | Die Textgröße: 12 px, 14 px oder 16 px.                                      |
| `role`              | `string`              | -                   | Die ARIA-Rolle der Beschriftung.                                             |
| `ariaLabel`         | `string`              | -                   | Der zugängliche Name, wenn er vom sichtbaren Text abweichen muss.            |

### Slots {#slots}

| Name      | Beschreibung                                                         |
| --------- | -------------------------------------------------------------------- |
| `default` | Der Text der Beschriftung und ein optionales vorangestelltes Symbol. |
