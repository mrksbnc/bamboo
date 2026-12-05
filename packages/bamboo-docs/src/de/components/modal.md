---
title: Modal
description: Zeigen Sie fokussierte Inhalte in einem Overlay-Fenster an.
category: overlay
tags: [modal, dialog, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoModal } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const footerOpen = ref(false);
const longOpen = ref(false);
const example = `<bo-button @click="open = true">Open modal</bo-button>
<bo-modal :open="open" title="Project settings" @close="open = false">
  <p>Update the name and visibility of this project.</p>
</bo-modal>`;
const footerExample = `<bo-button kind="outline" @click="footerOpen = true">Edit project</bo-button>
<bo-modal v-model:open="footerOpen" title="Edit project">
  <p>Changes apply to every member of the project.</p>
  <template #footer>
    <bo-button kind="outline" @click="footerOpen = false">Cancel</bo-button>
    <bo-button @click="footerOpen = false">Save changes</bo-button>
  </template>
</bo-modal>`;
const longExample = `<bo-button kind="outline" @click="longOpen = true">Read the terms</bo-button>
<bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
  <p v-for="section in 20" :key="section">
    Section {{ section }}. Shared content is visible to the members of your organization.
  </p>
  <template #footer>
    <bo-button @click="longOpen = false">Accept</bo-button>
  </template>
</bo-modal>`;
</script>

# Modal

`bo-modal` zeigt Inhalte an, die die Aufmerksamkeit des Benutzers erfordern, bevor er zur Seite zurückkehrt. Das Modal sieht aus und verhält sich wie [`bo-dialog`](./dialog): Es sperrt das Scrollen der Seite, hält den Tastaturfokus im Panel und setzt den Fokus beim Schließen zurück auf das Element, das es geöffnet hat.

## Verwendung {#usage}

Übergeben Sie `open`, und aktualisieren Sie den Wert, wenn das Modal `close` auslöst.

<ExampleFrame :code="example">
  <bo-button @click="open = true">Open modal</bo-button>
  <bo-modal :open="open" title="Project settings" @close="open = false">
    <p>Update the name and visibility of this project.</p>
  </bo-modal>
</ExampleFrame>

## Aktionen in der Fußzeile {#footer-actions}

Platzieren Sie die Aktionen im Slot `footer`. Das Modal löst außerdem `update:open` aus. Sie können also `v-model:open` verwenden, statt `close` zu verarbeiten.

<ExampleFrame :code="footerExample">
  <bo-button kind="outline" @click="footerOpen = true">Edit project</bo-button>
  <bo-modal v-model:open="footerOpen" title="Edit project">
    <p>Changes apply to every member of the project.</p>
    <template #footer>
      <bo-button kind="outline" @click="footerOpen = false">Cancel</bo-button>
      <bo-button @click="footerOpen = false">Save changes</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Lange Inhalte {#long-content}

Das Panel ist nie höher als der Bildschirm abzüglich eines Rands von 16 px. Wenn der Inhalt länger ist, scrollt der Inhaltsbereich, und Kopf- und Fußzeile bleiben sichtbar.

<ExampleFrame :code="longExample">
  <bo-button kind="outline" @click="longOpen = true">Read the terms</bo-button>
  <bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
    <p v-for="section in 20" :key="section">
      Section {{ section }}. Shared content is visible to the members of your organization.
    </p>
    <template #footer>
      <bo-button @click="longOpen = false">Accept</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Panel hat `role="dialog"` und `aria-modal="true"`. Der Titel beschriftet das Panel, und der Inhaltsbereich beschreibt es.
- Wenn Sie den Titel durch den Slot `header` ersetzen, setzen Sie `ariaLabel`, damit das Modal einen zugänglichen Namen behält.
- Mit der Tabulatortaste und Umschalt+Tabulatortaste wechseln Sie reihum zwischen den fokussierbaren Elementen im Panel. Die Esc-Taste schließt das Modal, sofern Sie `closeOnEscape` nicht auf `false` setzen.

## API {#api}

### Props {#props}

| Prop              | Typ                                  | Standardwert        | Beschreibung                                                                                    |
| ----------------- | ------------------------------------ | ------------------- | ----------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatisch erzeugt | Die ID des Modal-Panels.                                                                        |
| `dataTestId`      | `string`                             | Automatisch erzeugt | Das `data-testid` des Modal-Panels.                                                             |
| `open`            | `boolean`                            | `false`             | Bei `true` ist das Modal geöffnet.                                                              |
| `title`           | `string`                             | -                   | Der Titel in der erzeugten Kopfzeile.                                                           |
| `size`            | `sm \| default \| lg \| xl \| full`  | `default`           | Die maximale Breite des Panels ab dem Breakpoint `sm`.                                          |
| `closeOnBackdrop` | `boolean`                            | `true`              | Bei `true` schließt ein Klick auf den Hintergrund das Modal.                                    |
| `closeOnEscape`   | `boolean`                            | `true`              | Bei `true` schließt das Drücken der Esc-Taste das Modal.                                        |
| `showClose`       | `boolean`                            | `true`              | Bei `true` zeigt das Modal in seiner oberen rechten Ecke eine Schließen-Schaltfläche.           |
| `closeAriaLabel`  | `string`                             | `Close`             | Der zugängliche Name der Schließen-Schaltfläche.                                                |
| `role`            | `HTMLAttributes['role']`             | `dialog`            | Die ARIA-Rolle des Panels.                                                                      |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                   | Der zugängliche Name des Panels, wenn kein sichtbarer Titel es beschriftet.                     |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                   | Die ID des Elements, das das Panel beschriftet. Sie überschreibt die erzeugte Titel-ID.         |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                   | Die ID des Elements, das das Panel beschreibt. Der Standardwert ist die ID des Inhaltsbereichs. |

### Events {#events}

| Event         | Payload   | Beschreibung                                              |
| ------------- | --------- | --------------------------------------------------------- |
| `close`       | -         | Das Modal löst es aus, wenn es geschlossen werden möchte. |
| `update:open` | `boolean` | Das Modal löst es mit `false` aus, wenn es sich schließt. |

### Slots {#slots}

| Name      | Beschreibung                                                    |
| --------- | --------------------------------------------------------------- |
| `default` | Der Inhaltsbereich des Modals.                                  |
| `header`  | Der Inhalt, der den erzeugten Titel ersetzt.                    |
| `footer`  | Der Inhalt der Fußzeile, in der Regel die Aktionsschaltflächen. |
