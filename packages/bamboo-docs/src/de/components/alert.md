---
title: Alert
description: Kompakte kontextbezogene Feedbackmeldungen mit Varianten für den Schweregrad.
category: feedback
tags:
  - alert
  - feedback
  - notification
  - status
outline: deep
---

<script setup lang="ts">
import { BoAlert, BoAlertContainer, BoButton, useAlert } from '@mrksbnc/bamboo-vue';

const alertPositions = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const;

const basicExample = `<bo-alert title="Heads up" description="Something you should know about." />`;

const variantsExample = `<bo-alert variant="default" title="Default" description="A neutral message." />
<bo-alert variant="primary" title="Primary" description="An informational message." />
<bo-alert variant="warning" title="Warning" description="Proceed with care." />
<bo-alert variant="destructive" title="Destructive" description="Something went wrong." />`;

const slotsExample = `<bo-alert variant="primary" title="Custom content">
  <span class="block">A paragraph with <a class="underline" href="#">a link</a>.</span>
</bo-alert>`;

const customIconExample = `<bo-alert
  variant="primary"
  title="Custom icon"
  description="The default variant icon is replaced."
  icon="fa_solid_circle_check"
/>`;

const dispatchExample = `const { show } = useAlert();

<bo-button kind="outline" @click="show({ position: 'top-left', title: 'Top left', description: 'Your changes were saved.' })">
  Show top-left notification
</bo-button>
<BoAlertContainer position="top-left" />`;

const { show } = useAlert();
</script>

# Alert

Die Komponente `bo-alert` zeigt kontextbezogenes Feedback mit einem kompakten Layout, Varianten für den Schweregrad, optionalen Symbolen und den barrierefreien Rollen `alert` oder `status` an.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-alert title="Heads up" description="Something you should know about." />
</ExampleFrame>

## Varianten {#variants}

Verwenden Sie `variant`, um den Schweregrad der Meldung zu vermitteln:

<ExampleFrame :code="variantsExample">
  <div class="flex w-full flex-col gap-2">
    <bo-alert variant="default" title="Default" description="A neutral message." />
    <bo-alert variant="primary" title="Primary" description="An informational message." />
    <bo-alert variant="warning" title="Warning" description="Proceed with care." />
    <bo-alert variant="destructive" title="Destructive" description="Something went wrong." />
  </div>
</ExampleFrame>

## Symbole und Slots {#icons-and-slots}

Die Symbole der Varianten werden standardmäßig angezeigt, sofern eine Variante eines bereitstellt. Setzen Sie `:show-icon="false"`, um das Symbol auszublenden, oder übergeben Sie `icon`, um es zu überschreiben. Der Default-Slot ersetzt den generierten Titel und die Beschreibung durch eigenes Markup.

<ExampleFrame :code="slotsExample">
  <bo-alert variant="primary">
    <strong class="font-medium">Custom content</strong>
    <span class="block">A paragraph with <a class="underline" href="#">a link</a>.</span>
  </bo-alert>
</ExampleFrame>

<ExampleFrame :code="customIconExample">
  <bo-alert
    variant="primary"
    title="Custom icon"
    description="The default variant icon is replaced."
    icon="fa_solid_circle_check"
  />
</ExampleFrame>

## Benachrichtigungen auslösen {#dispatching-notifications}

Binden Sie für jede Position, die Sie unterstützen möchten, einen `BoAlertContainer` ein, und verwenden Sie `useAlert()` in einer beliebigen Komponente, um eine temporäre Benachrichtigung auszulösen. Jede Benachrichtigung kann `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center` oder `bottom-right` als Ziel haben:

<ExampleFrame :code="dispatchExample">
  <div class="grid w-full gap-2 sm:grid-cols-2">
    <bo-button
      v-for="position in alertPositions"
      :key="position"
      kind="outline"
      @click="show({ position, title: position, description: 'Your changes were saved.', variant: 'primary' })"
    >
      Show {{ position }}
    </bo-button>
  </div>
  <BoAlertContainer v-for="position in alertPositions" :key="position" :position="position" />
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Die Standardrolle ist `alert`. Sie unterbricht assistive Technologien. Setzen Sie `role="status"` für Meldungen, die warten können.
- `BoAlertContainer` ist eine höfliche Live-Region mit dem Namen „Notifications“.
- Das Symbol der Variante ist dekorativ. Nennen Sie den Schweregrad im Titel oder in der Beschreibung, weil Farbe und Symbol allein nicht alle Nutzer erreichen.

## API-Referenz {#api-reference}

### Props {#props}

| Prop          | Typ                      | Standardwert        | Beschreibung                                                                 |
| ------------- | ------------------------ | ------------------- | ---------------------------------------------------------------------------- |
| `id`          | `string`                 | Automatisch erzeugt | Die ID des Elements.                                                         |
| `dataTestId`  | `string`                 | Automatisch erzeugt | Die Test-ID des Elements.                                                    |
| `variant`     | `BoAlertVariant`         | `'default'`         | Die Variante: `default`, `primary`, `success`, `warning` oder `destructive`. |
| `title`       | `string`                 | -                   | Der Titel des Alerts.                                                        |
| `description` | `string`                 | -                   | Der Inhalt der Beschreibung.                                                 |
| `showIcon`    | `boolean`                | `true`              | Ob das Symbol der Variante angezeigt wird.                                   |
| `icon`        | `Icon`                   | -                   | Das anzuzeigende Symbol. Überschreibt das Symbol der Variante.               |
| `role`        | `HTMLAttributes['role']` | `'alert'`           | Die ARIA-Rolle des Elements.                                                 |

### Slots {#slots}

| Name      | Beschreibung                                        |
| --------- | --------------------------------------------------- |
| `default` | Ersetzt den generierten Titel und die Beschreibung. |
