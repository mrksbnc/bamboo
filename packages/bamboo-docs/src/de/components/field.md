---
title: Field
description: Ordnen Sie ein Steuerelement mit seiner Beschriftung, Beschreibung und seinen Fehlern an.
category: form
tags:
  - field
  - form
  - label
  - fieldset
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCheckbox, BoField, BoFieldGroup, BoFieldSeparator, BoFieldSet, BoInput, BoSwitch } from '@mrksbnc/bamboo-vue';

const name = ref('');
const digest = ref(true);
const terms = ref(false);
const street = ref('');
const errors = ['Use at least 8 characters.', 'Use at least one number.'];

const basicExample = `<bo-field
  v-slot="field"
  label="Display name"
  description="Other members see this name."
>
  <bo-input v-bind="field" v-model="name" full-width />
</bo-field>`;

const errorExample = `<bo-field
  v-slot="field"
  label="Password"
  :error="['Use at least 8 characters.', 'Use at least one number.']"
>
  <bo-input v-bind="field" type="password" full-width />
</bo-field>`;

const horizontalExample = `<bo-field-group>
  <bo-field
    v-slot="field"
    orientation="horizontal"
    label="Weekly digest"
    description="One email each Monday."
  >
    <bo-switch v-bind="field" v-model="digest" />
  </bo-field>
  <bo-field
    v-slot="field"
    orientation="horizontal"
    control-position="start"
    label="Accept the terms"
  >
    <bo-checkbox v-bind="field" v-model="terms" />
  </bo-field>
</bo-field-group>`;

const setExample = `<bo-field-set
  legend="Delivery address"
  description="Where the order goes."
>
  <bo-field-group>
    <bo-field v-slot="field" label="Street">
      <bo-input v-bind="field" v-model="street" full-width />
    </bo-field>
    <bo-field-separator label="Or pick up" />
    <bo-field v-slot="field" label="Store">
      <bo-input v-bind="field" full-width />
    </bo-field>
  </bo-field-group>
</bo-field-set>`;
</script>

# Field

Verwenden Sie `bo-field`, um ein Steuerelement mit seiner Beschriftung, Beschreibung und seinen Fehlern anzuordnen. Kombinieren Sie Felder mit `bo-field-group`, `bo-field-set` und `bo-field-separator`.

[`bo-form-field`](./form) ist die Kurzform für einen Stapel vertikaler Felder. Verwenden Sie `bo-field` für horizontale und responsive Layouts, mehrere Fehler und Gruppen mit einer Legende.

## Grundlegende Verwendung {#basic-usage}

Der Standard-Slot erhält `id`, `ariaDescribedBy`, `ariaInvalid` und `disabled`. Binden Sie diese Werte mit `v-bind` an das Steuerelement, damit die Beschriftung darauf verweist und assistive Technologien seine Beschreibung und seine Fehler ansagen.

<ExampleFrame :code="basicExample">
  <bo-field v-slot="field" class="max-w-sm" label="Display name" description="Other members see this name.">
    <bo-input v-bind="field" v-model="name" full-width />
  </bo-field>
</ExampleFrame>

## Fehler {#errors}

Setzen Sie `error` auf eine Meldung oder eine Liste von Meldungen. Mehrere Meldungen werden als Liste gerendert. Leere Meldungen und Duplikate werden ignoriert.

<ExampleFrame :code="errorExample">
  <bo-field v-slot="field" class="max-w-sm" label="Password" :error="errors">
    <bo-input v-bind="field" type="password" full-width />
  </bo-field>
</ExampleFrame>

## Ausrichtung {#orientation}

Setzen Sie `orientation="horizontal"`, um das Steuerelement neben seine Beschriftung zu setzen, und `control-position="start"`, um es davor zu platzieren. Mit `orientation="responsive"` rückt das Steuerelement neben die Beschriftung, wenn die umgebende `bo-field-group` mindestens 28 rem breit ist.

<ExampleFrame :code="horizontalExample">
  <bo-field-group class="max-w-sm">
    <bo-field v-slot="field" orientation="horizontal" label="Weekly digest" description="One email each Monday.">
      <bo-switch v-bind="field" v-model="digest" />
    </bo-field>
    <bo-field v-slot="field" orientation="horizontal" control-position="start" label="Accept the terms">
      <bo-checkbox v-bind="field" v-model="terms" />
    </bo-field>
  </bo-field-group>
</ExampleFrame>

## Feldgruppe mit Legende {#field-set}

Verwenden Sie `bo-field-set` für zusammengehörige Steuerelemente, zum Beispiel eine Adresse oder eine Liste von Checkboxen. Die Legende benennt die Gruppe. Setzen Sie für eine kleine Gruppe `legend-variant="label"`.

<ExampleFrame :code="setExample">
  <bo-field-set class="max-w-sm" legend="Delivery address" description="Where the order goes.">
    <bo-field-group>
      <bo-field v-slot="field" label="Street">
        <bo-input v-bind="field" v-model="street" full-width />
      </bo-field>
      <bo-field-separator label="Or pick up" />
      <bo-field v-slot="field" label="Store">
        <bo-input v-bind="field" full-width />
      </bo-field>
    </bo-field-group>
  </bo-field-set>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Die Beschriftung verweist mit `for` auf das Steuerelement, und das Steuerelement erhält die ID `<id>-control`.
- Die Beschreibung und die Fehler stehen im Dokument vor dem Steuerelement und beschreiben es über `aria-describedby`.
- Fehler haben die Rolle `alert`, sodass assistive Technologien einen neu erscheinenden Fehler ansagen.
- `bo-field-set` rendert ein `fieldset` mit einer `legend`. Setzen Sie darauf `disabled`, um alle enthaltenen Steuerelemente zu deaktivieren.
- `disabled` auf `bo-field` blendet die Beschriftung ab und erreicht das Steuerelement über die Slot-Props. Ein Steuerelement, das diese nicht bindet, wird dadurch nicht deaktiviert.

## API-Referenz {#api-reference}

### Props von `bo-field` {#bo-field-props}

| Prop              | Typ                                          | Standardwert        | Beschreibung                                                             |
| ----------------- | -------------------------------------------- | ------------------- | ------------------------------------------------------------------------ |
| `id`              | `string`                                     | Automatisch erzeugt | Feld-ID. Die ID des Steuerelements ist `<id>-control`.                   |
| `dataTestId`      | `string`                                     | Automatisch erzeugt | Test-ID-Attribut.                                                        |
| `label`           | `string`                                     | -                   | Sichtbare Beschriftung.                                                  |
| `description`     | `string`                                     | -                   | Ergänzender Text.                                                        |
| `error`           | `string \| string[]`                         | -                   | Fehlermeldung oder Fehlermeldungen.                                      |
| `required`        | `boolean`                                    | `false`             | Zeigt eine Markierung für erforderliche Felder an.                       |
| `disabled`        | `boolean`                                    | `false`             | Blendet die Beschriftung ab und deaktiviert das gebundene Steuerelement. |
| `orientation`     | `'vertical' \| 'horizontal' \| 'responsive'` | `vertical`          | Wo sich das Steuerelement befindet.                                      |
| `controlPosition` | `'start' \| 'end'`                           | `end`               | Seite eines Steuerelements neben seiner Beschriftung.                    |

### Slots von `bo-field` {#bo-field-slots}

| Slot      | Props                                              | Beschreibung       |
| --------- | -------------------------------------------------- | ------------------ |
| `default` | `id`, `ariaDescribedBy`, `ariaInvalid`, `disabled` | Das Steuerelement. |

### Props von `bo-field-group` {#bo-field-group-props}

`id` und `dataTestId`. Der Standard-Slot enthält die Felder.

### Props von `bo-field-set` {#bo-field-set-props}

| Prop            | Typ                            | Standardwert        | Beschreibung                                         |
| --------------- | ------------------------------ | ------------------- | ---------------------------------------------------- |
| `id`            | `string`                       | Automatisch erzeugt | Element-ID.                                          |
| `dataTestId`    | `string`                       | Automatisch erzeugt | Test-ID-Attribut.                                    |
| `legend`        | `string`                       | -                   | Zugänglicher Name der Gruppe.                        |
| `legendVariant` | `'legend' \| 'label'`          | `legend`            | Größe der Legende.                                   |
| `description`   | `string`                       | -                   | Text unter der Legende.                              |
| `disabled`      | `boolean`                      | `false`             | Deaktiviert alle Steuerelemente in der Gruppe.       |
| `ariaLabel`     | `HTMLAttributes['aria-label']` | -                   | Zugänglicher Name, wenn keine Legende vorhanden ist. |

### Props von `bo-field-separator` {#bo-field-separator-props}

| Prop         | Typ      | Standardwert        | Beschreibung                 |
| ------------ | -------- | ------------------- | ---------------------------- |
| `id`         | `string` | Automatisch erzeugt | Element-ID.                  |
| `dataTestId` | `string` | Automatisch erzeugt | Test-ID-Attribut.            |
| `label`      | `string` | -                   | Text in der Mitte der Linie. |
