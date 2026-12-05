---
title: Toggle
description: Stellen Sie eine einzelne gedrückte oder nicht gedrückte Aktion dar.
category: form
tags:
  - toggle
  - pressed
  - keyboard
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoToggle } from '@mrksbnc/bamboo-vue';

const pressed = ref(false);
const keyboardPressed = ref(false);

const basicExample = `<div class="grid justify-items-start gap-2">
  <bo-toggle v-model="pressed">Notifications</bo-toggle>
  <span class="text-sm text-bo-muted-foreground">{{ pressed ? 'Pressed' : 'Not pressed' }}</span>
</div>`;

const variantsExample = `<div class="flex flex-wrap gap-2">
  <bo-toggle variant="default">Default</bo-toggle>
  <bo-toggle variant="outline">Outline</bo-toggle>
</div>`;

const sizesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-toggle size="sm" variant="outline" aria-label="Bold (small)">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
  <bo-toggle size="default" variant="outline" aria-label="Bold">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
  <bo-toggle size="lg" variant="outline" aria-label="Bold (large)">
    <bo-icon icon="bold" aria-hidden="true" />
  </bo-toggle>
</div>`;

const statesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-toggle disabled>Disabled</bo-toggle>
  <bo-toggle default-value>Initially pressed</bo-toggle>
  <bo-toggle :model-value="true">Pressed by the parent</bo-toggle>
</div>`;

const labelExample = `<div class="flex flex-wrap gap-2">
  <bo-toggle label="Label prop" />
  <bo-toggle>Default slot content</bo-toggle>
</div>`;

const keyboardExample = `<div class="grid justify-items-start gap-2">
  <bo-toggle v-model="keyboardPressed">Keyboard toggle</bo-toggle>
  <span class="text-sm text-bo-muted-foreground">{{ keyboardPressed ? 'On' : 'Off' }}</span>
</div>`;
</script>

# Toggle

Verwenden Sie `bo-toggle` für eine einzelne umkehrbare Aktion mit einem Ein- und einem Aus-Zustand, zum Beispiel eine Formatierungsoption oder einen Anzeigemodus. Verwenden Sie [Toggle Group](./toggle-group), wenn sich mehrere Toggles eine Auswahl teilen.

## Grundlegende Verwendung {#basic-usage}

Verwenden Sie `v-model`, um den gedrückten Zustand zu binden. Der Toggle löst `update:modelValue` aus, wenn Nutzer ihn aktivieren.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-start gap-2">
    <bo-toggle v-model="pressed">Notifications</bo-toggle>
    <span class="text-sm text-bo-muted-foreground">{{ pressed ? 'Pressed' : 'Not pressed' }}</span>
  </div>
</ExampleFrame>

## Varianten {#variants}

Die Variante `default` hat keinen Rahmen. Die Variante `outline` hat einen Rahmen und einen kleinen Schatten. Beide verwenden im gedrückten Zustand den Akzenthintergrund.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-2">
    <bo-toggle variant="default">Default</bo-toggle>
    <bo-toggle variant="outline">Outline</bo-toggle>
  </div>
</ExampleFrame>

## Größen {#sizes}

Die Größen sind `sm` (32 px), `default` (36 px) und `lg` (40 px). Ein Toggle, der nur ein Symbol enthält, ist quadratisch.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-toggle size="sm" variant="outline" aria-label="Bold (small)">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
    <bo-toggle size="default" variant="outline" aria-label="Bold">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
    <bo-toggle size="lg" variant="outline" aria-label="Bold (large)">
      <bo-icon icon="bold" aria-hidden="true" />
    </bo-toggle>
  </div>
</ExampleFrame>

## Zustände {#states}

Verwenden Sie `disabled`, um die Aktivierung zu verhindern. Verwenden Sie `defaultValue`, um einen ungesteuerten Toggle im gedrückten Zustand zu starten. Wenn Sie `modelValue` übergeben, mit `v-model` oder einer einseitigen `:model-value`-Bindung, verwaltet die übergeordnete Komponente den Zustand, und der Toggle löst nur `update:modelValue` aus.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-toggle disabled>Disabled</bo-toggle>
    <bo-toggle default-value>Initially pressed</bo-toggle>
    <bo-toggle :model-value="true">Pressed by the parent</bo-toggle>
  </div>
</ExampleFrame>

## Beschriftung und Default-Slot {#label-and-default-slot}

Verwenden Sie `label` für einfachen Text. Wenn Sie den Default-Slot weglassen, zeigt der Toggle `label` an.

<ExampleFrame :code="labelExample">
  <div class="flex flex-wrap gap-2">
    <bo-toggle label="Label prop" />
    <bo-toggle>Default slot content</bo-toggle>
  </div>
</ExampleFrame>

## Tastaturverhalten {#keyboard-behavior}

Der Toggle rendert `aria-pressed="true"` oder `aria-pressed="false"` und `data-state="on"` oder `data-state="off"`. Ein Klick, <kbd>Eingabetaste</kbd> und <kbd>Leertaste</kbd> wechseln den Zustand. Ein deaktivierter Toggle ignoriert alle drei.

<ExampleFrame :code="keyboardExample">
  <div class="grid justify-items-start gap-2">
    <bo-toggle v-model="keyboardPressed">Keyboard toggle</bo-toggle>
    <span class="text-sm text-bo-muted-foreground">{{ keyboardPressed ? 'On' : 'Off' }}</span>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

Die Standardrolle ist `button`. Wenn Sie `ariaLabel` nicht setzen, verwendet der Toggle `label` als zugänglichen Namen. Wenn der Toggle nur ein Symbol enthält, setzen Sie `ariaLabel` oder `ariaLabelledBy`.

## Hinweise zur Verwendung {#usage-guidance}

- Verwenden Sie einen Toggle nur, wenn die Aktion einen dauerhaften Ein- und Aus-Zustand hat.
- Benennen Sie mit der Beschriftung die Einstellung, nicht die Implementierung.
- Verwenden Sie `v-model`, wenn der Zustand andere Teile der Oberfläche beeinflusst.
- Verwenden Sie keinen Toggle für sich gegenseitig ausschließende Optionen. Verwenden Sie eine Toggle Group oder eine Button Group.

## API-Referenz {#api-reference}

### Props {#props}

| Prop             | Typ                                 | Standardwert        | Beschreibung                                                                                       |
| ---------------- | ----------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------- |
| `id`             | `string`                            | Automatisch erzeugt | Die ID des Toggles.                                                                                |
| `dataTestId`     | `string`                            | Automatisch erzeugt | Die Test-ID des Toggles.                                                                           |
| `modelValue`     | `boolean`                           | -                   | Der gedrückte Zustand. Wenn Sie ihn übergeben, verwaltet die übergeordnete Komponente den Zustand. |
| `defaultValue`   | `boolean`                           | `false`             | Der anfängliche gedrückte Zustand, wenn Sie `modelValue` nicht übergeben.                          |
| `disabled`       | `boolean`                           | `false`             | Bei `true` ignoriert der Toggle Klicks und Tasten.                                                 |
| `variant`        | `BoToggleVariant`                   | `default`           | Die Oberfläche: `default` oder `outline`.                                                          |
| `size`           | `BoToggleSize`                      | `default`           | Die Größe: `sm`, `default` oder `lg`.                                                              |
| `label`          | `string`                            | -                   | Der Text, der angezeigt wird, wenn Sie den Default-Slot weglassen.                                 |
| `ariaLabel`      | `HTMLAttributes['aria-label']`      | -                   | Der zugängliche Name. Er überschreibt `label`.                                                     |
| `ariaLabelledBy` | `HTMLAttributes['aria-labelledby']` | -                   | Die ID des Elements, das den Toggle beschriftet.                                                   |
| `role`           | `HTMLAttributes['role']`            | `button`            | Die ARIA-Rolle.                                                                                    |

### Events {#events}

| Event               | Payload   | Beschreibung                                            |
| ------------------- | --------- | ------------------------------------------------------- |
| `update:modelValue` | `boolean` | Wird ausgelöst, wenn sich der gedrückte Zustand ändert. |

Sie können außerdem auf native Button-Events wie `click`, `focus`, `blur` und `keydown` reagieren.

### Slots {#slots}

| Name      | Beschreibung                                |
| --------- | ------------------------------------------- |
| `default` | Der Inhalt des Toggles. Er ersetzt `label`. |
