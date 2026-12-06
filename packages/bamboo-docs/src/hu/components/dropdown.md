---
title: Dropdown
description: Műveletek tömör menüjének megjelenítése.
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

A `bo-dropdown` komponenst egymáshoz kapcsolódó parancsok tömör készletéhez használd, amelynek nincs szüksége állandó helyre az oldalon. A gyökérkomponens kezeli a kiváltó elemet és a menüfelületet; a kiváltó elem tartalmához a `trigger` slotot, a menü gyermekelemeihez az alapértelmezett slotot használd.

## Alapvető használat {#basic-usage}

A `bo-dropdown-item` aktiváláskor kibocsátja a `select` eseményt, majd bezárja a menüt. Az elem parancs, nem választás, ezért a menü nem tartja kijelölve. Ha a választást a kiváltó elemen szeretnéd megjeleníteni, használj választógomb-csoportot, ahogy a [Kijelölt elem](#selected-item) szakasz leírja.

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

## Ikonok az elemek előtt {#icons-before-items}

A `BoDropdownItem` komponensnek nincs külön ikon propja. Ha ikont szeretnél megjeleníteni a tartalom előtt, helyezd a `bo-icon` komponenst és az elem címkéjét az alapértelmezett slotba.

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

## Letiltott és destruktív elemek {#disabled-and-destructive-items}

Ha egy művelet átmenetileg nem érhető el, állítsd be a `disabled` propot. A billentyűzetes navigáció átugorja a letiltott elemeket. Az adatokat eltávolító vagy más módon súlyos következményekkel járó műveleteken állítsd be a `destructive` propot.

<ExampleFrame :code="statesExample">
  <bo-dropdown>
    <template #trigger>Options</template>
    <bo-dropdown-item>Available</bo-dropdown-item>
    <bo-dropdown-item disabled>Unavailable</bo-dropdown-item>
    <bo-dropdown-item destructive>Delete permanently</bo-dropdown-item>
  </bo-dropdown>
</ExampleFrame>

## Csoportok és elválasztók {#groups-and-separators}

Nem interaktív csoportcímkéhez a `bo-dropdown-label`, a csoportok közé pedig a `bo-dropdown-separator` komponenst használd. Mindkettő tartalmi alapelem, és nem bocsát ki eseményt.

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

## Billentyűparancsok és almenük {#shortcuts-and-submenus}

Egy elem billentyűparancsának megjelenítéséhez állítsd be a `shortcut` propot. A menü csak a szöveget jeleníti meg: a billentyűket az alkalmazásnak kell figyelnie. Az első menü rövid tartásához helyezd az összetartozó elemeket egy `bo-dropdown-sub` komponensbe. Legfeljebb egy szintnyi almenüt használj.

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

## Jelölőnégyzetes és választógombos elemek {#checkbox-and-radio-items}

Be- vagy kikapcsolható beállításhoz a `bo-dropdown-checkbox-item`, néhány lehetőség közül egyetlen választáshoz a `bo-dropdown-radio-group` komponenst használd. A menü minden választás után bezárul.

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

## Kijelölt elem {#selected-item}

Ha a menüben van `bo-dropdown-radio-group`, a kiváltó elem a tartalma után, halványabb színnel megjeleníti a csoport kijelölt elemének címkéjét. A címke követi a `v-model:value` értékét, így a kiváltó elem mindig az aktuális választást mutatja. A kiváltó elem a leghosszabb elem szélességét tartja, ezért nem változik a mérete, amikor a választás változik.

A kiváltó elem a menü első választógomb-csoportját mutatja. A `bo-dropdown-sub` komponensen belüli választógomb-csoport nem számít. A címke az elem szövege, az ikonjai nélkül. Ha saját `BoDropdownTrigger` komponenst írsz, a kijelölt értéket magad tedd bele.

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

### A kijelölt elem elrejtése {#hide-the-selected-item}

Állítsd be a `hideSelection` propot, ha a kiváltó elem csak ikont mutat, vagy ha a választógomb-csoport a menü mellékes része. A csak ikont tartalmazó kiváltó elemnek adj `aria-label` attribútumot.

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

## Változó tartalom {#variable-content}

Az alapértelmezett slot szokásos Vue-tartalom, így az elemek reaktívan hozzáadhatók, eltávolíthatók vagy letilthatók. Gondoskodj arról, hogy a menü a tartalma változásakor is használható maradjon. Ne változtasd meg egy elem jelentését, amíg az fókuszban van.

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

## Vezérelt láthatóság {#controlled-visibility}

Ha egy másik vezérlőnek kell irányítania a menü láthatóságát, használd a `v-model:open` kötést. A gyökérkomponens ekkor is bezárja a menüt egy elem kiválasztása után, a menün kívüli mutatóművelet hatására, illetve az Esc billentyű lenyomására.

<ExampleFrame :code="controlledExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button @click="controlledOpen = !controlledOpen">Toggle menu</bo-button>
    <bo-dropdown v-model:open="controlledOpen">
      <template #trigger>Controlled menu</template>
      <bo-dropdown-item>Choose an action</bo-dropdown-item>
    </bo-dropdown>
  </div>
</ExampleFrame>

## Billentyűzetes interakció {#keyboard-interaction}

A kiváltó elem és a menü támogatja a billentyűzetes navigációt:

- Az `ArrowDown` megnyitja a menüt, és az első engedélyezett elemre helyezi a fókuszt.
- Az `ArrowUp` megnyitja a menüt, és az utolsó engedélyezett elemre helyezi a fókuszt.
- Az `ArrowDown` és az `ArrowUp` az engedélyezett elemek között mozgat.
- A `Home` és az `End` az első, illetve az utolsó engedélyezett elemre ugrik.
- Az `ArrowRight` megnyit egy almenüt, és az első elemére helyezi a fókuszt. Az `ArrowLeft` vagy az `Escape` bezárja. Jobbról balra írt szövegben a nyílbillentyűk szerepe felcserélődik.
- Az `Escape` bezárja a menüt, és visszaadja a fókuszt a kiváltó elemnek.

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

## Használati útmutató {#usage-guidance}

- Használj olyan látható címkét a kiváltó elemen, amely leírja az elérhető parancsokat.
- A `destructive` propot csak olyan műveletekhez használd, amelyeknek erős vizuális hangsúlyra van szükségük.
- A letiltott elemeket csak akkor hagyd a menüben, ha hasznos megmutatni, hogy milyen környezetben nem érhetők el.
- A menüt parancsokhoz használd, ne hosszú tartalomhoz vagy állandó navigációs listához.
- Ha űrlapon kell értéket választani, használd a [`bo-select`](./select) komponenst. A menü parancsokhoz és nézetbeállításokhoz való.

## Akadálymentesség {#accessibility}

- A tartalom egy menü. Műveletekhez használd, ne navigációhoz vagy űrlapmezőkhöz.
- A menü egyetlen tabulátorállomás. A <kbd>Tab</kbd> bezárja, és a fókuszt a kiváltó elemről továbbviszi.
- A kiváltó elem rendelkezik `aria-haspopup`, `aria-expanded` és `aria-controls` attribútummal, és ez adja a menü nevét.
- A csak ikont tartalmazó kiváltó elemnek adj `aria-label` attribútumot.
- A kijelölt elem címkéje a kiváltó elem nevének része, így a képernyőolvasó felolvassa az aktuális választást, például: „Sort Newest”.

## API-referencia {#api-reference}

### `BoDropdown` propok {#bodropdown-props}

| Prop            | Típus     | Alapértelmezett        | Leírás                                                                             |
| --------------- | --------- | ---------------------- | ---------------------------------------------------------------------------------- |
| `id`            | `string`  | Automatikusan generált | A legördülő menü gyökérelemének azonosítója.                                       |
| `dataTestId`    | `string`  | Automatikusan generált | A teszt azonosító attribútum.                                                      |
| `ariaLabel`     | `string`  | -                      | A kiváltó elem akadálymentes neve. Állítsd be, ha a kiváltó elem csak ikont mutat. |
| `hideSelection` | `boolean` | `false`                | Elrejti a kijelölt választógombos elemet a kiváltó elemen.                         |
| `disabled`      | `boolean` | `false`                | Letiltja a gyökérkomponens kiváltó elemét.                                         |
| `open`          | `boolean` | `false`                | A `v-model:open` által használt láthatósági állapot.                               |

### `BoDropdown` események és slotok {#bodropdown-events-and-slots}

| Név           | Típus     | Leírás                                                                         |
| ------------- | --------- | ------------------------------------------------------------------------------ |
| `update:open` | `boolean` | A komponens a láthatóság változásakor bocsátja ki.                             |
| `trigger`     | slot      | A gyökérkomponens által renderelt kiváltó gomb tartalma.                       |
| `default`     | slot      | Menüelemek, vagy egy `BoDropdownTrigger` és egy `BoDropdownContent` komponens. |

### `BoDropdownItem` propok és események {#bodropdownitem-props-and-events}

| Név           | Típus                 | Alapértelmezett | Leírás                                              |
| ------------- | --------------------- | --------------- | --------------------------------------------------- |
| `disabled`    | `boolean`             | `false`         | Megakadályozza az aktiválást és a fókuszálást.      |
| `destructive` | `boolean`             | `false`         | Destruktív elemstílust alkalmaz.                    |
| `inset`       | `boolean`             | `false`         | A szöveget a jelölőnégyzetes elemekhez igazítja.    |
| `shortcut`    | `string`              | -               | A megjelenített billentyűparancs.                   |
| `select`      | `(event: MouseEvent)` | -               | A komponens az elem aktiválásakor bocsátja ki.      |
| `default`     | slot                  | -               | Az elem tartalma, beleértve az opcionális ikonokat. |

### `BoDropdownCheckboxItem` és `BoDropdownRadioItem` propok {#bodropdowncheckboxitem-and-bodropdownradioitem-props}

Mindkettő elfogadja a `BoDropdownItem` propjait az `inset` kivételével, mert mindig helyet tartanak fenn a jelzőnek.

| Komponens                | Prop        | Típus              | Alapértelmezett | Leírás                                               |
| ------------------------ | ----------- | ------------------ | --------------- | ---------------------------------------------------- |
| `BoDropdownCheckboxItem` | `checked`   | `boolean`          | `false`         | A `v-model:checked` által használt állapot.          |
| `BoDropdownRadioGroup`   | `value`     | `string \| number` | -               | A `v-model:value` által használt kiválasztott érték. |
| `BoDropdownRadioGroup`   | `ariaLabel` | `string`           | -               | A csoport neve.                                      |
| `BoDropdownRadioItem`    | `value`     | `string \| number` | -               | Kötelező. Az elem által képviselt érték.             |

### `BoDropdownSub` propok és slotok {#bodropdownsub-props-and-slots}

| Név          | Típus     | Alapértelmezett        | Leírás                                               |
| ------------ | --------- | ---------------------- | ---------------------------------------------------- |
| `id`         | `string`  | Automatikusan generált | Az almenüt megnyitó elem azonosítója.                |
| `dataTestId` | `string`  | Automatikusan generált | A teszt azonosító attribútum.                        |
| `label`      | `string`  | -                      | Az almenüt megnyitó elem szövege.                    |
| `disabled`   | `boolean` | `false`                | Megakadályozza az almenü megnyitását.                |
| `inset`      | `boolean` | `false`                | A szöveget a jelölőnégyzetes elemekhez igazítja.     |
| `open`       | `boolean` | `false`                | A `v-model:open` által használt láthatósági állapot. |
| `trigger`    | slot      | -                      | Az almenüt megnyitó elem tartalma.                   |
| `default`    | slot      | -                      | Az almenü elemei.                                    |

### Tartalmi alapelemek {#content-primitives}

| Komponens             | Propok | Leírás                                                              |
| --------------------- | ------ | ------------------------------------------------------------------- |
| `BoDropdownTrigger`   | -      | Kiváltó gomb. Lecseréli a gyökérkomponens által renderelt gombot.   |
| `BoDropdownContent`   | -      | Menüfelület. Lecseréli a gyökérkomponens által renderelt felületet. |
| `BoDropdownLabel`     | -      | Nem interaktív csoportcímke. Támogatja az `inset` propot.           |
| `BoDropdownSeparator` | -      | Vizuális és szemantikus elválasztó a csoportok között.              |
