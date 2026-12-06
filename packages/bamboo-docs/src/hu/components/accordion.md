---
title: Accordion
description: Függőlegesen egymás alá rendezett, összecsukható szakaszok egy vagy több nyitott állapottal.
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

A `bo-accordion` komponens függőlegesen egymás alá rendezett, összecsukható szakaszokat jelenít meg. Támogatja az egy vagy több nyitott elemet, a vezérelt és a nem vezérelt állapotot, az összecsukható szakaszokat és a letiltott elemeket.

## Alapvető használat {#basic-usage}

A `bo-accordion` komponenst egy vagy több `bo-accordion-item` komponenssel használd. Ha egy elemet a `v-model` használata nélkül szeretnél kezdetben nyitva megjeleníteni, állítsd be a `default-value` propot:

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

## Több nyitott elem {#multiple-opened-items}

Állítsd be a `multiple` propot, ha egyszerre több elem is nyitva maradhat. A `multiple` használatakor a modell értéke tömb:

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

Ha meg szeretnéd akadályozni, hogy az utolsó nyitott elem bezáródjon, állítsd a `collapsible` propot `false` értékre. Alapértelmezett értéke `true`.

## Letiltott elemek {#disabled-items}

A `disabled` propot a harmonikán beállítva minden elemet letilt, de egyes elemeken külön is beállíthatod:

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

## Elemek és slotok {#items-and-slots}

A `value` prop azonosítja az elemet, és karakterláncot vagy számot fogad el. A kattintható fejléchez a `trigger`, az összecsukható törzshöz a `content` slotot használd. Ha a `trigger` nincs megadva, az alapértelmezett slot tartalma lesz a kiváltó elem tartalma:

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

## Akadálymentesség {#accessibility}

- Minden kiváltó elem egy `h3` elemen belüli gomb, `aria-expanded` és `aria-controls` attribútummal. Az <kbd>Enter</kbd> és a <kbd>Szóköz</kbd> billentyű nyitja és zárd.
- A tartalom `role="region"` attribútummal rendelkezik, és a nevét a kiváltó elemétől kapja. Sok elemet tartalmazó harmonikán állíts be másik `role` értéket, hogy ne váljon minden elem landmarkká.

## API-referencia {#api-reference}

### Propok (bo-accordion) {#props-bo-accordion}

| Prop           | Típus                                      | Alapértelmezett        | Leírás                                        |
| -------------- | ------------------------------------------ | ---------------------- | --------------------------------------------- |
| `id`           | `string`                                   | Automatikusan generált | Az elem azonosítója.                          |
| `dataTestId`   | `string`                                   | Automatikusan generált | Az elem teszt azonosítója.                    |
| `modelValue`   | `string \| number \| (string \| number)[]` | -                      | Az aktív elem értéke vagy értékei.            |
| `defaultValue` | `string \| number \| (string \| number)[]` | -                      | A kezdetben nyitott elem értéke vagy értékei. |
| `multiple`     | `boolean`                                  | `false`                | Lehet-e egyszerre több elem nyitva.           |
| `collapsible`  | `boolean`                                  | `true`                 | Bezárható-e az utolsó nyitott elem.           |
| `disabled`     | `boolean`                                  | `false`                | Le van-e tiltva a harmonika.                  |

### Propok (bo-accordion-item) {#props-bo-accordion-item}

| Prop         | Típus                    | Alapértelmezett        | Leírás                        |
| ------------ | ------------------------ | ---------------------- | ----------------------------- |
| `id`         | `string`                 | Automatikusan generált | Az elem azonosítója.          |
| `dataTestId` | `string`                 | Automatikusan generált | Az elem teszt azonosítója.    |
| `value`      | `string \| number`       | -                      | Az elem értéke.               |
| `disabled`   | `boolean`                | `false`                | Le van-e tiltva az elem.      |
| `role`       | `HTMLAttributes['role']` | -                      | A tartalomterület szerepköre. |

### Események {#events}

| Esemény             | Adat                                       | Leírás                                          |
| ------------------- | ------------------------------------------ | ----------------------------------------------- |
| `update:modelValue` | `string \| number \| (string \| number)[]` | Egy elem nyitásakor vagy zárásakor bocsátja ki. |

### Slotok {#slots}

| Név       | Leírás                                                                         |
| --------- | ------------------------------------------------------------------------------ |
| `default` | `bo-accordion`: a harmonika elemei.                                            |
| `default` | `bo-accordion-item`: a kiváltó elem tartalma, ha nincs megadva `trigger` slot. |
| `trigger` | `bo-accordion-item`: egyéni tartalom a kiváltó elemhez.                        |
| `content` | `bo-accordion-item`: az összecsukható törzs.                                   |
