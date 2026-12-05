---
title: Tags Input
description: Geben Sie mehrere Text-Tokens ein, und entfernen Sie sie.
category: form
tags: [tags-input, input, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTagsInput } from '@mrksbnc/bamboo-vue';

const tags = ref(['Vue']);
const keywords = ref(['design', 'docs']);
const example = `<div class="grid w-full max-w-md gap-2">
  <bo-tags-input
    v-model="tags"
    label="Technologies"
    placeholder="Add a tag"
    hint="Press Enter or type a comma."
  />
  <span class="text-sm text-bo-muted-foreground">{{ tags.join(', ') }}</span>
</div>`;
const limitsExample = `<div class="w-full max-w-md">
  <bo-tags-input
    v-model="keywords"
    label="Keywords"
    placeholder="Add a keyword"
    hint="Up to 3 keywords, separated by semicolons."
    :max-tags="3"
    :delimiters="[';']"
  />
</div>`;
</script>

# Tags Input

Verwenden Sie `bo-tags-input`, wenn Benutzer eine Liste kurzer Textwerte eingeben. Die Eingabetaste oder ein Trennzeichen fügt den eingegebenen Text als Tag hinzu, und die Rücktaste in einem leeren Eingabefeld entfernt das letzte Tag.

## Verwendung {#usage}

<ExampleFrame :code="example">
  <div class="grid w-full max-w-md gap-2">
    <bo-tags-input
      v-model="tags"
      label="Technologies"
      placeholder="Add a tag"
      hint="Press Enter or type a comma."
    />
    <span class="text-sm text-bo-muted-foreground">{{ tags.join(', ') }}</span>
  </div>
</ExampleFrame>

## Grenzen und Trennzeichen {#limits-and-delimiters}

Verwenden Sie `max-tags`, um die Anzahl der Tags zu begrenzen, und `delimiters`, um die Zeichen zu ändern, die ein Tag hinzufügen. Wenn der Benutzer mehrere durch Trennzeichen getrennte Werte einfügt, wird jeder Wert bis zur Grenze hinzugefügt, und Text, der nicht mehr passt, bleibt im Eingabefeld.

<ExampleFrame :code="limitsExample">
  <div class="w-full max-w-md">
    <bo-tags-input
      v-model="keywords"
      label="Keywords"
      placeholder="Add a keyword"
      hint="Up to 3 keywords, separated by semicolons."
      :max-tags="3"
      :delimiters="[';']"
    />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Die Tags und das Eingabefeld befinden sich in einem `role="group"`-Element, das durch die Beschriftung benannt wird oder durch `aria-label`, wenn keine Beschriftung vorhanden ist.
- Das Eingabefeld ist ein einfaches Textfeld. Es trägt die `id`, sodass eine `bo-form-field`-Beschriftung darauf verweist.
- Jedes Tag hat eine Entfernen-Schaltfläche mit dem Namen `Remove <tag>`, zum Beispiel „Remove Vue“.

## API {#api}

### Props {#props}

| Prop                                               | Typ                  | Standardwert        | Beschreibung                                                                                         |
| -------------------------------------------------- | -------------------- | ------------------- | ---------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`             | Automatisch erzeugt | Die ID des Texteingabefelds und die Test-ID des Wurzelelements.                                      |
| `modelValue`                                       | `string[]`           | `[]`                | Die Tags, gebunden mit `v-model`.                                                                    |
| `placeholder`                                      | `string`             | -                   | Der Platzhalter des Texteingabefelds.                                                                |
| `delimiters`                                       | `string[]`           | `[',']`             | Die Zeichen, die den eingegebenen Text als Tag hinzufügen.                                           |
| `maxTags`                                          | `number`             | -                   | Die maximale Anzahl an Tags.                                                                         |
| `allowDuplicates`                                  | `boolean`            | `false`             | Bei `true` kann derselbe Text mehrmals hinzugefügt werden.                                           |
| `inputMode`                                        | nativer Eingabemodus | `'text'`            | Der Hinweis für die virtuelle Tastatur.                                                              |
| `name`                                             | `string`             | -                   | Der Formularname. Die Tags werden mit dem ersten Trennzeichen verbunden gesendet.                    |
| `label`                                            | `string`             | -                   | Die sichtbare Beschriftung.                                                                          |
| `description` / `hint`                             | `string`             | -                   | Der ergänzende Text unter dem Feld.                                                                  |
| `error`                                            | `string`             | -                   | Die Fehlermeldung. Wenn Sie sie setzen, ist das Feld ungültig, und die Meldung ersetzt andere Texte. |
| `required`                                         | `boolean`            | `false`             | Bei `true` benötigt das Feld mindestens ein Tag, und die Beschriftung zeigt eine Markierung an.      |
| `disabled` / `readOnly`                            | `boolean`            | `false`             | Bei `true` kann der Benutzer keine Tags hinzufügen oder entfernen.                                   |
| `autofocus`                                        | `boolean`            | `false`             | Bei `true` erhält das Texteingabefeld beim Einbinden den Fokus.                                      |
| `role`                                             | `string`             | -                   | Die ARIA-Rolle des Texteingabefelds. Lassen Sie sie für ein einfaches Textfeld weg.                  |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`             | -                   | Der zugängliche Name und die Beschreibung.                                                           |
| `ariaInvalid`                                      | `boolean \| string`  | -                   | Der ungültige Zustand. Bei `true` oder `'true'` rendert das Feld den Rahmen für ungültige Eingaben.  |

### Events und Methoden {#events-and-methods}

| Name                             | Art                      | Beschreibung                                                         |
| -------------------------------- | ------------------------ | -------------------------------------------------------------------- |
| `update:modelValue`              | Event                    | Die Tags haben sich geändert.                                        |
| `focus` / `blur`                 | Event                    | Das Texteingabefeld hat das Event ausgelöst.                         |
| `focus` / `addTag` / `removeTag` | bereitgestellte Methoden | Fokussiert das Eingabefeld oder fügt ein Tag hinzu bzw. entfernt es. |
