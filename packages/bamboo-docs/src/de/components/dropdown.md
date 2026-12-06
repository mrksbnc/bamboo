---
title: Dropdown
description: Zeige ein kompaktes Menü mit Aktionen an.
category: navigation
tags:
  - dropdown
  - menu
  - actions
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import {
  BoButton,
  BoDropdown,
  BoDropdownCheckboxItem,
  BoDropdownContent,
  BoDropdownItem,
  BoDropdownLabel,
  BoDropdownRadioGroup,
  BoDropdownRadioItem,
  BoDropdownSeparator,
  BoDropdownSub,
  BoDropdownTrigger,
  BoIcon,
} from '@mrksbnc/bamboo-vue';

const lastAction = ref('None');
const sort = ref('newest');
const controlledOpen = ref(false);
const showAdvanced = ref(false);
const showGrid = ref(true);
const density = ref('comfortable');

function selectAction(action: string): void {
  lastAction.value = action;
}

const basicExample = `<bo-dropdown>
  <template #trigger>Actions</template>
  <bo-dropdown-label>Project</bo-dropdown-label>
  <bo-dropdown-item @select="selectAction('Rename')">Rename</bo-dropdown-item>
  <bo-dropdown-item @select="selectAction('Duplicate')">Duplicate</bo-dropdown-item>
  <bo-dropdown-separator />
  <bo-dropdown-item destructive @select="selectAction('Delete')">Delete</bo-dropdown-item>
</bo-dropdown>`;

const iconsExample = `<bo-dropdown>
  <template #trigger>Quick actions</template>
  <bo-dropdown-item>
    <bo-icon icon="folder" aria-hidden="true" />
    Open project
  </bo-dropdown-item>
  <bo-dropdown-item>
    <bo-icon icon="download" aria-hidden="true" />
    Download archive
  </bo-dropdown-item>
</bo-dropdown>`;

const statesExample = `<bo-dropdown>
  <template #trigger>Options</template>
  <bo-dropdown-item>Available</bo-dropdown-item>
  <bo-dropdown-item disabled>Unavailable</bo-dropdown-item>
  <bo-dropdown-item destructive>Delete permanently</bo-dropdown-item>
</bo-dropdown>`;

const groupsExample = `<bo-dropdown>
  <template #trigger>Workspace</template>
  <bo-dropdown-label>Navigate</bo-dropdown-label>
  <bo-dropdown-item>Overview</bo-dropdown-item>
  <bo-dropdown-item>Activity</bo-dropdown-item>
  <bo-dropdown-separator />
  <bo-dropdown-label>Manage</bo-dropdown-label>
  <bo-dropdown-item>Settings</bo-dropdown-item>
</bo-dropdown>`;

const submenuExample = `<bo-dropdown>
  <template #trigger>View</template>
  <bo-dropdown-item shortcut="⌘R">Reload</bo-dropdown-item>
  <bo-dropdown-sub label="More tools">
    <bo-dropdown-item shortcut="⌘S">Save page</bo-dropdown-item>
    <bo-dropdown-item>Developer tools</bo-dropdown-item>
  </bo-dropdown-sub>
</bo-dropdown>`;

const choicesExample = `<bo-dropdown>
  <template #trigger>Display</template>
  <bo-dropdown-checkbox-item v-model:checked="showGrid">
    Show grid
  </bo-dropdown-checkbox-item>
  <bo-dropdown-separator />
  <bo-dropdown-radio-group v-model:value="density" aria-label="Density">
    <bo-dropdown-label inset>Density</bo-dropdown-label>
    <bo-dropdown-radio-item value="compact">Compact</bo-dropdown-radio-item>
    <bo-dropdown-radio-item value="comfortable">Comfortable</bo-dropdown-radio-item>
  </bo-dropdown-radio-group>
</bo-dropdown>`;

const selectionExample = `<bo-dropdown>
  <template #trigger>Sort</template>
  <bo-dropdown-radio-group v-model:value="sort" aria-label="Sort">
    <bo-dropdown-radio-item value="newest">Newest</bo-dropdown-radio-item>
    <bo-dropdown-radio-item value="oldest">Oldest</bo-dropdown-radio-item>
    <bo-dropdown-radio-item value="popular">Most popular</bo-dropdown-radio-item>
  </bo-dropdown-radio-group>
</bo-dropdown>`;

const hideSelectionExample = `<bo-dropdown aria-label="Sort" hide-selection>
  <template #trigger>
    <bo-icon icon="more_horizontal" aria-hidden="true" />
  </template>
  <bo-dropdown-radio-group v-model:value="sort" aria-label="Sort">
    <bo-dropdown-radio-item value="newest">Newest</bo-dropdown-radio-item>
    <bo-dropdown-radio-item value="oldest">Oldest</bo-dropdown-radio-item>
    <bo-dropdown-radio-item value="popular">Most popular</bo-dropdown-radio-item>
  </bo-dropdown-radio-group>
</bo-dropdown>`;

const variableExample = `<bo-button size="sm" kind="outline" @click="showAdvanced = !showAdvanced">
  Toggle advanced action
</bo-button>
<bo-dropdown>
  <template #trigger>Variable menu</template>
  <bo-dropdown-item>Always available</bo-dropdown-item>
  <bo-dropdown-item v-if="showAdvanced">Advanced action</bo-dropdown-item>
  <bo-dropdown-item v-else disabled>Advanced action unavailable</bo-dropdown-item>
</bo-dropdown>`;

const keyboardExample = `<bo-dropdown>
  <template #trigger>Keyboard menu</template>
  <bo-dropdown-item>First item</bo-dropdown-item>
  <bo-dropdown-item>Second item</bo-dropdown-item>
  <bo-dropdown-item>Third item</bo-dropdown-item>
</bo-dropdown>`;

const controlledExample = `<bo-button @click="controlledOpen = !controlledOpen">Toggle menu</bo-button>
<bo-dropdown v-model:open="controlledOpen">
  <template #trigger>Controlled menu</template>
  <bo-dropdown-item>Choose an action</bo-dropdown-item>
</bo-dropdown>`;
</script>

# Dropdown

Verwende `bo-dropdown` für eine kompakte Gruppe zusammengehöriger Befehle, die keinen dauerhaften Platz auf der Seite benötigt. Die Wurzelkomponente verwaltet den Auslöser und die Menüfläche. Verwende den Slot `trigger` für den Inhalt des Auslösers und den Standard-Slot für die Menüelemente.

## Grundlegende Verwendung {#basic-usage}

`bo-dropdown-item` löst `select` aus, wenn es aktiviert wird, und schließt danach das Menü. Ein Element ist ein Befehl, keine Auswahl, daher bleibt es im Menü nicht ausgewählt. Um eine Auswahl im Auslöser zu zeigen, verwende eine Radio-Gruppe, wie [Ausgewähltes Element](#selected-item) beschreibt.

<ExampleFrame :code="basicExample">
  <div class="grid justify-items-start gap-3">
    <bo-dropdown>
      <template #trigger>Actions</template>
      <bo-dropdown-label>Project</bo-dropdown-label>
      <bo-dropdown-item @select="selectAction('Rename')">Rename</bo-dropdown-item>
      <bo-dropdown-item @select="selectAction('Duplicate')">Duplicate</bo-dropdown-item>
      <bo-dropdown-separator />
      <bo-dropdown-item destructive @select="selectAction('Delete')">Delete</bo-dropdown-item>
    </bo-dropdown>
    <span class="text-sm text-bo-muted-foreground">Last action: {{ lastAction }}</span>
  </div>
</ExampleFrame>

## Icons vor Elementen {#icons-before-items}

`BoDropdownItem` hat keine eigene Icon-Prop. Platziere `bo-icon` und die Beschriftung des Elements im Standard-Slot, um ein Icon vor dem Inhalt anzuzeigen.

<ExampleFrame :code="iconsExample">
  <div class="grid justify-items-start gap-3">
    <bo-dropdown>
      <template #trigger>Quick actions</template>
      <bo-dropdown-item>
        <bo-icon icon="folder" aria-hidden="true" />
        Open project
      </bo-dropdown-item>
      <bo-dropdown-item>
        <bo-icon icon="download" aria-hidden="true" />
        Download archive
      </bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Deaktivierte und destruktive Elemente {#disabled-and-destructive-items}

Setze `disabled`, wenn eine Aktion vorübergehend nicht verfügbar ist. Die Tastaturnavigation überspringt deaktivierte Elemente. Setze `destructive` für Aktionen, die Daten entfernen oder andere schwerwiegende Folgen haben.

<ExampleFrame :code="statesExample">
  <bo-dropdown>
    <template #trigger>Options</template>
    <bo-dropdown-item>Available</bo-dropdown-item>
    <bo-dropdown-item disabled>Unavailable</bo-dropdown-item>
    <bo-dropdown-item destructive>Delete permanently</bo-dropdown-item>
  </bo-dropdown>
</ExampleFrame>

## Gruppen und Trennlinien {#groups-and-separators}

Verwende `bo-dropdown-label` für eine nicht interaktive Gruppenbeschriftung und `bo-dropdown-separator` zwischen Gruppen. Beide sind Inhaltsbausteine und lösen keine Events aus.

<ExampleFrame :code="groupsExample">
  <bo-dropdown>
    <template #trigger>Workspace</template>
    <bo-dropdown-label>Navigate</bo-dropdown-label>
    <bo-dropdown-item>Overview</bo-dropdown-item>
    <bo-dropdown-item>Activity</bo-dropdown-item>
    <bo-dropdown-separator />
    <bo-dropdown-label>Manage</bo-dropdown-label>
    <bo-dropdown-item>Settings</bo-dropdown-item>
  </bo-dropdown>
</ExampleFrame>

## Tastenkürzel und Untermenüs {#shortcuts-and-submenus}

Setze `shortcut`, um das Tastenkürzel eines Elements anzuzeigen. Das Menü zeigt nur den Text an: Deine Anwendung reagiert auf die Tasten. Fasse zusammengehörige Elemente in einem `bo-dropdown-sub` zusammen, damit das erste Menü kurz bleibt. Verwende höchstens eine Ebene von Untermenüs.

<ExampleFrame :code="submenuExample">
  <bo-dropdown>
    <template #trigger>View</template>
    <bo-dropdown-item shortcut="⌘R">Reload</bo-dropdown-item>
    <bo-dropdown-sub label="More tools">
      <bo-dropdown-item shortcut="⌘S">Save page</bo-dropdown-item>
      <bo-dropdown-item>Developer tools</bo-dropdown-item>
    </bo-dropdown-sub>
  </bo-dropdown>
</ExampleFrame>

## Checkbox- und Radio-Elemente {#checkbox-and-radio-items}

Verwende `bo-dropdown-checkbox-item` für eine Einstellung, die ein- oder ausgeschaltet ist, und `bo-dropdown-radio-group` für eine Auswahl aus wenigen Optionen. Das Menü schließt sich nach jeder Auswahl.

<ExampleFrame :code="choicesExample">
  <div class="grid justify-items-start gap-3">
    <bo-dropdown>
      <template #trigger>Display</template>
      <bo-dropdown-checkbox-item v-model:checked="showGrid">
        Show grid
      </bo-dropdown-checkbox-item>
      <bo-dropdown-separator />
      <bo-dropdown-radio-group v-model:value="density" aria-label="Density">
        <bo-dropdown-label inset>Density</bo-dropdown-label>
        <bo-dropdown-radio-item value="compact">Compact</bo-dropdown-radio-item>
        <bo-dropdown-radio-item value="comfortable">Comfortable</bo-dropdown-radio-item>
      </bo-dropdown-radio-group>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Ausgewähltes Element {#selected-item}

Wenn das Menü eine `bo-dropdown-radio-group` enthält, zeigt der Auslöser die Beschriftung ihres ausgewählten Elements nach seinem Inhalt in einer gedämpften Farbe. Die Beschriftung folgt `v-model:value`, sodass der Auslöser immer die aktuelle Auswahl zeigt. Der Auslöser behält die Breite des längsten Elements und ändert seine Größe nicht, wenn sich die Auswahl ändert.

Der Auslöser zeigt die erste Radio-Gruppe des Menüs. Eine Radio-Gruppe in einem `bo-dropdown-sub` zählt nicht. Die Beschriftung ist der Text des Elements ohne seine Icons. Wenn du einen eigenen `BoDropdownTrigger` schreibst, setze den ausgewählten Wert selbst hinein.

<ExampleFrame :code="selectionExample">
  <bo-dropdown>
    <template #trigger>Sort</template>
    <bo-dropdown-radio-group v-model:value="sort" aria-label="Sort">
      <bo-dropdown-radio-item value="newest">Newest</bo-dropdown-radio-item>
      <bo-dropdown-radio-item value="oldest">Oldest</bo-dropdown-radio-item>
      <bo-dropdown-radio-item value="popular">Most popular</bo-dropdown-radio-item>
    </bo-dropdown-radio-group>
  </bo-dropdown>
</ExampleFrame>

### Ausgewähltes Element ausblenden {#hide-the-selected-item}

Setze `hideSelection`, wenn der Auslöser nur ein Icon zeigt oder die Radio-Gruppe ein Nebenteil des Menüs ist. Gib einem Auslöser, der nur aus einem Icon besteht, ein `aria-label`.

<ExampleFrame :code="hideSelectionExample">
  <bo-dropdown aria-label="Sort" hide-selection>
    <template #trigger>
      <bo-icon icon="more_horizontal" aria-hidden="true" />
    </template>
    <bo-dropdown-radio-group v-model:value="sort" aria-label="Sort">
      <bo-dropdown-radio-item value="newest">Newest</bo-dropdown-radio-item>
      <bo-dropdown-radio-item value="oldest">Oldest</bo-dropdown-radio-item>
      <bo-dropdown-radio-item value="popular">Most popular</bo-dropdown-radio-item>
    </bo-dropdown-radio-group>
  </bo-dropdown>
</ExampleFrame>

## Veränderlicher Inhalt {#variable-content}

Der Standard-Slot enthält gewöhnlichen Vue-Inhalt. Du kannst Elemente daher reaktiv hinzufügen, entfernen oder deaktivieren. Halte das Menü bedienbar, wenn sich sein Inhalt ändert, und ändere nicht die Bedeutung eines Elements, während es den Fokus hat.

<ExampleFrame :code="variableExample">
  <div class="grid justify-items-start gap-3">
    <bo-button size="sm" kind="outline" @click="showAdvanced = !showAdvanced">
      Toggle advanced action
    </bo-button>
    <bo-dropdown>
      <template #trigger>Variable menu</template>
      <bo-dropdown-item>Always available</bo-dropdown-item>
      <bo-dropdown-item v-if="showAdvanced">Advanced action</bo-dropdown-item>
      <bo-dropdown-item v-else disabled>Advanced action unavailable</bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Gesteuerte Sichtbarkeit {#controlled-visibility}

Verwende `v-model:open`, wenn ein anderes Steuerelement die Sichtbarkeit des Menüs steuern soll. Die Wurzelkomponente schließt das Menü weiterhin, nachdem ein Element ausgewählt wurde, bei einer Zeigerinteraktion außerhalb oder mit der Esc-Taste.

<ExampleFrame :code="controlledExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button @click="controlledOpen = !controlledOpen">Toggle menu</bo-button>
    <bo-dropdown v-model:open="controlledOpen">
      <template #trigger>Controlled menu</template>
      <bo-dropdown-item>Choose an action</bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Tastaturinteraktion {#keyboard-interaction}

Der Auslöser und das Menü unterstützen die Tastaturnavigation:

- `ArrowDown` öffnet das Menü und fokussiert das erste aktivierte Element.
- `ArrowUp` öffnet das Menü und fokussiert das letzte aktivierte Element.
- `ArrowDown` und `ArrowUp` wechseln zwischen den aktivierten Elementen.
- `Home` und `End` springen zum ersten und letzten aktivierten Element.
- `ArrowRight` öffnet ein Untermenü und fokussiert dessen erstes Element. `ArrowLeft` oder `Escape` schließt es. Bei Text von rechts nach links tauschen die Pfeiltasten ihre Richtung.
- `Escape` schließt das Menü und setzt den Fokus zurück auf den Auslöser.

<ExampleFrame :code="keyboardExample">
  <div class="grid justify-items-start gap-2">
    <bo-dropdown>
      <template #trigger>Keyboard menu</template>
      <bo-dropdown-item>First item</bo-dropdown-item>
      <bo-dropdown-item>Second item</bo-dropdown-item>
      <bo-dropdown-item>Third item</bo-dropdown-item>
    </bo-dropdown>
    <span class="text-sm text-bo-muted-foreground">Focus the trigger, then use ArrowDown, Home, End, or Escape.</span>
  </div>
</ExampleFrame>

## Hinweise zur Verwendung {#usage-guidance}

- Verwende eine sichtbare Beschriftung für den Auslöser, die die verfügbaren Befehle beschreibt.
- Verwende `destructive` nur für Aktionen, die eine starke visuelle Hervorhebung benötigen.
- Behalte deaktivierte Elemente nur dann im Menü, wenn es hilfreich ist, den Kontext ihrer Nichtverfügbarkeit zu zeigen.
- Verwende ein Menü für Befehle, nicht für längere Inhalte oder eine dauerhafte Navigationsliste.
- Damit Nutzer in einem Formular einen Wert auswählen, verwende [`bo-select`](./select). Ein Menü ist für Befehle und Ansichtsoptionen da.

## Barrierefreiheit {#accessibility}

- Der Inhalt ist ein Menü. Verwende es für Aktionen, nicht für die Navigation oder für Formularfelder.
- Das Menü ist ein einziger Tabstopp. Die <kbd>Tab</kbd>-Taste schließt es und verschiebt den Fokus vom Auslöser weiter.
- Der Auslöser hat `aria-haspopup`, `aria-expanded` und `aria-controls` und benennt das Menü.
- Gib einem Auslöser, der nur aus einem Icon besteht, ein `aria-label`.
- Die Beschriftung des ausgewählten Elements ist Teil des Namens des Auslösers, daher sagt ein Screenreader die aktuelle Auswahl an, zum Beispiel „Sort Newest“.

## API-Referenz {#api-reference}

### Props von `BoDropdown` {#bodropdown-props}

| Prop            | Typ       | Standardwert        | Beschreibung                                                                           |
| --------------- | --------- | ------------------- | -------------------------------------------------------------------------------------- |
| `id`            | `string`  | Automatisch erzeugt | Die ID der Dropdown-Wurzelkomponente.                                                  |
| `dataTestId`    | `string`  | Automatisch erzeugt | Das Test-ID-Attribut.                                                                  |
| `ariaLabel`     | `string`  | -                   | Der barrierefreie Name des Auslösers. Setze ihn, wenn der Auslöser nur ein Icon zeigt. |
| `hideSelection` | `boolean` | `false`             | Blendet das ausgewählte Radio-Element im Auslöser aus.                                 |
| `disabled`      | `boolean` | `false`             | Deaktiviert den Auslöser der Wurzelkomponente.                                         |
| `open`          | `boolean` | `false`             | Sichtbarkeitszustand für `v-model:open`.                                               |

### Events und Slots von `BoDropdown` {#bodropdown-events-and-slots}

| Name          | Typ       | Beschreibung                                                           |
| ------------- | --------- | ---------------------------------------------------------------------- |
| `update:open` | `boolean` | Wird ausgelöst, wenn sich die Sichtbarkeit ändert.                     |
| `trigger`     | Slot      | Inhalt der Auslöser-Schaltfläche, die die Wurzelkomponente rendert.    |
| `default`     | Slot      | Menüelemente oder ein `BoDropdownTrigger` und ein `BoDropdownContent`. |

### Props und Events von `BoDropdownItem` {#bodropdownitem-props-and-events}

| Name          | Typ                   | Standardwert | Beschreibung                                          |
| ------------- | --------------------- | ------------ | ----------------------------------------------------- |
| `disabled`    | `boolean`             | `false`      | Verhindert Aktivierung und Fokus.                     |
| `destructive` | `boolean`             | `false`      | Wendet das Styling für destruktive Elemente an.       |
| `inset`       | `boolean`             | `false`      | Richtet den Text an Checkbox-Elementen aus.           |
| `shortcut`    | `string`              | -            | Das angezeigte Tastenkürzel.                          |
| `select`      | `(event: MouseEvent)` | -            | Wird ausgelöst, wenn das Element aktiviert wird.      |
| `default`     | Slot                  | -            | Inhalt des Elements, einschließlich optionaler Icons. |

### Props von `BoDropdownCheckboxItem` und `BoDropdownRadioItem` {#bodropdowncheckboxitem-and-bodropdownradioitem-props}

Beide akzeptieren die Props von `BoDropdownItem` außer `inset`, weil sie immer Platz für den Indikator reservieren.

| Komponente               | Prop        | Typ                | Standardwert | Beschreibung                                       |
| ------------------------ | ----------- | ------------------ | ------------ | -------------------------------------------------- |
| `BoDropdownCheckboxItem` | `checked`   | `boolean`          | `false`      | Der Zustand für `v-model:checked`.                 |
| `BoDropdownRadioGroup`   | `value`     | `string \| number` | -            | Der ausgewählte Wert für `v-model:value`.          |
| `BoDropdownRadioGroup`   | `ariaLabel` | `string`           | -            | Der Name der Gruppe.                               |
| `BoDropdownRadioItem`    | `value`     | `string \| number` | -            | Erforderlich. Der Wert, für den das Element steht. |

### Props und Slots von `BoDropdownSub` {#bodropdownsub-props-and-slots}

| Name         | Typ       | Standardwert        | Beschreibung                                       |
| ------------ | --------- | ------------------- | -------------------------------------------------- |
| `id`         | `string`  | Automatisch erzeugt | Die ID des Elements, das das Untermenü öffnet.     |
| `dataTestId` | `string`  | Automatisch erzeugt | Das Test-ID-Attribut.                              |
| `label`      | `string`  | -                   | Der Text des Elements, das das Untermenü öffnet.   |
| `disabled`   | `boolean` | `false`             | Verhindert, dass sich das Untermenü öffnet.        |
| `inset`      | `boolean` | `false`             | Richtet den Text an Checkbox-Elementen aus.        |
| `open`       | `boolean` | `false`             | Sichtbarkeitszustand für `v-model:open`.           |
| `trigger`    | Slot      | -                   | Der Inhalt des Elements, das das Untermenü öffnet. |
| `default`    | Slot      | -                   | Die Elemente des Untermenüs.                       |

### Inhaltsbausteine {#content-primitives}

| Komponente            | Props | Beschreibung                                                                       |
| --------------------- | ----- | ---------------------------------------------------------------------------------- |
| `BoDropdownTrigger`   | -     | Auslöser-Schaltfläche. Ersetzt die Schaltfläche, die die Wurzelkomponente rendert. |
| `BoDropdownContent`   | -     | Menüfläche. Ersetzt die Fläche, die die Wurzelkomponente rendert.                  |
| `BoDropdownLabel`     | -     | Nicht interaktive Gruppenbeschriftung. Unterstützt `inset`.                        |
| `BoDropdownSeparator` | -     | Visuelle und semantische Trennlinie zwischen Gruppen.                              |
