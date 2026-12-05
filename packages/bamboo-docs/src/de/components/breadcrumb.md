---
title: Breadcrumb
description: Zeigen Sie die aktuelle Position in einer Hierarchie an.
category: navigation
tags:
  - breadcrumb
  - navigation
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoBreadcrumb } from '@mrksbnc/bamboo-vue';

const selected = ref('Bamboo');
const items = [
  { label: 'Home', href: '#home', icon: 'home' },
  { label: 'Projects', href: '#projects', icon: 'folder' },
  { label: 'Bamboo', icon: 'file' },
];

const basicExample = `<bo-breadcrumb :items="items" />`;

const iconsExample = `<bo-breadcrumb
  :items="[
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'Projects', href: '/projects', icon: 'folder' },
    { label: 'Bamboo', icon: 'file' },
  ]"
/>`;

const separatorExample = `<bo-breadcrumb :items="items" separator="/" />`;

const longItems = [
  { label: 'Home', href: '#home' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'Projects', href: '#projects' },
  { label: 'Bamboo', href: '#bamboo' },
  { label: 'Settings' },
];
const collapsedExample = `<bo-breadcrumb :items="items" :max-items="3" />`;

function selectBreadcrumb(event: MouseEvent): void {
  const link = (event.target as HTMLElement).closest('a');
  if (!link) return;
  event.preventDefault();
  selected.value = link.textContent?.trim() || selected.value;
}
</script>

# Breadcrumb

Verwenden Sie `bo-breadcrumb` für einen kurzen Navigationspfad, der die aktuelle Position in einer Hierarchie anzeigt. Elemente vor dem letzten Element werden zu Links, wenn sie ein `href` haben. Das letzte Element wird immer als aktuelle Seite gerendert.

## Grundlegende Verwendung {#basic-usage}

Übergeben Sie ein geordnetes Array `items`. `label` ist für jedes Element erforderlich, `href` ist optional.

<ExampleFrame :code="basicExample">
  <div class="grid gap-3">
    <bo-breadcrumb :items="items" @click="selectBreadcrumb" />
    <span class="text-sm text-bo-muted-foreground">Current page: {{ selected }}</span>
  </div>
</ExampleFrame>

## Icons vor Elementen {#icons-before-items}

Setzen Sie `icon` für ein Element, um vor seiner Beschriftung ein Icon anzuzeigen. Das Icon ist in der Breadcrumb dekorativ, da die Beschriftung der Text des Elements bleibt.

<ExampleFrame :code="iconsExample">
  <bo-breadcrumb :items="items" />
</ExampleFrame>

## Trennzeichen {#separator}

Verwenden Sie `separator`, um das Standard-Chevron zwischen den Elementen durch Ihren eigenen Text zu ersetzen. Das Trennzeichen ist für assistive Technologien ausgeblendet, da es eine visuelle Dekoration ist.

<ExampleFrame :code="separatorExample">
  <bo-breadcrumb :items="items" separator="/" />
</ExampleFrame>

## Eingeklappte Elemente {#collapsed-items}

Setzen Sie `maxItems`, um einen langen Pfad zu verkürzen. Die Breadcrumb behält das erste Element und die letzten Elemente bei, und eine Auslassungsschaltfläche ersetzt die übrigen. Die Schaltfläche zeigt alle Elemente an. Um die ausgeblendeten Elemente auf andere Weise anzuzeigen, zum Beispiel in einem Dropdown, verwenden Sie den Slot `ellipsis`.

<ExampleFrame :code="collapsedExample">
  <bo-breadcrumb :items="longItems" :max-items="3" />
</ExampleFrame>

## Hinweise zur Verwendung {#usage-guidance}

- Halten Sie den Pfad kurz, und verwenden Sie das letzte Element für die aktuelle Seite.
- Geben Sie Links für navigierbare übergeordnete Ebenen an, aber verlassen Sie sich nicht auf ein `href` beim letzten Element, da es als aktuelle Position gerendert wird.
- Verwenden Sie ein aussagekräftiges `aria-label`, wenn eine Seite mehr als eine Navigations-Landmark hat.

## Barrierefreiheit {#accessibility}

- Die Komponente rendert eine `nav`-Landmark mit dem Namen „Breadcrumb“ und einer geordneten Liste.
- Das letzte Element ist Text, kein Link. Verwenden Sie es für die aktuelle Seite.
- Die Auslassung ist eine Schaltfläche. Nachdem sie die ausgeblendeten Elemente angezeigt hat, wird der Fokus auf den ersten Link verschoben, den sie eingeblendet hat. Übersetzen Sie ihren Namen mit `ellipsisAriaLabel`.

## API-Referenz {#api-reference}

### Props {#props}

| Prop                | Typ                            | Standardwert        | Beschreibung                                            |
| ------------------- | ------------------------------ | ------------------- | ------------------------------------------------------- |
| `id`                | `string`                       | Automatisch erzeugt | Die ID der Navigation.                                  |
| `dataTestId`        | `string`                       | Automatisch erzeugt | Das Test-ID-Attribut.                                   |
| `items`             | `BoBreadcrumbItem[]`           | erforderlich        | Geordnete Breadcrumb-Elemente.                          |
| `separator`         | `string`                       | -                   | Text zwischen den Elementen. Ersetzt das Chevron.       |
| `maxItems`          | `number`                       | -                   | Die maximale Anzahl angezeigter Elemente, mindestens 2. |
| `ellipsisAriaLabel` | `string`                       | `Show all items`    | Der zugängliche Name der Auslassungsschaltfläche.       |
| `role`              | `HTMLAttributes['role']`       | -                   | Überschreibt die Rolle der Navigation.                  |
| `ariaLabel`         | `HTMLAttributes['aria-label']` | `Breadcrumb`        | Zugänglicher Name der Navigations-Landmark.             |

### Slots {#slots}

| Name       | Props                                             | Beschreibung                         |
| ---------- | ------------------------------------------------- | ------------------------------------ |
| `ellipsis` | `items: BoBreadcrumbItem[]`, `expand: () => void` | Ersetzt die Auslassungsschaltfläche. |

### `BoBreadcrumbItem` {#bobreadcrumbitem}

| Feld    | Typ      | Standardwert | Beschreibung                                                |
| ------- | -------- | ------------ | ----------------------------------------------------------- |
| `label` | `string` | erforderlich | Für das Element angezeigter Text.                           |
| `href`  | `string` | -            | Linkziel für Elemente, die nicht das letzte sind.           |
| `icon`  | `Icon`   | -            | Icon, das vor der Beschriftung des Elements gerendert wird. |
