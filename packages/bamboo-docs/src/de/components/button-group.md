---
title: Button Group
description: Gruppieren Sie zusammengehörige Buttons mit gemeinsamem Stil und gemeinsamer Auswahl.
category: form
tags:
  - button-group
  - buttons
  - selection
  - toolbar
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoButtonGroup, BoButtonGroupItem, BoIcon } from '@mrksbnc/bamboo-vue';

const alignment = ref<string | number>('left');
const filters = ref<(string | number)[]>(['open']);
const view = ref<string | number>('list');
const status = ref<string | number>('published');

const basicExample = `<bo-button-group>
  <bo-button kind="outline" variant="secondary">Archive</bo-button>
  <bo-button kind="outline" variant="secondary">Report</bo-button>
  <bo-button
    kind="outline"
    variant="secondary"
    prefix-icon="chevron_down"
    aria-label="More actions"
  />
</bo-button-group>`;

const singleExample = `<div class="grid gap-2">
  <bo-button-group v-model="alignment">
    <bo-button-group-item value="left">Left</bo-button-group-item>
    <bo-button-group-item value="center">Center</bo-button-group-item>
    <bo-button-group-item value="right">Right</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">Selected: {{ alignment }}</span>
</div>`;

const multipleExample = `<div class="grid gap-2">
  <bo-button-group v-model="filters" multiple>
    <bo-button-group-item value="open">Open</bo-button-group-item>
    <bo-button-group-item value="assigned">Assigned</bo-button-group-item>
    <bo-button-group-item value="review">Review</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">
    {{ filters.length ? filters.join(', ') : 'Nothing selected' }}
  </span>
</div>`;

const layoutExample = `<div class="grid w-full max-w-sm gap-4">
  <bo-button-group :attached="false">
    <bo-button-group-item value="list">List</bo-button-group-item>
    <bo-button-group-item value="board">Board</bo-button-group-item>
  </bo-button-group>
  <bo-button-group orientation="vertical" full-width>
    <bo-button-group-item value="overview">Overview</bo-button-group-item>
    <bo-button-group-item value="activity">Activity</bo-button-group-item>
  </bo-button-group>
</div>`;

const variantsExample = `<div class="flex flex-wrap gap-3">
  <bo-button-group v-model="status" variant="primary">
    <bo-button-group-item value="draft">Draft</bo-button-group-item>
    <bo-button-group-item value="published">Published</bo-button-group-item>
  </bo-button-group>
  <bo-button-group v-model="status" variant="secondary">
    <bo-button-group-item value="draft">Draft</bo-button-group-item>
    <bo-button-group-item value="published">Published</bo-button-group-item>
  </bo-button-group>
</div>`;

const sizesExample = `<div class="grid gap-3">
  <bo-button-group size="sm">
    <bo-button-group-item value="sm">Small</bo-button-group-item>
    <bo-button-group-item value="sm-2">Small</bo-button-group-item>
  </bo-button-group>
  <bo-button-group size="default">
    <bo-button-group-item value="default">Default</bo-button-group-item>
    <bo-button-group-item value="default-2">Default</bo-button-group-item>
  </bo-button-group>
  <bo-button-group size="lg">
    <bo-button-group-item value="lg">Large</bo-button-group-item>
    <bo-button-group-item value="lg-2">Large</bo-button-group-item>
  </bo-button-group>
</div>`;

const itemExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button-group v-model="view">
    <bo-button-group-item value="list" aria-label="List view">
      <bo-icon icon="list" aria-hidden="true" />
    </bo-button-group-item>
    <bo-button-group-item value="board" aria-label="Board view">
      <bo-icon icon="grid" aria-hidden="true" />
    </bo-button-group-item>
    <bo-button-group-item value="disabled" disabled>Unavailable</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">{{ view }}</span>
</div>`;
</script>

# Button Group

Verwenden Sie `bo-button-group`, um zusammengehörige Buttons zu einem Bedienelement zu verbinden, etwa zu einer Toolbar oder einem Split-Button, oder um aus `bo-button-group-item`-Kindelementen ein kompaktes Auswahlelement zu erstellen.

## Grundlegende Verwendung {#basic-usage}

Platzieren Sie `bo-button`-Kindelemente in einer Gruppe, um sie zu verbinden: Sie teilen sich die Rahmen, und nur die äußeren Ecken sind abgerundet. Die Buttons verwenden `size` und `variant` der Gruppe, sofern Sie keine eigenen Werte setzen.

<ExampleFrame :code="basicExample">
  <bo-button-group>
    <bo-button kind="outline" variant="secondary">Archive</bo-button>
    <bo-button kind="outline" variant="secondary">Report</bo-button>
    <bo-button kind="outline" variant="secondary" prefix-icon="chevron_down" aria-label="More actions" />
  </bo-button-group>
</ExampleFrame>

## Einfachauswahl {#single-selection}

Verwenden Sie `bo-button-group-item`-Kindelemente und `v-model` für ein Auswahlelement. Standardmäßig enthält `v-model` einen ausgewählten String oder eine ausgewählte Zahl. Wenn Sie das aktuelle Element erneut auswählen, wird die Auswahl aufgehoben, sofern Sie nicht `required` setzen.

<ExampleFrame :code="singleExample">
  <div class="grid gap-2">
    <bo-button-group v-model="alignment">
      <bo-button-group-item value="left">Left</bo-button-group-item>
      <bo-button-group-item value="center">Center</bo-button-group-item>
      <bo-button-group-item value="right">Right</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">Selected: {{ alignment }}</span>
  </div>
</ExampleFrame>

## Mehrfachauswahl {#multiple-selection}

Wenn Sie `multiple` setzen, enthält `v-model` ein Array. Setzen Sie `required`, wenn mindestens ein Element ausgewählt bleiben muss.

<ExampleFrame :code="multipleExample">
  <div class="grid gap-2">
    <bo-button-group v-model="filters" multiple>
      <bo-button-group-item value="open">Open</bo-button-group-item>
      <bo-button-group-item value="assigned">Assigned</bo-button-group-item>
      <bo-button-group-item value="review">Review</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">{{ filters.length ? filters.join(', ') : 'Nothing selected' }}</span>
  </div>
</ExampleFrame>

## Layout und Verbindung {#layout-and-attachment}

Verbundene Gruppen teilen sich die Rahmen, und nur die äußeren Ecken bleiben abgerundet. Setzen Sie `:attached="false"` für getrennte Buttons mit Abstand. Verwenden Sie `orientation="vertical"` und `fullWidth` für gestapelte Bedienelemente.

<ExampleFrame :code="layoutExample">
  <div class="grid w-full max-w-sm gap-4">
    <bo-button-group :attached="false">
      <bo-button-group-item value="list">List</bo-button-group-item>
      <bo-button-group-item value="board">Board</bo-button-group-item>
    </bo-button-group>
    <bo-button-group orientation="vertical" full-width>
      <bo-button-group-item value="overview">Overview</bo-button-group-item>
      <bo-button-group-item value="activity">Activity</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Varianten {#variants}

Elemente sehen wie neutrale Outline-Buttons aus. Die `variant` legt die Farbe des ausgewählten Elements fest. Der Standardwert ist `secondary`, eine neutrale Füllung. Ein Element kann seine eigene `variant` festlegen.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-3">
    <bo-button-group v-model="status" variant="primary">
      <bo-button-group-item value="draft">Draft</bo-button-group-item>
      <bo-button-group-item value="published">Published</bo-button-group-item>
    </bo-button-group>
    <bo-button-group v-model="status" variant="secondary">
      <bo-button-group-item value="draft">Draft</bo-button-group-item>
      <bo-button-group-item value="published">Published</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Größen {#sizes}

Jedes Element verwendet die Größe der Gruppe, sofern es keine eigene `size` festlegt. Die Größen entsprechen denen von [Button](./button).

<ExampleFrame :code="sizesExample">
  <div class="grid gap-3">
    <bo-button-group size="sm">
      <bo-button-group-item value="sm">Small</bo-button-group-item>
      <bo-button-group-item value="sm-2">Small</bo-button-group-item>
    </bo-button-group>
    <bo-button-group size="default">
      <bo-button-group-item value="default">Default</bo-button-group-item>
      <bo-button-group-item value="default-2">Default</bo-button-group-item>
    </bo-button-group>
    <bo-button-group size="lg">
      <bo-button-group-item value="lg">Large</bo-button-group-item>
      <bo-button-group-item value="lg-2">Large</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Icons und deaktivierte Elemente {#icons-and-disabled-items}

Ein Element, das nur ein Icon enthält, ist quadratisch. Geben Sie ihm mit `ariaLabel` einen zugänglichen Namen. Deaktivierte Elemente können keinen Fokus erhalten und das Model nicht ändern.

<ExampleFrame :code="itemExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button-group v-model="view">
      <bo-button-group-item value="list" aria-label="List view">
        <bo-icon icon="list" aria-hidden="true" />
      </bo-button-group-item>
      <bo-button-group-item value="board" aria-label="Board view">
        <bo-icon icon="grid" aria-hidden="true" />
      </bo-button-group-item>
      <bo-button-group-item value="disabled" disabled>Unavailable</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">{{ view }}</span>
  </div>
</ExampleFrame>

## API-Referenz {#api-reference}

### Props von `BoButtonGroup` {#bobuttongroup-props}

| Prop                | Typ                                        | Standardwert        | Beschreibung                                                                                        |
| ------------------- | ------------------------------------------ | ------------------- | --------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`                                   | Automatisch erzeugt | Die ID und die Test-ID der Gruppe.                                                                  |
| `modelValue`        | `string \| number \| (string \| number)[]` | -                   | Der ausgewählte Wert oder, wenn `multiple` `true` ist, die ausgewählten Werte.                      |
| `orientation`       | `'horizontal' \| 'vertical'`               | `horizontal`        | Die Ausrichtung der Elemente.                                                                       |
| `size`              | `BoButtonSize`                             | `default`           | Die Größe der Elemente und der `bo-button`-Kindelemente, die keine eigene festlegen.                |
| `variant`           | `BoButtonVariant`                          | `secondary`         | Die Farbe ausgewählter Elemente und die Variante der `bo-button`-Kindelemente, die keine festlegen. |
| `fullWidth`         | `boolean`                                  | `false`             | Bei `true` nehmen die Gruppe und ihre Elemente die volle Breite ein.                                |
| `attached`          | `boolean`                                  | `true`              | Bei `true` teilen sich die Elemente die Rahmen, und nur die äußeren Ecken sind abgerundet.          |
| `multiple`          | `boolean`                                  | `false`             | Bei `true` können mehrere Elemente ausgewählt werden.                                               |
| `required`          | `boolean`                                  | `false`             | Bei `true` lässt sich die Auswahl des letzten ausgewählten Elements nicht aufheben.                 |
| `role`              | `string`                                   | `group`             | Die ARIA-Rolle der Gruppe.                                                                          |

### Props von `BoButtonGroupItem` {#bobuttongroupitem-props}

| Prop                | Typ                | Standardwert        | Beschreibung                                                                    |
| ------------------- | ------------------ | ------------------- | ------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`           | Automatisch erzeugt | Die ID und die Test-ID des Elements.                                            |
| `value`             | `string \| number` | Erforderlich        | Der Wert, den das Element darstellt.                                            |
| `disabled`          | `boolean`          | `false`             | Bei `true` kann das Element weder den Fokus erhalten noch ausgewählt werden.    |
| `variant`           | `BoButtonVariant`  | Geerbt              | Die Farbe des Elements, wenn es ausgewählt ist.                                 |
| `size`              | `BoButtonSize`     | Geerbt              | Die Größe des Elements.                                                         |
| `ariaLabel`         | `string`           | -                   | Der zugängliche Name. Setzen Sie ihn bei Elementen, die nur ein Icon enthalten. |

### Events und Slots {#events-and-slots}

| Name                | Beschreibung                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `update:modelValue` | Wird ausgelöst, wenn sich die Auswahl ändert.                        |
| `default`           | Die Elemente oder Buttons der Gruppe oder der Inhalt eines Elements. |
