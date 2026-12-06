---
title: Accordion
description: Vertikal gestapelte, einklappbare Abschnitte, von denen einer oder mehrere geöffnet sein können.
category: navigation
tags:
  - accordion
  - disclosure
  - collapsible
  - navigation
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoAccordion, BoAccordionItem, BoBadge } from '@mrksbnc/bamboo-vue';

const openItems = ref(['one', 'two']);

const basicExample = `<bo-accordion default-value="one">
  <bo-accordion-item value="one">
    <template #trigger>What is Bamboo?</template>
    <template #content>A manifest-driven Vue component library.</template>
  </bo-accordion-item>
  <bo-accordion-item value="two">
    <template #trigger>Is it themeable?</template>
    <template #content>Yes. Bamboo uses CSS tokens for theming.</template>
  </bo-accordion-item>
  <bo-accordion-item value="three">
    <template #trigger>Can I nest content?</template>
    <template #content>Any content can be placed inside the content slot.</template>
  </bo-accordion-item>
</bo-accordion>`;

const multipleExample = `<bo-accordion v-model="openItems" multiple>
  <bo-accordion-item value="one">
    <template #trigger>Notification settings</template>
    <template #content>Manage email and push notifications.</template>
  </bo-accordion-item>
  <bo-accordion-item value="two">
    <template #trigger>Privacy and security</template>
    <template #content>Review account privacy and security settings.</template>
  </bo-accordion-item>
  <bo-accordion-item value="three">
    <template #trigger>Billing</template>
    <template #content>Manage billing details and invoices.</template>
  </bo-accordion-item>
</bo-accordion>`;

const disabledExample = `<bo-accordion default-value="one">
  <bo-accordion-item value="one">
    <template #trigger>Available section</template>
    <template #content>This section remains interactive.</template>
  </bo-accordion-item>
  <bo-accordion-item value="two" disabled>
    <template #trigger>Disabled section</template>
    <template #content>This section cannot be opened.</template>
  </bo-accordion-item>
</bo-accordion>`;

const slotsExample = `<bo-accordion default-value="one">
  <bo-accordion-item value="one">
    Default slot as trigger
    <template #content>Content supplied through the content slot.</template>
  </bo-accordion-item>
  <bo-accordion-item value="two">
    <template #trigger>
      <span class="font-semibold">Plans</span>
      <bo-badge class="ms-auto" variant="secondary" size="sm" label="Pro" />
    </template>
    <template #content>Any markup can be placed in the content slot.</template>
  </bo-accordion-item>
</bo-accordion>`;
</script>

# Accordion

Die Komponente `bo-accordion` rendert vertikal gestapelte, einklappbare Abschnitte. Sie unterstützt ein oder mehrere geöffnete Elemente, gesteuerten oder ungesteuerten Zustand, einklappbare Abschnitte und deaktivierte Elemente.

## Grundlegende Verwendung {#basic-usage}

Verwende `bo-accordion` mit einer oder mehreren `bo-accordion-item`-Komponenten. Setze `default-value`, um ein Element anfangs zu öffnen, ohne `v-model` zu verwenden:

<ExampleFrame align="start" :code="basicExample">
  <bo-accordion default-value="one">
    <bo-accordion-item value="one">
      <template #trigger>What is Bamboo?</template>
      <template #content>A manifest-driven Vue component library.</template>
    </bo-accordion-item>
    <bo-accordion-item value="two">
      <template #trigger>Is it themeable?</template>
      <template #content>Yes. Bamboo uses CSS tokens for theming.</template>
    </bo-accordion-item>
    <bo-accordion-item value="three">
      <template #trigger>Can I nest content?</template>
      <template #content>Any content can be placed inside the content slot.</template>
    </bo-accordion-item>
  </bo-accordion>
</ExampleFrame>

## Mehrere geöffnete Elemente {#multiple-opened-items}

Setze `multiple`, damit mehr als ein Element geöffnet bleiben kann. Mit `multiple` ist der Model-Wert ein Array:

<ExampleFrame align="start" :code="multipleExample">
  <div class="w-full">
    <bo-accordion v-model="openItems" multiple>
      <bo-accordion-item value="one">
        <template #trigger>Notification settings</template>
        <template #content>Manage email and push notifications.</template>
      </bo-accordion-item>
      <bo-accordion-item value="two">
        <template #trigger>Privacy and security</template>
        <template #content>Review account privacy and security settings.</template>
      </bo-accordion-item>
      <bo-accordion-item value="three">
        <template #trigger>Billing</template>
        <template #content>Manage billing details and invoices.</template>
      </bo-accordion-item>
    </bo-accordion>
    <p class="mt-3 text-sm text-bo-muted-foreground">
      Open values: {{ openItems.join(', ') }}
    </p>
  </div>
</ExampleFrame>

Setze `collapsible` auf `false`, um zu verhindern, dass sich das letzte geöffnete Element schließt. Der Standardwert ist `true`.

## Deaktivierte Elemente {#disabled-items}

Setze `disabled` auf dem Accordion, um alle Elemente zu deaktivieren, oder auf einem einzelnen Element:

<ExampleFrame align="start" :code="disabledExample">
  <bo-accordion default-value="one">
    <bo-accordion-item value="one">
      <template #trigger>Available section</template>
      <template #content>This section remains interactive.</template>
    </bo-accordion-item>
    <bo-accordion-item value="two" disabled>
      <template #trigger>Disabled section</template>
      <template #content>This section cannot be opened.</template>
    </bo-accordion-item>
  </bo-accordion>
</ExampleFrame>

## Elemente und Slots {#items-and-slots}

Die Prop `value` identifiziert ein Element und akzeptiert einen String oder eine Zahl. Verwende den Slot `trigger` für die anklickbare Überschrift und den Slot `content` für den einklappbaren Inhalt. Der Default-Slot dient als Inhalt des Auslösers, wenn `trigger` nicht angegeben ist:

<ExampleFrame align="start" :code="slotsExample">
  <bo-accordion default-value="one">
    <bo-accordion-item value="one">
      Default slot as trigger
      <template #content>Content supplied through the content slot.</template>
    </bo-accordion-item>
    <bo-accordion-item value="two">
      <template #trigger>
        <span class="font-semibold">Plans</span>
        <bo-badge class="ms-auto" variant="secondary" size="sm" label="Pro" />
      </template>
      <template #content>Any markup can be placed in the content slot.</template>
    </bo-accordion-item>
  </bo-accordion>
</ExampleFrame>

```vue
<bo-accordion-item :value="1">
  <span>Account details</span>
  <template #content>
    <p>Content can contain arbitrary markup and components.</p>
  </template>
</bo-accordion-item>
```

## Barrierefreiheit {#accessibility}

- Jeder Auslöser ist eine Schaltfläche in einem `h3` mit `aria-expanded` und `aria-controls`. <kbd>Eingabetaste</kbd> und <kbd>Leertaste</kbd> schalten ihn um.
- Der Inhalt hat `role="region"` und wird von seinem Auslöser benannt. Setze bei Accordions mit vielen Elementen eine andere `role`, damit nicht jedes Element zu einer Landmark wird.

## API-Referenz {#api-reference}

### Props (bo-accordion) {#props-bo-accordion}

| Prop           | Typ                                        | Standardwert        | Beschreibung                                             |
| -------------- | ------------------------------------------ | ------------------- | -------------------------------------------------------- |
| `id`           | `string`                                   | Automatisch erzeugt | Die ID des Elements.                                     |
| `dataTestId`   | `string`                                   | Automatisch erzeugt | Die Test-ID des Elements.                                |
| `modelValue`   | `string \| number \| (string \| number)[]` | -                   | Der Wert oder die Werte der aktiven Elemente.            |
| `defaultValue` | `string \| number \| (string \| number)[]` | -                   | Der Wert oder die Werte der anfangs geöffneten Elemente. |
| `multiple`     | `boolean`                                  | `false`             | Ob mehrere Elemente gleichzeitig geöffnet sein können.   |
| `collapsible`  | `boolean`                                  | `true`              | Ob sich das letzte geöffnete Element schließen lässt.    |
| `disabled`     | `boolean`                                  | `false`             | Ob das Accordion deaktiviert ist.                        |

### Props (bo-accordion-item) {#props-bo-accordion-item}

| Prop         | Typ                      | Standardwert        | Beschreibung                    |
| ------------ | ------------------------ | ------------------- | ------------------------------- |
| `id`         | `string`                 | Automatisch erzeugt | Die ID des Elements.            |
| `dataTestId` | `string`                 | Automatisch erzeugt | Die Test-ID des Elements.       |
| `value`      | `string \| number`       | -                   | Der Wert des Elements.          |
| `disabled`   | `boolean`                | `false`             | Ob das Element deaktiviert ist. |
| `role`       | `HTMLAttributes['role']` | -                   | Die Rolle des Inhaltsbereichs.  |

### Events {#events}

| Event               | Payload                                    | Beschreibung                                        |
| ------------------- | ------------------------------------------ | --------------------------------------------------- |
| `update:modelValue` | `string \| number \| (string \| number)[]` | Wird ausgelöst, wenn ein Element umgeschaltet wird. |

### Slots {#slots}

| Name      | Beschreibung                                                                       |
| --------- | ---------------------------------------------------------------------------------- |
| `default` | `bo-accordion`: die Elemente des Accordions.                                       |
| `default` | `bo-accordion-item`: Inhalt des Auslösers, wenn kein Slot `trigger` angegeben ist. |
| `trigger` | `bo-accordion-item`: eigener Inhalt des Auslösers.                                 |
| `content` | `bo-accordion-item`: der einklappbare Inhalt.                                      |
