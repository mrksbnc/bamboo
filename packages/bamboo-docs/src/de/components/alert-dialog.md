---
title: Alert Dialog
description: Unterbrechen Sie den Benutzer mit einer wichtigen Entscheidung, die eine Antwort erfordert.
category: overlay
tags: [alert-dialog, dialog, confirmation, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoAlertDialog, BoButton, BoIcon } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const result = ref('No decision yet');
const destructiveOpen = ref(false);
const example = `<div class="flex items-center gap-3">
  <bo-button kind="outline" @click="open = true">Show dialog</bo-button>
  <bo-alert-dialog
    v-model:open="open"
    title="Are you absolutely sure?"
    description="This action cannot be undone. This will permanently delete your account."
    @confirm="result = 'Confirmed'"
    @cancel="result = 'Canceled'"
  />
  <span>{{ result }}</span>
</div>`;
const smallOpen = ref(false);
const smallExample = `<bo-button kind="outline" @click="smallOpen = true">Connect accessory</bo-button>
<bo-alert-dialog
  v-model:open="smallOpen"
  size="sm"
  title="Connect the accessory?"
  description="The accessory can then read the battery level."
  confirm-text="Connect"
/>`;
const mediaOpen = ref(false);
const mediaExample = `<bo-button kind="outline" @click="mediaOpen = true">Share project</bo-button>
<bo-alert-dialog
  v-model:open="mediaOpen"
  title="Share this project?"
  description="Anyone with the link can view the project and make changes."
  confirm-text="Share"
>
  <template #media><bo-icon icon="share" aria-hidden="true" /></template>
</bo-alert-dialog>`;
const destructiveExample = `<bo-button variant="destructive" @click="destructiveOpen = true">Delete project</bo-button>
<bo-alert-dialog
  v-model:open="destructiveOpen"
  variant="destructive"
  title="Delete this project?"
  description="All boards and documents in the project are removed permanently."
  confirm-text="Delete project"
/>`;
</script>

# Alert Dialog

`bo-alert-dialog` fordert den Benutzer auf, eine wichtige Aktion wie das Löschen von Daten zu bestätigen oder abzubrechen. Anders als [`bo-dialog`](./dialog) schließt sich die Komponente nicht, wenn der Benutzer auf den Hintergrund klickt, und standardmäßig auch nicht mit der Esc-Taste. Der Benutzer muss also eine Aktion wählen. Solange der Dialog geöffnet ist, sperrt er das Scrollen der Seite und hält den Tastaturfokus im Panel. Wenn er sich schließt, kehrt der Fokus zu dem Element zurück, das ihn geöffnet hat.

## Verwendung {#usage}

Steuern Sie den Alert-Dialog mit `v-model:open`. Die Fußzeile zeigt immer eine Bestätigen-Schaltfläche und, sofern Sie `showCancel` nicht auf `false` setzen, eine Abbrechen-Schaltfläche. Beide Schaltflächen schließen den Dialog. Reagieren Sie auf `confirm` und `cancel`, um die Auswahl zu verarbeiten.

<ExampleFrame :code="example">
  <div class="flex items-center gap-3">
    <bo-button kind="outline" @click="open = true">Show dialog</bo-button>
    <bo-alert-dialog
      v-model:open="open"
      title="Are you absolutely sure?"
      description="This action cannot be undone. This will permanently delete your account."
      @confirm="result = 'Confirmed'"
      @cancel="result = 'Canceled'"
    />
    <span>{{ result }}</span>
  </div>
</ExampleFrame>

## Destruktive Aktionen {#destructive-actions}

Wenn die Aktion Daten zerstört, setzen Sie `variant="destructive"`. Der Titel und die Bestätigen-Schaltfläche verwenden dann die destruktive Farbe.

<ExampleFrame :code="destructiveExample">
  <bo-button variant="destructive" @click="destructiveOpen = true">Delete project</bo-button>
  <bo-alert-dialog
    v-model:open="destructiveOpen"
    variant="destructive"
    title="Delete this project?"
    description="All boards and documents in the project are removed permanently."
    confirm-text="Delete project"
  />
</ExampleFrame>

## Kleine Größe {#small-size}

Setzen Sie für eine kurze Frage `size="sm"`. Das Panel ist schmaler, der Text ist zentriert, und beide Schaltflächen haben dieselbe Breite.

<ExampleFrame :code="smallExample">
  <bo-button kind="outline" @click="smallOpen = true">Connect accessory</bo-button>
  <bo-alert-dialog
    v-model:open="smallOpen"
    size="sm"
    title="Connect the accessory?"
    description="The accessory can then read the battery level."
    confirm-text="Connect"
  />
</ExampleFrame>

## Medien {#media}

Verwenden Sie den Slot `media` für ein Icon oder ein Bild. Es erscheint neben dem Text, auf einem schmalen Bildschirm und in der kleinen Größe über dem Text.

<ExampleFrame :code="mediaExample">
  <bo-button kind="outline" @click="mediaOpen = true">Share project</bo-button>
  <bo-alert-dialog
    v-model:open="mediaOpen"
    title="Share this project?"
    description="Anyone with the link can view the project and make changes."
    confirm-text="Share"
  >
    <template #media><bo-icon icon="share" aria-hidden="true" /></template>
  </bo-alert-dialog>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Panel hat `role="alertdialog"` und `aria-modal="true"`. Der Titel beschriftet das Panel, und die Beschreibung beschreibt es.
- Mit der Tabulatortaste und Umschalt+Tabulatortaste wechseln Sie reihum zwischen den Schaltflächen im Panel.
- Wenn Sie `closeOnEscape` auf `true` setzen, bricht die Esc-Taste den Dialog ab. Wenn Sie `showClose` auf `true` setzen, bricht ihn auch die Schließen-Schaltfläche ab.

## API {#api}

### Props {#props}

| Prop              | Typ                                  | Standardwert        | Beschreibung                                                                                   |
| ----------------- | ------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatisch erzeugt | Die ID des Alert-Dialog-Panels.                                                                |
| `dataTestId`      | `string`                             | Automatisch erzeugt | Das `data-testid` des Alert-Dialog-Panels.                                                     |
| `open`            | `boolean`                            | `false`             | Bei `true` ist der Alert-Dialog geöffnet. Verwenden Sie die Prop mit `v-model:open`.           |
| `title`           | `string`                             | -                   | Die Frage oder Aussage, auf die der Benutzer antwortet.                                        |
| `description`     | `string`                             | -                   | Die Folgen der Aktion.                                                                         |
| `confirmText`     | `string`                             | `Continue`          | Die Beschriftung der Bestätigen-Schaltfläche.                                                  |
| `cancelText`      | `string`                             | `Cancel`            | Die Beschriftung der Abbrechen-Schaltfläche.                                                   |
| `showCancel`      | `boolean`                            | `true`              | Bei `true` zeigt die Fußzeile eine Abbrechen-Schaltfläche.                                     |
| `variant`         | `default \| destructive`             | `default`           | Die visuelle Hervorhebung des Titels und der Bestätigen-Schaltfläche.                          |
| `size`            | `default \| sm`                      | `default`           | Die Größe des Panels. `sm` ist schmaler und zentriert den Text.                                |
| `closeOnEscape`   | `boolean`                            | `false`             | Bei `true` bricht das Drücken der Esc-Taste den Alert-Dialog ab.                               |
| `showClose`       | `boolean`                            | `false`             | Bei `true` zeigt der Alert-Dialog eine Schließen-Schaltfläche, die ihn abbricht.               |
| `closeAriaLabel`  | `string`                             | `Close`             | Der zugängliche Name der Schließen-Schaltfläche.                                               |
| `role`            | `HTMLAttributes['role']`             | `alertdialog`       | Die ARIA-Rolle des Panels.                                                                     |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                   | Der zugängliche Name des Panels, wenn kein sichtbarer Titel es beschriftet.                    |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                   | Die ID des Elements, das das Panel beschriftet. Sie überschreibt die erzeugte Titel-ID.        |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                   | Die ID des Elements, das das Panel beschreibt. Sie überschreibt die erzeugte Beschreibungs-ID. |

### Events {#events}

| Event         | Payload   | Beschreibung                                                     |
| ------------- | --------- | ---------------------------------------------------------------- |
| `update:open` | `boolean` | Der Alert-Dialog löst es aus, wenn er sich öffnet oder schließt. |
| `confirm`     | -         | Der Alert-Dialog löst es aus, wenn der Benutzer bestätigt.       |
| `cancel`      | -         | Der Alert-Dialog löst es aus, wenn der Benutzer abbricht.        |
| `close`       | -         | Der Alert-Dialog löst es nach `confirm` oder `cancel` aus.       |

### Slots {#slots}

| Name      | Beschreibung                                              |
| --------- | --------------------------------------------------------- |
| `default` | Zusätzlicher Inhalt zwischen Kopf- und Fußzeile.          |
| `media`   | Ein Icon oder ein Bild neben dem Text.                    |
| `header`  | Zusätzlicher Inhalt unter dem Titel und der Beschreibung. |
