---
title: Collapsible
description: Blenden Sie einen Inhaltsbereich ein und aus.
category: navigation
tags: [collapsible, disclosure]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCollapsible } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const basicExample = `<bo-collapsible v-model:open="open" label="Account details">
  <p>Additional account information.</p>
</bo-collapsible>`;
const customExample = `<bo-collapsible v-model:open="open">
  <template #trigger>Advanced settings</template>
  <p>Optional settings.</p>
</bo-collapsible>`;
</script>

# Collapsible

Verwenden Sie `bo-collapsible` für einen einzelnen, unabhängigen aufklappbaren Bereich. Verwenden Sie [`Accordion`](./accordion) für eine Sammlung von Elementen.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-collapsible v-model:open="open" label="Account details">
    <p>Additional account information.</p>
  </bo-collapsible>
</ExampleFrame>

## Benutzerdefinierter Auslöser {#custom-trigger}

Ersetzen Sie die Standardbeschriftung über den Slot `trigger`. Verwenden Sie `disabled`, um das Umschalten zu verhindern.

<ExampleFrame :code="customExample">
  <bo-collapsible v-model:open="open">
    <template #trigger>Advanced settings</template>
    <p>Optional settings.</p>
  </bo-collapsible>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Auslöser ist eine Schaltfläche mit `aria-expanded` und `aria-controls`. Die Tasten <kbd>Enter</kbd> und <kbd>Space</kbd> schalten ihn um.
- Geschlossener Inhalt wird mit `display: none` ausgeblendet und kann daher keinen Fokus erhalten.
- Der Inhalt hat `role="region"` ohne Namen. Setzen Sie bei kurzem Inhalt `role="group"`, damit er nicht zu einer Landmark wird.

## API-Referenz {#api-reference}

| Prop / Event / Slot  | Typ       | Standardwert        | Beschreibung                                       |
| -------------------- | --------- | ------------------- | -------------------------------------------------- |
| `id` / `dataTestId`  | `string`  | Automatisch erzeugt | Attribute des Wurzelelements.                      |
| `open`               | `boolean` | `false`             | Sichtbarkeit für `v-model:open`.                   |
| `label`              | `string`  | -                   | Standardtext des Auslösers.                        |
| `disabled`           | `boolean` | `false`             | Verhindert das Umschalten.                         |
| `role` / `ariaLabel` | `string`  | `region` / -        | Semantik von Inhalt und Auslöser.                  |
| `update:open`        | Event     | -                   | Wird ausgelöst, wenn sich die Sichtbarkeit ändert. |
| `trigger`            | Slot      | -                   | Benutzerdefinierter Inhalt des Auslösers.          |
| `default`            | Slot      | -                   | Ein- und ausblendbarer Inhalt.                     |
