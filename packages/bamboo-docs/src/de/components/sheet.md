---
title: Sheet
description: Zeigen Sie ergänzende Inhalte in einem Panel an, das an einem Bildschirmrand angedockt ist.
category: overlay
tags: [sheet, drawer, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoInput, BoSheet } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const name = ref('Pedro Duarte');
const side = ref<'top' | 'bottom' | 'left' | 'right'>('right');
const sideOpen = ref(false);
const example = `<bo-button kind="outline" @click="open = true">Edit profile</bo-button>
<bo-sheet
  v-model:open="open"
  title="Edit profile"
  description="Make changes to your profile here. Click save when you're done."
>
  <bo-input v-model="name" label="Name" />
  <template #footer>
    <bo-button @click="open = false">Save changes</bo-button>
    <bo-button kind="outline" @click="open = false">Cancel</bo-button>
  </template>
</bo-sheet>`;
const sideExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="outline" @click="side = 'top'; sideOpen = true">Top</bo-button>
  <bo-button kind="outline" @click="side = 'right'; sideOpen = true">Right</bo-button>
  <bo-button kind="outline" @click="side = 'bottom'; sideOpen = true">Bottom</bo-button>
  <bo-button kind="outline" @click="side = 'left'; sideOpen = true">Left</bo-button>
</div>
<bo-sheet
  v-model:open="sideOpen"
  :side="side"
  title="Sheet side"
  description="The sheet slides in from the selected edge."
/>`;
</script>

# Sheet

`bo-sheet` zeigt Inhalte, die die Seite ergänzen, zum Beispiel ein Einstellungsformular oder einen Filterbereich, in einem Panel an, das an einem Bildschirmrand angedockt ist. Solange das Sheet geöffnet ist, sperrt es das Scrollen der Seite, hält den Tastaturfokus im Panel und schließt sich, wenn Sie die Esc-Taste drücken. Beim Schließen kehrt der Fokus zu dem Element zurück, das das Sheet geöffnet hat.

## Verwendung {#usage}

Steuern Sie das Sheet mit `v-model:open`. Die Props `title` und `description` rendern den Header, der Default-Slot ist der Inhaltsbereich, und der Slot `footer` enthält die Aktionen. Header, Inhaltsbereich und Footer haben jeweils einen Innenabstand von 16 px.

<ExampleFrame :code="example">
  <bo-button kind="outline" @click="open = true">Edit profile</bo-button>
  <bo-sheet
    v-model:open="open"
    title="Edit profile"
    description="Make changes to your profile here. Click save when you're done."
  >
    <bo-input v-model="name" label="Name" />
    <template #footer>
      <bo-button @click="open = false">Save changes</bo-button>
      <bo-button kind="outline" @click="open = false">Cancel</bo-button>
    </template>
  </bo-sheet>
</ExampleFrame>

## Seite {#side}

Setzen Sie `side` auf `top`, `right`, `bottom` oder `left`. Sheets oben und unten erstrecken sich über die gesamte Bildschirmbreite und wachsen mit ihrem Inhalt. Sheets links und rechts füllen die Bildschirmhöhe aus und nehmen auf kleinen Bildschirmen drei Viertel der Breite ein.

<ExampleFrame :code="sideExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="outline" @click="side = 'top'; sideOpen = true">Top</bo-button>
    <bo-button kind="outline" @click="side = 'right'; sideOpen = true">Right</bo-button>
    <bo-button kind="outline" @click="side = 'bottom'; sideOpen = true">Bottom</bo-button>
    <bo-button kind="outline" @click="side = 'left'; sideOpen = true">Left</bo-button>
  </div>
  <bo-sheet v-model:open="sideOpen" :side="side" title="Sheet side" description="The sheet slides in from the selected edge." />
</ExampleFrame>

## Größe {#size}

Die Prop `size` legt ab dem Breakpoint `sm` die maximale Breite eines Sheets links oder rechts fest: `sm` ist 320 px, `default` 384 px und `lg` 512 px breit, und `full` füllt den Bildschirm. Sheets oben und unten ignorieren die Prop.

## Barrierefreiheit {#accessibility}

- Das Panel hat `role="dialog"` und `aria-modal="true"`. Wenn Sie `title` oder `description` setzen, verweist das Panel mit `aria-labelledby` und `aria-describedby` darauf.
- Wenn Sie den Titel mit dem Slot `header` ersetzen, setzen Sie `ariaLabel`, damit das Sheet einen zugänglichen Namen behält.
- Die Tabulatortaste und Umschalt+Tabulatortaste durchlaufen die fokussierbaren Elemente im Panel.

## API {#api}

### Props {#props}

| Prop              | Typ                                  | Standardwert        | Beschreibung                                                                                         |
| ----------------- | ------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatisch erzeugt | Die ID des Sheet-Panels.                                                                             |
| `dataTestId`      | `string`                             | Automatisch erzeugt | Die `data-testid` des Sheet-Panels.                                                                  |
| `open`            | `boolean`                            | `false`             | Bei `true` ist das Sheet geöffnet. Verwenden Sie die Prop mit `v-model:open`.                        |
| `title`           | `string`                             | -                   | Der Titel im generierten Header.                                                                     |
| `description`     | `string`                             | -                   | Die Beschreibung unter dem Titel.                                                                    |
| `side`            | `top \| right \| bottom \| left`     | `right`             | Der Bildschirmrand, von dem aus das Sheet hereingleitet.                                             |
| `size`            | `sm \| default \| lg \| full`        | `default`           | Die maximale Breite eines Sheets links oder rechts. Sheets oben und unten ignorieren die Prop.       |
| `closeOnBackdrop` | `boolean`                            | `true`              | Bei `true` schließt ein Klick auf den Hintergrund das Sheet.                                         |
| `closeOnEscape`   | `boolean`                            | `true`              | Bei `true` schließt die Esc-Taste das Sheet.                                                         |
| `showClose`       | `boolean`                            | `true`              | Bei `true` zeigt das Sheet oben rechts eine Schließen-Schaltfläche an.                               |
| `closeAriaLabel`  | `string`                             | `Close`             | Der zugängliche Name der Schließen-Schaltfläche.                                                     |
| `role`            | `HTMLAttributes['role']`             | `dialog`            | Die ARIA-Rolle des Panels.                                                                           |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                   | Der zugängliche Name des Panels, wenn kein sichtbarer Titel es beschriftet.                          |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                   | Die ID des Elements, das das Panel beschriftet. Sie überschreibt die ID des generierten Titels.      |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                   | Die ID des Elements, das das Panel beschreibt. Sie überschreibt die ID der generierten Beschreibung. |

### Events {#events}

| Event         | Payload   | Beschreibung                                              |
| ------------- | --------- | --------------------------------------------------------- |
| `update:open` | `boolean` | Das Sheet löst es aus, wenn es sich öffnet oder schließt. |
| `close`       | -         | Das Sheet löst es aus, wenn es sich schließt.             |

### Slots {#slots}

| Name      | Beschreibung                                                   |
| --------- | -------------------------------------------------------------- |
| `default` | Der Inhaltsbereich des Sheets.                                 |
| `header`  | Der Inhalt, der den generierten Titel ersetzt.                 |
| `footer`  | Der Inhalt des Footers, in der Regel die Aktionsschaltflächen. |
