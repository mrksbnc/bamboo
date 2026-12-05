---
title: Toast
description: Zeige nach einer Aktion eine kurze Rückmeldung an.
category: feedback
tags:
  - toast
  - notification
  - feedback
  - viewport
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoToast, BoToastViewport, useToast } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const defaultToastOpen = ref(true);
const primaryToastOpen = ref(true);
const successToastOpen = ref(true);
const warningToastOpen = ref(true);
const destructiveToastOpen = ref(true);
const closeMessage = ref('The toast is closed.');
const lastToastId = ref('');

const { show, dismiss, clear } = useToast();

function openDismissibleToast(): void {
  open.value = true;
  closeMessage.value = 'The toast is open.';
}

function showBasicToast(): void {
  show({
    title: 'Saved',
    description: 'Your changes were saved.',
    duration: 0,
  });
}

function showAt(position: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'): void {
  show({
    title: 'Positioned toast',
    description: `This toast is shown at ${position}.`,
    position,
    duration: 1800,
  });
}

function addManagedToast(): void {
  lastToastId.value = show({
    title: 'Queued notification',
    description: 'This id can be dismissed from the caller.',
    duration: 0,
  });
}

function dismissManagedToast(): void {
  if (lastToastId.value) dismiss(lastToastId.value);
}

const basicExample = `<bo-button @click="showBasicToast">Show toast</bo-button>
<bo-toast-viewport position="top-right" />`;

const variantsExample = `<bo-toast v-model:open="defaultToastOpen" title="Default" :duration="0" />
<bo-toast v-model:open="primaryToastOpen" variant="primary" title="Primary" :duration="0" />
<bo-toast v-model:open="successToastOpen" variant="success" title="Success" :duration="0" />
<bo-toast v-model:open="warningToastOpen" variant="warning" title="Warning" :duration="0" />
<bo-toast
  v-model:open="destructiveToastOpen"
  variant="destructive"
  title="Destructive"
  :duration="0"
/>`;

const positionsExample = `<bo-button @click="showAt('top-left')">Top left</bo-button>
<bo-button @click="showAt('top-center')">Top center</bo-button>
<bo-button @click="showAt('top-right')">Top right</bo-button>
<bo-button @click="showAt('bottom-left')">Bottom left</bo-button>
<bo-button @click="showAt('bottom-center')">Bottom center</bo-button>
<bo-button @click="showAt('bottom-right')">Bottom right</bo-button>

<bo-toast-viewport position="top-left" />
<!-- Mount one viewport for each position your app uses. -->`;

const closeExample = `<bo-toast
  v-model:open="open"
  title="Dismissible toast"
  description="Close it with the button or programmatically."
  :duration="0"
  @close="closeMessage = 'The toast is closed.'"
/>`;

const stackingExample = `<bo-button @click="addManagedToast">Add queued toast</bo-button>
<bo-button kind="outline" @click="dismissManagedToast">Dismiss last</bo-button>
<bo-button kind="outline" @click="clear">Clear all</bo-button>
   <bo-toast-viewport position="top-right" />`;
</script>

# Toast

Verwende `bo-toast` für kurze Rückmeldungen, die die aktuelle Aufgabe nicht unterbrechen. Verwende `useToast` mit einer oder mehreren `bo-toast-viewport`-Komponenten, wenn Benachrichtigungen aus verschiedenen Teilen der Anwendung stammen oder eine gemeinsame Warteschlange benötigen.

## Grundlegende Verwendung {#basic-usage}

`bo-toast` ist eine einzelne Benachrichtigung. Verwende `v-model:open`, wenn du die Komponente direkt renderst. Verwende für Anwendungsbenachrichtigungen `useToast` mit einem Viewport. Die Standarddauer beträgt zehn Sekunden. Mit `duration="0"` bleibt ein Demo-Toast geöffnet, bis er geschlossen wird.

<ExampleFrame :code="basicExample">
  <div class="flex w-full justify-start">
    <bo-button @click="showBasicToast">Show toast</bo-button>
  </div>
  <bo-toast-viewport position="top-right" />
</ExampleFrame>

## Titel und Beschreibung {#title-and-description}

Verwende `title` für das kurze Ergebnis und `description` für optionale ergänzende Details. Wenn du den Standard-Slot angibst, ersetzt er beide erzeugten Textblöcke.

## Varianten {#variants}

Die unterstützten Varianten sind `default`, `primary`, `success`, `warning` und `destructive`. Jede semantische Variante fügt ein Status-Icon hinzu. Die Varianten `primary`, `success` und `warning` färben den Rahmen ein, und `destructive` färbt den Text ein, wie es auch [Alert](./alert) tut.

<ExampleFrame :code="variantsExample">
  <div class="grid max-w-xl gap-2">
    <bo-toast v-model:open="defaultToastOpen" title="Default" :duration="0" />
    <bo-toast v-model:open="primaryToastOpen" variant="primary" title="Primary" :duration="0" />
    <bo-toast v-model:open="successToastOpen" variant="success" title="Success" :duration="0" />
    <bo-toast v-model:open="warningToastOpen" variant="warning" title="Warning" :duration="0" />
    <bo-toast v-model:open="destructiveToastOpen" variant="destructive" title="Destructive" :duration="0" />
  </div>
</ExampleFrame>

## Toast-Container und Positionen {#toast-container-and-positions}

`bo-toast-viewport` ist der Container für Benachrichtigungen in der Warteschlange. Er teleportiert einen fixierten Bereich, der auf Zeigerinteraktionen reagiert, in `body`, kündigt ihn als höfliche Live-Region an und filtert die Toasts in der Warteschlange nach `position`. Die Standardposition ist `top-right`. Unterstützte Positionen sind `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center` und `bottom-right`.

Binde für jede Position, die die Anwendung verwendet, einen Viewport ein. Einen Toast, den du mit `useToast` anzeigst, rendert nur der Viewport mit der passenden Position.

<ExampleFrame :code="positionsExample">
  <div class="flex max-w-xl flex-wrap gap-2">
    <bo-button size="sm" @click="showAt('top-left')">Top left</bo-button>
    <bo-button size="sm" @click="showAt('top-center')">Top center</bo-button>
    <bo-button size="sm" @click="showAt('top-right')">Top right</bo-button>
    <bo-button size="sm" @click="showAt('bottom-left')">Bottom left</bo-button>
    <bo-button size="sm" @click="showAt('bottom-center')">Bottom center</bo-button>
    <bo-button size="sm" @click="showAt('bottom-right')">Bottom right</bo-button>
  </div>
  <bo-toast-viewport position="top-left" />
  <bo-toast-viewport position="top-center" />
  <bo-toast-viewport position="bottom-left" />
  <bo-toast-viewport position="bottom-center" />
</ExampleFrame>

## Schließen und Verwerfen {#close-and-dismiss}

Toasts lassen sich standardmäßig schließen. Die Schließen-Schaltfläche setzt `open` auf `false` und löst `close` aus. Setze `closable` auf `false`, wenn ein Toast nur durch eine automatische Dauer oder programmatisch geschlossen werden soll. `useToast().dismiss(id)` entfernt einen Toast aus der Warteschlange, `clear()` entfernt alle Toasts aus der Warteschlange.

<ExampleFrame align="start" :code="closeExample">
  <div class="grid w-full max-w-sm justify-items-start gap-2">
    <bo-button @click="openDismissibleToast">Open dismissible toast</bo-button>
    <bo-toast
      v-model:open="open"
      title="Dismissible toast"
      description="Close it with the button or programmatically."
      :duration="0"
      @close="closeMessage = 'The toast is closed.'"
    />
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ closeMessage }}</span>
  </div>
</ExampleFrame>

## Stapeln und die `useToast`-API {#stacking-and-the-usetoast-api}

Jeder Aufruf von `show` hängt einen Toast an die gemeinsame Warteschlange an und gibt dessen ID zurück. Viewports stapeln ihre passenden Toasts mit einer kleinen Überlappung. Bewege den Zeiger über den Stapel oder fokussiere ihn, um ihn aufzufächern. Die einzelnen Schließen-Schaltflächen bleiben in beiden Zuständen verfügbar. Die Timer pausieren, solange sich der Zeiger über dem Stapel befindet, und laufen weiter, wenn er ihn verlässt. Ein Toast schließt sich also weiterhin automatisch, wenn seine verbleibende Dauer abgelaufen ist.

<ExampleFrame :code="stackingExample">
  <div class="flex flex-wrap gap-2">
    <bo-button @click="addManagedToast">Add queued toast</bo-button>
    <bo-button kind="outline" @click="dismissManagedToast">Dismiss last</bo-button>
    <bo-button kind="outline" @click="clear">Clear all</bo-button>
  </div>
  <bo-toast-viewport position="bottom-right" />
</ExampleFrame>

`useToast` ist ein gemeinsam genutztes Composable. Rufe es in einer beliebigen Komponente auf, und binde den zugehörigen Viewport einmal in der Anwendungshülle ein.

## Hinweise zur Verwendung {#usage-guidance}

- Halte einen Toast kurz und nützlich. Platziere keine erforderlichen Entscheidungen darin.
- Verwende `success` für abgeschlossene Vorgänge, `warning` für Hinweise, die Aufmerksamkeit erfordern, und `destructive` für fehlgeschlagene oder gefährliche Ergebnisse.
- Verwende pro Anwendungsbereich eine feste Position, und binde für dieselbe Position keine doppelten Viewports ein.
- Gib langlebigen oder dauerhaften Benachrichtigungen eine ausdrückliche Möglichkeit zum Schließen.

## Barrierefreiheit {#accessibility}

- Ein Toast hat `role="status"`. Der Viewport ist eine höfliche Live-Region.
- Platziere nicht die einzige Möglichkeit für eine Aktion in einem Toast, denn er verschwindet wieder.
- Setze `closeAriaLabel`, wenn die Seite nicht auf Englisch ist.

## API-Referenz {#api-reference}

### Props von `BoToast` {#botoast-props}

| Prop             | Typ                      | Standardwert         | Beschreibung                                                                       |
| ---------------- | ------------------------ | -------------------- | ---------------------------------------------------------------------------------- |
| `id`             | `string`                 | Automatisch erzeugt  | Toast-ID.                                                                          |
| `dataTestId`     | `string`                 | Automatisch erzeugt  | Das Test-ID-Attribut.                                                              |
| `open`           | `boolean`                | `true`               | Sichtbarkeitszustand für `v-model:open`.                                           |
| `title`          | `string`                 | -                    | Kurzer Titel der Benachrichtigung.                                                 |
| `description`    | `string`                 | -                    | Ergänzender Text der Benachrichtigung.                                             |
| `variant`        | `BoToastVariant`         | `default`            | `default`, `primary`, `success`, `warning` oder `destructive`.                     |
| `duration`       | `number`                 | `10000`              | Verzögerung bis zum automatischen Schließen in Millisekunden. `0` deaktiviert sie. |
| `closable`       | `boolean`                | `true`               | Ob eine Schließen-Schaltfläche gerendert wird.                                     |
| `closeAriaLabel` | `string`                 | `Close notification` | Zugänglicher Name der Schließen-Schaltfläche.                                      |
| `role`           | `HTMLAttributes['role']` | `status`             | Barrierefreiheitsrolle der Benachrichtigung.                                       |

### Events und Slots von `BoToast` {#botoast-events-and-slots}

| Name          | Typ       | Beschreibung                                                    |
| ------------- | --------- | --------------------------------------------------------------- |
| `update:open` | `boolean` | Wird ausgelöst, wenn sich die Sichtbarkeit ändert.              |
| `close`       | -         | Wird nach dem automatischen oder manuellen Schließen ausgelöst. |
| `default`     | Slot      | Ersetzt den erzeugten Titel und die Beschreibung.               |

### Props und Slots von `BoToastViewport` {#botoastviewport-props-and-slots}

| Prop       | Typ               | Standardwert    | Beschreibung                                             |
| ---------- | ----------------- | --------------- | -------------------------------------------------------- |
| `position` | `BoToastPosition` | `top-right`     | Position der Warteschlange, die dieser Viewport rendert. |
| `label`    | `string`          | `Notifications` | Zugänglicher Name der Live-Region.                       |
| `default`  | Slot              | -               | Zusätzlicher Inhalt im Viewport.                         |

### `ToastOptions` {#toastoptions}

`useToast().show` akzeptiert alle Optionen von `BoToast` außer `id`, `dataTestId` und `open` sowie zusätzlich `position`.

| Feld             | Typ                      | Standardwert         | Beschreibung                                                  |
| ---------------- | ------------------------ | -------------------- | ------------------------------------------------------------- |
| `title`          | `string`                 | -                    | Kurzer Titel der Benachrichtigung.                            |
| `description`    | `string`                 | -                    | Ergänzender Text der Benachrichtigung.                        |
| `variant`        | `BoToastVariant`         | `default`            | Stil der Benachrichtigung.                                    |
| `duration`       | `number`                 | `10000`              | Verzögerung bis zum automatischen Verwerfen in Millisekunden. |
| `closable`       | `boolean`                | `true`               | Ob der gerenderte Toast eine Schließen-Schaltfläche hat.      |
| `closeAriaLabel` | `string`                 | `Close notification` | Zugänglicher Name der Schließen-Schaltfläche.                 |
| `role`           | `HTMLAttributes['role']` | `status`             | Rolle der Benachrichtigung.                                   |
| `position`       | `BoToastPosition`        | `top-right`          | Viewport, der den Toast rendert.                              |

### `useToast()` {#usetoast}

| Methode / Wert | Typ                                      | Beschreibung                                                 |
| -------------- | ---------------------------------------- | ------------------------------------------------------------ |
| `toasts`       | `Readonly<Ref<readonly ToastMessage[]>>` | Schreibgeschützte gemeinsame Warteschlange.                  |
| `show`         | `(options: ToastOptions) => string`      | Fügt einen Toast hinzu und gibt dessen erzeugte ID zurück.   |
| `dismiss`      | `(id: string) => void`                   | Entfernt einen Toast anhand seiner ID aus der Warteschlange. |
| `clear`        | `() => void`                             | Entfernt alle Toasts aus der Warteschlange.                  |

### `ToastMessage` {#toastmessage}

| Feld           | Typ            | Beschreibung                               |
| -------------- | -------------- | ------------------------------------------ |
| `id`           | `string`       | Erzeugte ID, die `show` zurückgibt.        |
| Toast-Optionen | `ToastOptions` | Optionen zum Rendern der Benachrichtigung. |
