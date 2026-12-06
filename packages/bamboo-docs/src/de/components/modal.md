---
title: Modal
description: Ein neutrales Overlay-Fenster für deine eigenen Inhalte, das du aus einem Template oder aus Code öffnest.
category: overlay
tags:
  - modal
  - overlay
  - a11y
outline: deep
---

<script setup lang="ts">
import { defineComponent, h, ref } from 'vue';
import { BoButton, BoIcon, BoInput, BoModal, BoModalViewport, useModal } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const sizedOpen = ref(false);
const selectedSize = ref<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default');
const headerOpen = ref(false);
const formOpen = ref(false);
const projectName = ref('Bamboo');
const longOpen = ref(false);
const behaviorOpen = ref(false);

const RenameProject = defineComponent({
	props: { name: { type: String, default: '' } },
	emits: ['close'],
	setup(props, { emit }) {
		const value = ref(props.name);
		return () =>
			h('div', { class: 'flex flex-col gap-4' }, [
				h(BoInput, {
					label: 'Project name',
					modelValue: value.value,
					'onUpdate:modelValue': (next: string) => (value.value = next),
				}),
				h('div', { class: 'flex justify-end gap-2' }, [
					h(BoButton, { size: 'sm', kind: 'outline', onClick: () => emit('close') }, () => 'Cancel'),
					h(BoButton, { size: 'sm', onClick: () => emit('close') }, () => 'Save'),
				]),
			]);
	},
});

const { show, clear } = useModal();

function openRename(): void {
	show({ title: 'Rename project', size: 'sm', content: RenameProject, contentProps: { name: 'Bamboo' } });
}

const basicExample = `<bo-button size="sm" @click="open = true">Open modal</bo-button>
<bo-modal v-model:open="open" title="Project settings">
  <p>Update the name and visibility of this project.</p>
</bo-modal>`;

const sizesExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
  <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
  <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
</div>
<bo-modal v-model:open="sizedOpen" :size="selectedSize" title="Modal size">
  <p>The panel width follows the selected button.</p>
</bo-modal>`;

const headerExample = `<bo-button size="sm" kind="outline" @click="headerOpen = true">Show upload result</bo-button>
<bo-modal v-model:open="headerOpen" size="sm" aria-label="Upload complete">
  <template #header>
    <bo-icon icon="check_circle" variant="success" />
    <strong>Upload complete</strong>
  </template>
  <p>Three files were uploaded to the shared folder.</p>
</bo-modal>`;

const formExample = `<bo-button size="sm" @click="formOpen = true">Edit project</bo-button>
<bo-modal v-model:open="formOpen" title="Edit project">
  <bo-input v-model="projectName" label="Project name" />
  <template #footer>
    <bo-button size="sm" kind="outline" @click="formOpen = false">Cancel</bo-button>
    <bo-button size="sm" @click="formOpen = false">Save changes</bo-button>
  </template>
</bo-modal>`;

const longExample = `<bo-button size="sm" kind="outline" @click="longOpen = true">Read the terms</bo-button>
<bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
  <p v-for="section in 20" :key="section">
    Section {{ section }}. Shared content is visible to the members of your organization.
  </p>
  <template #footer>
    <bo-button size="sm" @click="longOpen = false">Accept</bo-button>
  </template>
</bo-modal>`;

const behaviorExample = `<bo-button size="sm" kind="outline" @click="behaviorOpen = true">Start import</bo-button>
<bo-modal
  v-model:open="behaviorOpen"
  title="Import in progress"
  :close-on-backdrop="false"
  :close-on-escape="false"
  :show-close="false"
>
  <p>Keep this window open until the import finishes.</p>
  <template #footer>
    <bo-button size="sm" @click="behaviorOpen = false">Done</bo-button>
  </template>
</bo-modal>`;

const managedExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="openRename">Rename project</bo-button>
  <bo-button size="sm" kind="outline" @click="clear">Close all modals</bo-button>
</div>
<bo-modal-viewport />`;
</script>

# Modal

`bo-modal` ist ein neutrales Fenster über der Seite für Inhalte, die du selbst baust: ein Formular, einen mehrstufigen Ablauf, eine Vorschau oder eine ganze Komponente. Die Komponente teleportiert das Panel nach `body` und dimmt die Seite dahinter ab. Solange das Modal geöffnet ist, sperrt es das Scrollen der Seite, hält den Tastaturfokus im Panel und schließt sich, wenn du die Esc-Taste drückst. Beim Schließen kehrt der Fokus zu dem Element zurück, das das Modal geöffnet hat.

Du kannst ein Modal aus einem Template mit `v-model:open` öffnen oder aus Code mit [`useModal`](#open-a-modal-from-code). `useModal` rendert eine Komponente, die du übergibst, im Inhaltsbereich des Modals. So kann eine Aktion in einer Tabellenzeile oder eine tief verschachtelte Komponente dasselbe Fenster öffnen, ohne sein Template zu besitzen.

## Modal oder Dialog {#modal-or-dialog}

`bo-modal` und [`bo-dialog`](./dialog) teilen sich das Overlay-Verhalten, lösen aber unterschiedliche Aufgaben:

| Merkmal                  | `bo-modal`                                              | `bo-dialog`                                                     |
| ------------------------ | ------------------------------------------------------- | --------------------------------------------------------------- |
| Zweck                    | Ein Container für deine eigenen Inhalte und Komponenten | Eine Meldung oder eine kurze Aufgabe mit Titel und Beschreibung |
| Header                   | `title` oder beliebiger Inhalt im Slot `header`         | `title`, `description` und ein optionales Symbol                |
| Visuelle Betonung        | Immer neutral                                           | Die Varianten `info`, `warning` und `destructive`               |
| Öffnen aus Code          | `useModal().show()` mit einer Inhaltskomponente         | Nur aus einem Template                                          |
| Zugängliche Beschreibung | Standardmäßig keine. Übergib `ariaDescribedBy`.         | Die Prop `description`                                          |

Verwende [`bo-alert-dialog`](./alert-dialog), wenn der Benutzer eine folgenreiche Aktion bestätigen oder abbrechen muss.

## Grundlegende Verwendung {#basic-usage}

Steuere das Modal mit `v-model:open`. Die Prop `title` rendert den Header und benennt das Panel für Hilfstechnologien. Der Default-Slot ist der Inhaltsbereich. Header, Inhaltsbereich und Footer sind durch einen Abstand von 16 px getrennt.

<ExampleFrame :code="basicExample">
  <bo-button size="sm" @click="open = true">Open modal</bo-button>
  <bo-modal v-model:open="open" title="Project settings">
    <p>Update the name and visibility of this project.</p>
  </bo-modal>
</ExampleFrame>

## Größen {#sizes}

Die Prop `size` legt ab dem Breakpoint `sm` die maximale Breite des Panels fest: `sm` ist 384 px, `default` 512 px, `lg` 672 px und `xl` 896 px breit, und `full` füllt den Bildschirm abzüglich eines Rands von 16 px. Unterhalb des Breakpoints `sm` füllt jede Größe den Bildschirm abzüglich des Rands.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
    <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
    <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
  </div>
  <bo-modal v-model:open="sizedOpen" :size="selectedSize" title="Modal size">
    <p>The panel width follows the selected button.</p>
  </bo-modal>
</ExampleFrame>

## Eigener Header {#custom-header}

Der Slot `header` ersetzt den generierten Titel. Sein Inhalt steht in einer Zeile, sodass ein Symbol und eine Überschrift auf einer Linie liegen. Da der Slot keinen generierten Titel hat, setze `ariaLabel` oder `ariaLabelledBy` mit der ID deiner Überschrift, damit das Modal einen zugänglichen Namen behält.

<ExampleFrame :code="headerExample">
  <bo-button size="sm" kind="outline" @click="headerOpen = true">Show upload result</bo-button>
  <bo-modal v-model:open="headerOpen" size="sm" aria-label="Upload complete">
    <template #header>
      <bo-icon icon="check_circle" variant="success" />
      <strong>Upload complete</strong>
    </template>
    <p>Three files were uploaded to the shared folder.</p>
  </bo-modal>
</ExampleFrame>

## Formulare und Footer-Aktionen {#forms-and-footer-actions}

Platziere die Felder im Inhaltsbereich und die Aktionen im Slot `footer`. Das Modal rendert den Footer nur, wenn du den Slot angibst. Auf schmalen Bildschirmen stapelt der Footer die Schaltflächen, die letzte steht oben. Ab dem Breakpoint `sm` stellt er sie in einer Zeile am Ende des Panels dar.

<ExampleFrame :code="formExample">
  <bo-button size="sm" @click="formOpen = true">Edit project</bo-button>
  <bo-modal v-model:open="formOpen" title="Edit project">
    <bo-input v-model="projectName" label="Project name" />
    <template #footer>
      <bo-button size="sm" kind="outline" @click="formOpen = false">Cancel</bo-button>
      <bo-button size="sm" @click="formOpen = false">Save changes</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Lange Inhalte {#long-content}

Das Panel ist nie höher als der Bildschirm abzüglich eines Rands von 16 px. Bei längeren Inhalten scrollt der Inhaltsbereich, und Header und Footer bleiben sichtbar. Das Scrollen im Inhaltsbereich scrollt nie die Seite dahinter.

<ExampleFrame :code="longExample">
  <bo-button size="sm" kind="outline" @click="longOpen = true">Read the terms</bo-button>
  <bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
    <p v-for="section in 20" :key="section">
      Section {{ section }}. Shared content is visible to the members of your organization.
    </p>
    <template #footer>
      <bo-button size="sm" @click="longOpen = false">Accept</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Schließverhalten {#closing-behavior}

Die Schließen-Schaltfläche, ein Klick auf den Hintergrund und die Esc-Taste schließen das Modal standardmäßig. Jede dieser Aktionen löst `close` aus sowie `update:open` mit `false`. Das Modal ändert `open` nicht selbst, daher entscheidet die übergeordnete Komponente, ob es sich schließt. Damit das Modal geöffnet bleibt, bis ein Ablauf abgeschlossen ist, setze `closeOnBackdrop` und `closeOnEscape` auf `false`. Wenn du zusätzlich `showClose` auf `false` setzt, platziere im Modal eine Schaltfläche, die es schließt.

<ExampleFrame :code="behaviorExample">
  <bo-button size="sm" kind="outline" @click="behaviorOpen = true">Start import</bo-button>
  <bo-modal
    v-model:open="behaviorOpen"
    title="Import in progress"
    :close-on-backdrop="false"
    :close-on-escape="false"
    :show-close="false"
  >
    <p>Keep this window open until the import finishes.</p>
    <template #footer>
      <bo-button size="sm" @click="behaviorOpen = false">Done</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Ein Modal aus Code öffnen {#open-a-modal-from-code}

Verwende `useModal`, wenn der Code, der ein Modal öffnet, dessen Template nicht besitzt. Binde `bo-modal-viewport` einmal in der Anwendungshülle ein. Der Viewport rendert jedes Modal, das `show` öffnet, gestapelt in der Reihenfolge, in der du sie öffnest.

1. Schreibe den Inhalt als Komponente. Sie wird im Inhaltsbereich des Modals gerendert und enthält daher ihre eigenen Aktionen. Wenn sie `close` auslöst, schließt der Viewport das Modal:

   ```vue
   <!-- RenameProject.vue -->
   <template>
   	<div class="flex flex-col gap-4">
   		<bo-input v-model="value" label="Project name" />
   		<div class="flex justify-end gap-2">
   			<bo-button size="sm" kind="outline" @click="emit('close')">Cancel</bo-button>
   			<bo-button size="sm" @click="emit('close')">Save</bo-button>
   		</div>
   	</div>
   </template>

   <script setup lang="ts">
   import { ref } from 'vue';

   const props = defineProps<{ name: string }>();
   const emit = defineEmits<{ close: [] }>();
   const value = ref(props.name);
   </script>
   ```

2. Übergib die Komponente an `show`, zusammen mit den Props des Modals und den Props der Komponente:

   ```ts
   import { useModal } from '@mrksbnc/bamboo-vue';
   import RenameProject from './RenameProject.vue';

   const { show, clear } = useModal();

   function openRename(): void {
   	show({
   		title: 'Rename project',
   		size: 'sm',
   		content: RenameProject,
   		contentProps: { name: 'Bamboo' },
   	});
   }
   ```

<ExampleFrame :code="managedExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="openRename">Rename project</bo-button>
    <bo-button size="sm" kind="outline" @click="clear">Close all modals</bo-button>
  </div>
  <bo-modal-viewport />
</ExampleFrame>

`show` gibt die ID des neuen Modals zurück. Übergib sie an `dismiss`, um dieses Modal aus Code zu schließen, oder rufe `clear` auf, um alle Modals zu schließen. Mit dem Plug-in `BambooVue` hat jede App ihren eigenen Modal-Zustand. Ohne das Plug-in oder außerhalb einer Komponente gibt `useModal` einen gemeinsamen Zustand zurück.

## Barrierefreiheit {#accessibility}

- Das Panel hat `role="dialog"` und `aria-modal="true"`. Wenn du `title` setzt, verweist das Panel mit `aria-labelledby` darauf.
- Das Panel hat standardmäßig kein `aria-describedby`, weil ein Screenreader sonst beim Öffnen den gesamten Inhaltsbereich vorlesen würde, zum Beispiel jedes Feld eines Formulars. Für eine kurze Beschreibung renderst du sie mit einer ID im Inhaltsbereich und übergibst die ID an `ariaDescribedBy`.
- Wenn der Slot `header` den Titel ersetzt, setze `ariaLabel` oder `ariaLabelledBy`, damit das Modal einen zugänglichen Namen behält.
- Wenn sich das Modal öffnet, wechselt der Fokus zum Panel. Die Tabulatortaste und Umschalt+Tabulatortaste durchlaufen die fokussierbaren Elemente im Panel und erreichen nie die Seite dahinter.
- Wenn sich das Modal schließt, kehrt der Fokus zu dem Element zurück, das vor dem Öffnen den Fokus hatte.
- Wenn du ein zweites Modal über dem ersten öffnest, verarbeitet nur das oberste Modal die Esc-Taste und die Tabulatortaste, und die Seite bleibt gesperrt, bis beide geschlossen sind.

## Hinweise zur Verwendung {#usage-guidance}

- Verwende ein Modal, wenn der Benutzer eine Aufgabe abschließen oder abbrechen muss, bevor er zur Seite zurückkehrt, zum Beispiel beim Bearbeiten eines Datensatzes. Für Informationen, die warten können, verwendest du eine Meldung auf der Seite oder einen [Toast](./toast).
- Öffne ein Modal nicht beim Laden der Seite oder ohne Aktion des Benutzers.
- Platziere eine primäre Aktion im Footer, und sorge dafür, dass das Abbrechen leicht zu finden ist.
- Stapele nicht mehr als zwei Modals. Wenn ein Ablauf mehr Schritte braucht, zeige sie in einem Modal.
- Deaktiviere die Schließen-Schaltfläche, den Hintergrund und die Esc-Taste nicht gleichzeitig, es sei denn, der Ablauf muss zuerst abgeschlossen werden.

## API-Referenz {#api-reference}

### Props {#props}

| Prop              | Typ                                  | Standardwert        | Beschreibung                                                                                    |
| ----------------- | ------------------------------------ | ------------------- | ----------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatisch erzeugt | Die ID des Modal-Panels. Die ID des Titels ist die ID des Panels, gefolgt von `-title`.         |
| `dataTestId`      | `string`                             | Automatisch erzeugt | Die `data-testid` des Modal-Panels.                                                             |
| `open`            | `boolean`                            | `false`             | Bei `true` ist das Modal geöffnet. Verwende die Prop mit `v-model:open`.                        |
| `title`           | `string`                             | -                   | Der Titel im generierten Header. Er benennt das Panel.                                          |
| `size`            | `BoModalSize`                        | `default`           | Die maximale Breite des Panels: `sm`, `default`, `lg`, `xl` oder `full`.                        |
| `closeOnBackdrop` | `boolean`                            | `true`              | Bei `true` schließt ein Klick auf den Hintergrund das Modal.                                    |
| `closeOnEscape`   | `boolean`                            | `true`              | Bei `true` schließt die Esc-Taste das Modal.                                                    |
| `showClose`       | `boolean`                            | `true`              | Bei `true` zeigt das Modal oben rechts eine Schließen-Schaltfläche an.                          |
| `closeAriaLabel`  | `string`                             | `Close`             | Der zugängliche Name der Schließen-Schaltfläche.                                                |
| `role`            | `HTMLAttributes['role']`             | `dialog`            | Die ARIA-Rolle des Panels.                                                                      |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                   | Der zugängliche Name des Panels, wenn kein sichtbarer Titel es beschriftet.                     |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                   | Die ID des Elements, das das Panel beschriftet. Sie überschreibt die ID des generierten Titels. |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                   | Die ID des Elements, das das Panel beschreibt. Standardmäßig hat das Panel keine Beschreibung.  |

### Events {#events}

| Event         | Payload   | Beschreibung                                                                             |
| ------------- | --------- | ---------------------------------------------------------------------------------------- |
| `close`       | -         | Die Schließen-Schaltfläche, der Hintergrund oder die Esc-Taste fordert das Schließen an. |
| `update:open` | `boolean` | Das Modal löst es mit `false` gleichzeitig mit `close` aus.                              |

### Slots {#slots}

| Name      | Beschreibung                                                              |
| --------- | ------------------------------------------------------------------------- |
| `default` | Der Inhaltsbereich des Modals. Er scrollt, wenn der Inhalt zu hoch ist.   |
| `header`  | Der Inhalt, der den generierten Titel ersetzt, in einer Zeile angeordnet. |
| `footer`  | Der Inhalt des Footers, meist die Aktionsschaltflächen.                   |

### useModal {#usemodal}

`useModal()` gibt den Modal-Zustand der aktuellen App zurück.

| Member    | Typ                                      | Beschreibung                                                  |
| --------- | ---------------------------------------- | ------------------------------------------------------------- |
| `modals`  | `Readonly<Ref<readonly ModalMessage[]>>` | Die geöffneten Modals, vom untersten bis zum obersten.        |
| `show`    | `(options: ModalOptions) => string`      | Öffnet ein Modal über allen anderen und gibt seine ID zurück. |
| `dismiss` | `(id: string) => void`                   | Schließt das Modal mit der angegebenen ID.                    |
| `clear`   | `() => void`                             | Schließt alle Modals.                                         |

`ModalOptions` nimmt jede Prop von `bo-modal` außer `id`, `dataTestId` und `open` an, dazu zwei weitere Optionen:

| Option         | Typ                       | Beschreibung                                                                                    |
| -------------- | ------------------------- | ----------------------------------------------------------------------------------------------- |
| `content`      | `Component`               | Die Komponente im Inhaltsbereich des Modals. Wenn sie `close` auslöst, schließt sich das Modal. |
| `contentProps` | `Record<string, unknown>` | Die Props von `content`.                                                                        |
