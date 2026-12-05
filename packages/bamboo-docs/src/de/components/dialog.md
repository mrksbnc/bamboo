---
title: Dialog
description: Ein modales Overlay für fokussierte Inhalte, Formulare und Aktionen.
category: overlay
tags:
  - dialog
  - modal
  - overlay
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDialog } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const sizedOpen = ref(false);
const selectedSize = ref<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default');
const customOpen = ref(false);
const behaviorOpen = ref(false);
const infoOpen = ref(false);
const warningOpen = ref(false);
const variantOpen = ref(false);
const variantResult = ref('No decision yet');

const basicExample = `<bo-button size="sm" @click="open = true">Open dialog</bo-button>
<bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
  <p>Dialog body content.</p>
  <template #footer>
    <bo-button size="sm" variant="secondary" @click="open = false">Cancel</bo-button>
    <bo-button size="sm" @click="open = false">Save</bo-button>
  </template>
</bo-dialog>`;

const sizesExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
  <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
  <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
</div>
<bo-dialog v-model:open="sizedOpen" :size="selectedSize" title="Dialog size">
  <p>The panel size follows the selected button.</p>
</bo-dialog>`;

const slotsExample = `<bo-button size="sm" kind="outline" @click="customOpen = true">Custom slots</bo-button>
<bo-dialog v-model:open="customOpen" :show-close="false">
  <template #header>
    <div class="font-semibold">Custom header</div>
  </template>
  <p>Use the slots when generated title content is not enough.</p>
  <template #footer>
    <bo-button size="sm" @click="customOpen = false">Close</bo-button>
  </template>
</bo-dialog>`;

const behaviorExample = `<bo-button size="sm" kind="outline" @click="behaviorOpen = true">Review changes</bo-button>
<bo-dialog
  v-model:open="behaviorOpen"
  title="Review changes"
  :close-on-backdrop="false"
  :close-on-escape="false"
>
  <p>Close this dialog with its explicit action.</p>
  <template #footer>
    <bo-button size="sm" @click="behaviorOpen = false">Close</bo-button>
  </template>
</bo-dialog>`;

const variantExample = `<div class="grid justify-items-start gap-3">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" kind="outline" variant="primary" @click="infoOpen = true">Info</bo-button>
    <bo-button size="sm" kind="outline" variant="warning" @click="warningOpen = true">
      Warning
    </bo-button>
    <bo-button size="sm" kind="outline" variant="destructive" @click="variantOpen = true">
      Destructive
    </bo-button>
  </div>
  <bo-dialog v-model:open="infoOpen" variant="info" title="Information">
    <p>Your profile is visible to your team.</p>
  </bo-dialog>
  <bo-dialog v-model:open="warningOpen" variant="warning" title="Review changes">
    <p>These changes affect the next deployment.</p>
  </bo-dialog>
  <bo-dialog
    v-model:open="variantOpen"
    variant="destructive"
    role="alertdialog"
    title="Delete project?"
    description="This action cannot be undone."
  >
    <p>The project and its data will be permanently removed.</p>
    <template #footer>
      <bo-button
        size="sm"
        variant="secondary"
        @click="variantOpen = false; variantResult = 'Deletion canceled'"
      >
        Cancel
      </bo-button>
      <bo-button
        size="sm"
        variant="destructive"
        @click="variantOpen = false; variantResult = 'Project deletion confirmed'"
      >
        Delete project
      </bo-button>
    </template>
  </bo-dialog>
  <span class="text-sm text-bo-muted-foreground">{{ variantResult }}</span>
</div>`;
</script>

# Dialog

`bo-dialog` zeigt fokussierte Inhalte, ein Formular oder eine Entscheidung in einem Fenster über der Seite an. Die Komponente teleportiert das Panel nach `body` und dimmt die Seite dahinter ab. Solange der Dialog geöffnet ist, sperrt er das Scrollen der Seite, hält den Tastaturfokus im Panel und schließt sich, wenn Sie die Esc-Taste drücken. Beim Schließen kehrt der Fokus zu dem Element zurück, das den Dialog geöffnet hat.

## Grundlegende Verwendung {#basic-usage}

Steuern Sie den Dialog mit `v-model:open`. Die Props `title` und `description` rendern den Standard-Header. Der Default-Slot ist der Inhaltsbereich, und der Slot `footer` enthält die Aktionen. Header, Inhaltsbereich und Footer sind durch einen Abstand von 16 px getrennt.

<ExampleFrame :code="basicExample">
  <bo-button size="sm" @click="open = true">Open dialog</bo-button>
  <bo-dialog v-model:open="open" title="Edit profile" description="Update your public details.">
    <p>Dialog body content.</p>
    <template #footer>
      <bo-button size="sm" variant="secondary" @click="open = false">Cancel</bo-button>
      <bo-button size="sm" @click="open = false">Save</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Varianten und Bestätigung {#variants-and-confirmation}

Die Variante `default` ist eine neutrale Fläche. Die Varianten `info`, `warning` und `destructive` färben den Rahmen ein und fügen vor dem Titel ein Symbol hinzu; `destructive` färbt zusätzlich den Titel. Varianten fügen keine Aktionen hinzu und lösen keine aus. Platzieren Sie die Entscheidungsschaltflächen daher im Slot `footer`. Wenn Nutzer eine folgenreiche Aktion bestätigen oder abbrechen müssen, setzen Sie `role="alertdialog"`, oder verwenden Sie [`bo-alert-dialog`](./alert-dialog).

<ExampleFrame :code="variantExample">
  <div class="grid justify-items-start gap-3">
    <div class="flex flex-wrap gap-2">
      <bo-button size="sm" kind="outline" variant="primary" @click="infoOpen = true">Info</bo-button>
      <bo-button size="sm" kind="outline" variant="warning" @click="warningOpen = true">Warning</bo-button>
      <bo-button size="sm" kind="outline" variant="destructive" @click="variantOpen = true">Destructive</bo-button>
    </div>
    <bo-dialog v-model:open="infoOpen" variant="info" title="Information">
      <p>Your profile is visible to your team.</p>
    </bo-dialog>
    <bo-dialog v-model:open="warningOpen" variant="warning" title="Review changes">
      <p>These changes affect the next deployment.</p>
    </bo-dialog>
    <bo-dialog
      v-model:open="variantOpen"
      variant="destructive"
      role="alertdialog"
      title="Delete project?"
      description="This action cannot be undone."
    >
      <p>The project and its data will be permanently removed.</p>
      <template #footer>
        <bo-button size="sm" variant="secondary" @click="variantOpen = false; variantResult = 'Deletion canceled'">Cancel</bo-button>
        <bo-button size="sm" variant="destructive" @click="variantOpen = false; variantResult = 'Project deletion confirmed'">Delete project</bo-button>
      </template>
    </bo-dialog>
    <span class="text-sm text-bo-muted-foreground">{{ variantResult }}</span>
  </div>
</ExampleFrame>

## Größen {#sizes}

Die Prop `size` legt ab dem Breakpoint `sm` die maximale Breite des Panels fest: `sm` ist 384 px, `default` 512 px, `lg` 672 px und `xl` 896 px breit, und `full` füllt den Bildschirm abzüglich eines Rands von 16 px. Unterhalb des Breakpoints `sm` füllt jede Größe den Bildschirm abzüglich des Rands. Wenn der Inhalt höher als der Bildschirm ist, scrollt der Inhaltsbereich, und Header und Footer bleiben sichtbar.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
    <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
    <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
  </div>
  <bo-dialog v-model:open="sizedOpen" :size="selectedSize" title="Dialog size">
    <p>The panel size follows the selected button.</p>
  </bo-dialog>
</ExampleFrame>

## Header- und Footer-Slots {#header-and-footer-slots}

Der Slot `header` ersetzt den generierten Titel und das Symbol. Wenn Sie zusätzlich `description` setzen, wird die Beschreibung weiterhin unter dem Slot-Inhalt gerendert. Der Dialog rendert den Footer nur, wenn Sie den Slot `footer` angeben. Wenn Sie die Schließen-Schaltfläche ausblenden, geben Sie Nutzern eine andere eindeutige Möglichkeit, den Dialog zu schließen.

<ExampleFrame :code="slotsExample">
  <bo-button size="sm" kind="outline" @click="customOpen = true">Custom slots</bo-button>
  <bo-dialog v-model:open="customOpen" :show-close="false">
    <template #header>
      <div class="font-semibold">Custom header</div>
    </template>
    <p>Use the slots when generated title content is not enough.</p>
    <template #footer>
      <bo-button size="sm" @click="customOpen = false">Close</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Schließverhalten {#closing-behavior}

Die Schließen-Schaltfläche, ein Klick auf den Hintergrund und die Esc-Taste schließen den Dialog standardmäßig. Wenn Nutzer einen expliziten Ablauf abschließen müssen, setzen Sie `closeOnBackdrop` oder `closeOnEscape` auf `false`. Die Schließen-Schaltfläche bleibt verfügbar, sofern Sie `showClose` nicht auf `false` setzen.

<ExampleFrame :code="behaviorExample">
  <bo-button size="sm" kind="outline" @click="behaviorOpen = true">Review changes</bo-button>
  <bo-dialog
    v-model:open="behaviorOpen"
    title="Review changes"
    :close-on-backdrop="false"
    :close-on-escape="false"
  >
    <p>Close this dialog with its explicit action.</p>
    <template #footer>
      <bo-button size="sm" @click="behaviorOpen = false">Close</bo-button>
    </template>
  </bo-dialog>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Panel hat `role="dialog"` und `aria-modal="true"`. Wenn Sie `title` oder `description` setzen, verweist das Panel mit `aria-labelledby` und `aria-describedby` darauf.
- Wenn ein eigener Header den Titel ersetzt, setzen Sie `ariaLabel` oder `ariaLabelledBy`, damit der Dialog einen zugänglichen Namen behält.
- Wenn sich der Dialog öffnet, wechselt der Fokus zum Panel. Die Tabulatortaste und Umschalt+Tabulatortaste durchlaufen die fokussierbaren Elemente im Panel und erreichen nie die Seite dahinter.
- Wenn sich der Dialog schließt, kehrt der Fokus zu dem Element zurück, das vor dem Öffnen den Fokus hatte.
- Wenn Sie ein zweites Overlay über dem Dialog öffnen, verarbeitet nur das oberste Overlay die Esc-Taste und die Tabulatortaste, und die Seite bleibt gesperrt, bis beide geschlossen sind.

## Hinweise zur Verwendung {#usage-guidance}

- Verwenden Sie einen Dialog für fokussierte Arbeit, die kein Bestätigungsschritt ist. Für Bestätigungen verwenden Sie [`bo-alert-dialog`](./alert-dialog).
- Platzieren Sie die primäre Aktion im Footer, und sorgen Sie dafür, dass das Abbrechen leicht zu finden ist.
- Deaktivieren Sie das Schließen per Hintergrund und per Esc-Taste nicht gleichzeitig, es sei denn, der Ablauf erfordert eine explizite Entscheidung.
- Halten Sie den Titel kurz.

## API-Referenz {#api-reference}

### Props {#props}

| Prop              | Typ                                  | Standardwert        | Beschreibung                                                                                         |
| ----------------- | ------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatisch erzeugt | Die ID des Dialog-Panels.                                                                            |
| `dataTestId`      | `string`                             | Automatisch erzeugt | Die `data-testid` des Dialog-Panels.                                                                 |
| `open`            | `boolean`                            | `false`             | Bei `true` ist der Dialog geöffnet. Verwenden Sie die Prop mit `v-model:open`.                       |
| `title`           | `string`                             | -                   | Der Titel im generierten Header.                                                                     |
| `description`     | `string`                             | -                   | Die Beschreibung unter dem Titel.                                                                    |
| `size`            | `BoDialogSize`                       | `default`           | Die maximale Breite des Panels: `sm`, `default`, `lg`, `xl` oder `full`.                             |
| `variant`         | `BoDialogVariant`                    | `default`           | Die visuelle Betonung: `default`, `info`, `warning` oder `destructive`.                              |
| `closeOnBackdrop` | `boolean`                            | `true`              | Bei `true` schließt ein Klick auf den Hintergrund den Dialog.                                        |
| `closeOnEscape`   | `boolean`                            | `true`              | Bei `true` schließt die Esc-Taste den Dialog.                                                        |
| `showClose`       | `boolean`                            | `true`              | Bei `true` zeigt der Dialog oben rechts eine Schließen-Schaltfläche an.                              |
| `closeAriaLabel`  | `string`                             | `Close`             | Der zugängliche Name der Schließen-Schaltfläche.                                                     |
| `role`            | `HTMLAttributes['role']`             | `dialog`            | Die ARIA-Rolle des Panels.                                                                           |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                   | Der zugängliche Name des Panels, wenn kein sichtbarer Titel es beschriftet.                          |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                   | Die ID des Elements, das das Panel beschriftet. Sie überschreibt die ID des generierten Titels.      |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                   | Die ID des Elements, das das Panel beschreibt. Sie überschreibt die ID der generierten Beschreibung. |

### Events {#events}

| Event         | Payload   | Beschreibung                                               |
| ------------- | --------- | ---------------------------------------------------------- |
| `update:open` | `boolean` | Der Dialog löst es aus, wenn er sich öffnet oder schließt. |
| `close`       | -         | Der Dialog löst es aus, wenn er sich schließt.             |

### Slots {#slots}

| Name      | Beschreibung                                                   |
| --------- | -------------------------------------------------------------- |
| `default` | Der Inhaltsbereich des Dialogs.                                |
| `header`  | Der Inhalt, der den generierten Titel ersetzt.                 |
| `footer`  | Der Inhalt des Footers, in der Regel die Aktionsschaltflächen. |
