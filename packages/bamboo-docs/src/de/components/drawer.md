---
title: Drawer
description: Zeigen Sie zugehörige Inhalte in einem Panel an, das vom Bildschirmrand hereingleitet.
category: overlay
tags: [drawer, overlay]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDrawer, BoDrawerViewport, useDrawer } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const leftOpen = ref(false);
const { show, clear } = useDrawer();
const example = `<bo-button @click="open = true">Open drawer</bo-button>
<bo-drawer v-model:open="open" title="Project details" description="Review the current project.">
  <p>Drawer body content.</p>
  <template #footer>
    <bo-button @click="open = false">Done</bo-button>
  </template>
</bo-drawer>`;
const leftExample = `<bo-button variant="secondary" @click="leftOpen = true">Open left drawer</bo-button>
<bo-drawer v-model:open="leftOpen" side="left" size="sm" title="Navigation">
  <p>Navigation links.</p>
</bo-drawer>`;
const managedExample = `<div class="flex flex-wrap gap-2">
  <bo-button
    @click="
      show({ title: 'Managed drawer', description: 'Opened from the shared composable.' })
    "
  >
    Open managed drawer
  </bo-button>
  <bo-button kind="outline" @click="clear">Clear drawers</bo-button>
</div>
<bo-drawer-viewport />`;
</script>

# Drawer

`bo-drawer` zeigt Details, ein kurzes Formular oder Aktionen in einem Panel an, das von einem Bildschirmrand hereingleitet. Standardmäßig gleitet er von unten herein, zeigt einen Griff an und hat abgerundete obere Ecken. Solange er geöffnet ist, sperrt er das Scrollen der Seite, hält den Tastaturfokus im Panel und schließt sich, wenn Sie die Esc-Taste drücken. Wenn er sich schließt, kehrt der Fokus zu dem Element zurück, das ihn geöffnet hat.

## Verwendung {#usage}

Steuern Sie den Drawer mit `v-model:open`. Die Props `title` und `description` rendern die Kopfzeile, der Standard-Slot ist der Inhaltsbereich, und der Slot `footer` enthält die Aktionen.

<ExampleFrame :code="example">
  <bo-button @click="open = true">Open drawer</bo-button>
  <bo-drawer v-model:open="open" title="Project details" description="Review the current project.">
    <p>Drawer body content.</p>
    <template #footer>
      <bo-button @click="open = false">Done</bo-button>
    </template>
  </bo-drawer>
</ExampleFrame>

## Seite und Größe {#side-and-size}

Setzen Sie `side` auf `top`, `bottom`, `left` oder `right`. Drawer oben und unten erstrecken sich über die Breite des Bildschirms und sind höchstens 80 % seiner Höhe hoch. Drawer links und rechts füllen die Höhe des Bildschirms. `size` legt ab dem Breakpoint `sm` ihre maximale Breite fest: `sm` ist 320 px, `default` ist 384 px, `lg` ist 512 px, und `full` füllt den Bildschirm.

<ExampleFrame :code="leftExample">
  <bo-button variant="secondary" @click="leftOpen = true">Open left drawer</bo-button>
  <bo-drawer v-model:open="leftOpen" side="left" size="sm" title="Navigation">
    <p>Navigation links.</p>
  </bo-drawer>
</ExampleFrame>

## Gemeinsamer Drawer-Zustand {#shared-drawer-state}

Wenn eine Komponente, der das Template des Drawers nicht gehört, ihn öffnen muss, verwenden Sie `useDrawer`. Binden Sie `bo-drawer-viewport` einmal in der Anwendungshülle ein. Die Funktion `show` nimmt die Props des Drawers sowie eine optionale `content`-Komponente entgegen und gibt die ID des neuen Drawers zurück.

<ExampleFrame :code="managedExample">
  <div class="flex flex-wrap gap-2">
    <bo-button @click="show({ title: 'Managed drawer', description: 'Opened from the shared composable.' })">Open managed drawer</bo-button>
    <bo-button kind="outline" @click="clear">Clear drawers</bo-button>
  </div>
  <bo-drawer-viewport />
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das Panel hat `role="dialog"` und `aria-modal="true"`. Wenn Sie `title` oder `description` setzen, verweist das Panel mit `aria-labelledby` und `aria-describedby` darauf.
- Mit der Tabulatortaste und Umschalt+Tabulatortaste wechseln Sie reihum zwischen den fokussierbaren Elementen im Panel.
- Der Griff ist dekorativ und für assistive Technologien ausgeblendet. Der Drawer unterstützt keine Ziehgesten. Behalten Sie daher die Schließen-Schaltfläche oder eine andere Möglichkeit zum Schließen bei.

## API {#api}

### Props {#props}

| Prop              | Typ                                  | Standardwert        | Beschreibung                                                                                   |
| ----------------- | ------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatisch erzeugt | Die ID des Drawer-Panels.                                                                      |
| `dataTestId`      | `string`                             | Automatisch erzeugt | Das `data-testid` des Drawer-Panels.                                                           |
| `open`            | `boolean`                            | `false`             | Bei `true` ist der Drawer geöffnet. Verwenden Sie die Prop mit `v-model:open`.                 |
| `title`           | `string`                             | -                   | Der Titel in der erzeugten Kopfzeile.                                                          |
| `description`     | `string`                             | -                   | Die Beschreibung unter dem Titel.                                                              |
| `side`            | `top \| bottom \| left \| right`     | `bottom`            | Der Bildschirmrand, von dem der Drawer hereingleitet.                                          |
| `size`            | `sm \| default \| lg \| full`        | `default`           | Die maximale Breite eines Drawers links oder rechts. Drawer oben und unten ignorieren sie.     |
| `closeOnBackdrop` | `boolean`                            | `true`              | Bei `true` schließt ein Klick auf den Hintergrund den Drawer.                                  |
| `closeOnEscape`   | `boolean`                            | `true`              | Bei `true` schließt das Drücken der Esc-Taste den Drawer.                                      |
| `showClose`       | `boolean`                            | `true`              | Bei `true` zeigt der Drawer in seiner oberen rechten Ecke eine Schließen-Schaltfläche.         |
| `closeAriaLabel`  | `string`                             | `Close`             | Der zugängliche Name der Schließen-Schaltfläche.                                               |
| `role`            | `HTMLAttributes['role']`             | `dialog`            | Die ARIA-Rolle des Panels.                                                                     |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                   | Der zugängliche Name des Panels, wenn kein sichtbarer Titel es beschriftet.                    |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                   | Die ID des Elements, das das Panel beschriftet. Sie überschreibt die erzeugte Titel-ID.        |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                   | Die ID des Elements, das das Panel beschreibt. Sie überschreibt die erzeugte Beschreibungs-ID. |

### Events {#events}

| Event         | Payload   | Beschreibung                                               |
| ------------- | --------- | ---------------------------------------------------------- |
| `update:open` | `boolean` | Der Drawer löst es aus, wenn er sich öffnet oder schließt. |
| `close`       | -         | Der Drawer löst es aus, wenn er sich schließt.             |

### Slots {#slots}

| Name      | Beschreibung                                                    |
| --------- | --------------------------------------------------------------- |
| `default` | Der Inhaltsbereich des Drawers.                                 |
| `header`  | Der Inhalt, der den erzeugten Titel ersetzt.                    |
| `footer`  | Der Inhalt der Fußzeile, in der Regel die Aktionsschaltflächen. |
