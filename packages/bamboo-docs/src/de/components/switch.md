---
title: Switch
description: Schalten Sie eine einzelne Einstellung ein oder aus.
category: form
tags: [switch, form, input]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoSwitch } from '@mrksbnc/bamboo-vue';

const enabled = ref(true);
const locked = true;

const example = `<bo-switch
  v-model="enabled"
  label="Email notifications"
  description="Receive project updates by email."
/>`;

const controlledExample = `<bo-switch :model-value="locked" label="Required by your organization" />
<bo-switch :default-value="true" label="Starts on, then manages itself" />`;

const sizesExample = `<bo-switch v-model="enabled" size="sm" label="Small" />
<bo-switch v-model="enabled" label="Default" />`;

const statesExample = `<bo-switch v-model="enabled" label="Vertical" orientation="vertical" />
<bo-switch label="Unavailable" disabled />
<bo-switch v-model="enabled" custom-color="#16a34a" label="Custom color" />`;
</script>

# Switch

Verwenden Sie `bo-switch` für eine Einstellung, die sofort wirksam wird, mit optionaler Beschriftung und Beschreibung.

## Verwendung {#usage}

Binden Sie den Zustand mit `v-model`. Ein Klick auf die Beschriftung schaltet den Switch um.

<ExampleFrame :code="example">
  <bo-switch
    v-model="enabled"
    label="Email notifications"
    description="Receive project updates by email."
  />
</ExampleFrame>

## Gesteuert und ungesteuert {#controlled-and-uncontrolled}

Wenn Sie `modelValue` übergeben, über `v-model` oder einseitig mit `:model-value`, steuert die übergeordnete Komponente den Switch: Ein Klick löst `update:modelValue` aus, und der Switch zeigt den neuen Zustand erst an, wenn die übergeordnete Komponente ihn zurückgibt. Wenn Sie `modelValue` nicht übergeben, verwaltet der Switch seinen eigenen Zustand und startet mit `defaultValue`.

<ExampleFrame :code="controlledExample">
  <div class="grid gap-3">
    <bo-switch :model-value="locked" label="Required by your organization" />
    <bo-switch :default-value="true" label="Starts on, then manages itself" />
  </div>
</ExampleFrame>

## Größen {#sizes}

Setzen Sie `size="sm"` für kompakte Layouts, zum Beispiel eine Einstellungsliste in einem Popover.

<ExampleFrame :code="sizesExample">
  <div class="grid gap-3">
    <bo-switch v-model="enabled" size="sm" label="Small" />
    <bo-switch v-model="enabled" label="Default" />
  </div>
</ExampleFrame>

## Ausrichtung und Zustände {#orientation-and-states}

Setzen Sie `orientation="vertical"`, um die Beschriftung unter dem Bedienelement zu platzieren. Wenn Sie `disabled` setzen, werden das Bedienelement und seine Beschriftung abgeblendet. Setzen Sie `custom-color` auf eine Farbe, um die Farbe der aktivierten Schiene zu ersetzen, oder auf ein Objekt, um Farben pro Teil und Zustand festzulegen.

<ExampleFrame :code="statesExample">
  <div class="grid gap-4">
    <bo-switch v-model="enabled" label="Vertical" orientation="vertical" />
    <bo-switch label="Unavailable" disabled />
    <bo-switch v-model="enabled" custom-color="#16a34a" label="Custom color" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Bedienelement ist eine Schaltfläche mit der Rolle `switch` und `aria-checked`. Die Leertaste und die Eingabetaste schalten es um.
- `label` ist ein natives `label`-Element für die Schaltfläche, und `description` ist über `aria-describedby` verknüpft.
- Wenn keine sichtbare Beschriftung vorhanden ist, setzen Sie `aria-label`.

## API-Referenz {#api-reference}

### Props {#props}

| Prop               | Typ                              | Standardwert        | Beschreibung                                                                                           |
| ------------------ | -------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------ |
| `id`               | `string`                         | Automatisch erzeugt | Die ID der Switch-Schaltfläche.                                                                        |
| `dataTestId`       | `string`                         | Automatisch erzeugt | Die Test-ID des Wurzelelements.                                                                        |
| `modelValue`       | `boolean`                        | -                   | Der aktivierte Zustand. Wenn Sie ihn übergeben, steuert die übergeordnete Komponente den Switch.       |
| `defaultValue`     | `boolean`                        | `false`             | Der anfängliche Zustand, wenn Sie `modelValue` nicht übergeben.                                        |
| `orientation`      | `'horizontal' \| 'vertical'`     | `'horizontal'`      | Die Richtung des Bedienelements und seiner Beschriftung.                                               |
| `size`             | `'sm' \| 'default'`              | `'default'`         | Die Größe der Schiene und des Griffs.                                                                  |
| `label`            | `string`                         | -                   | Die sichtbare Beschriftung. Ein Klick darauf schaltet den Switch um.                                   |
| `description`      | `string`                         | -                   | Der ergänzende Text unter der Beschriftung.                                                            |
| `disabled`         | `boolean`                        | `false`             | Bei `true` kann der Switch weder den Fokus erhalten noch umgeschaltet werden.                          |
| `required`         | `boolean`                        | `false`             | Bei `true` wird der Switch als erforderlich markiert.                                                  |
| `name`             | `string`                         | -                   | Das Attribut `name` der Switch-Schaltfläche.                                                           |
| `value`            | `string`                         | -                   | Das Attribut `value` der Switch-Schaltfläche.                                                          |
| `customColor`      | `string \| BoSwitchCustomColors` | -                   | Die eigene Farbe der aktivierten Schiene oder Farben pro Teil und Zustand.                             |
| `customThumbColor` | `string`                         | -                   | Die Farbe des Griffs in beiden Zuständen.                                                              |
| `role`             | `string`                         | `'switch'`          | Die ARIA-Rolle der Schaltfläche.                                                                       |
| `ariaLabel`        | `string`                         | -                   | Der zugängliche Name des Switches. Verwenden Sie ihn, wenn keine sichtbare Beschriftung vorhanden ist. |
| `ariaLabelledBy`   | `string`                         | -                   | Die IDs der Elemente, die den Switch beschriften.                                                      |
| `ariaDescribedBy`  | `string`                         | -                   | Die IDs zusätzlicher Elemente, die den Switch beschreiben.                                             |
| `ariaInvalid`      | `boolean \| string`              | -                   | Markiert den Switch ohne Fehlermeldung als ungültig.                                                   |

`BoSwitchCustomColors` hat die optionalen Felder `background`, `checkedBackground`, `border`, `thumb`, `checkedThumb` und `text`.

### Events {#events}

| Event               | Payload   | Beschreibung                                     |
| ------------------- | --------- | ------------------------------------------------ |
| `update:modelValue` | `boolean` | Der Switch löst es aus, wenn Sie ihn umschalten. |

### Slots {#slots}

| Name      | Beschreibung                                                        |
| --------- | ------------------------------------------------------------------- |
| `default` | Der zusätzliche Inhalt unter der Beschriftung und der Beschreibung. |
