---
title: Navigation Menu
description: Gruppieren Sie Website-Links und zeigen Sie zusammengehörige Links in einem Panel an.
category: navigation
tags:
  - navigation
  - menu
  - links
outline: deep
---

<script setup lang="ts">
import { BoNavigationMenu, BoNavigationMenuItem, BoNavigationMenuTrigger } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-navigation-menu aria-label="Main">
  <bo-navigation-menu-item href="#" label="Home" active />
  <bo-navigation-menu-item href="#" label="Docs" />
  <bo-navigation-menu-item href="#" label="Pricing" />
</bo-navigation-menu>`;

const panelExample = `<bo-navigation-menu aria-label="Products">
  <bo-navigation-menu-item href="#" label="Home" />
  <bo-navigation-menu-trigger label="Products">
    <bo-navigation-menu-item href="#" label="Analytics" />
    <bo-navigation-menu-item href="#" label="Automation" />
  </bo-navigation-menu-trigger>
  <bo-navigation-menu-trigger label="Enterprise" disabled />
</bo-navigation-menu>`;
</script>

# Navigation Menu

Verwenden Sie `bo-navigation-menu` für die Hauptlinks einer Website oder eines Bereichs. Fügen Sie einen Auslöser hinzu, wenn eine Gruppe zusammengehöriger Links ein eigenes Panel benötigt. Für ein Menü mit Aktionen verwenden Sie [Dropdown](./dropdown) oder [Menubar](./menubar).

## Grundlegende Verwendung {#basic-usage}

Geben Sie jedem Menü ein `aria-label` und setzen Sie `active` für den Link zur aktuellen Seite.

<ExampleFrame :code="basicExample">
  <bo-navigation-menu aria-label="Main">
    <bo-navigation-menu-item href="#" label="Home" active />
    <bo-navigation-menu-item href="#" label="Docs" />
    <bo-navigation-menu-item href="#" label="Pricing" />
  </bo-navigation-menu>
</ExampleFrame>

## Panels {#panels}

`bo-navigation-menu-trigger` rendert einen Button und ein Panel für seinen Standard-Slot. Es ist immer nur ein Panel geöffnet. Ein Klick auf den Auslöser öffnet und schließt sein Panel.

<ExampleFrame :code="panelExample" align="start">
  <bo-navigation-menu aria-label="Products">
    <bo-navigation-menu-item href="#" label="Home" />
    <bo-navigation-menu-trigger label="Products">
      <bo-navigation-menu-item href="#" label="Analytics" />
      <bo-navigation-menu-item href="#" label="Automation" />
    </bo-navigation-menu-trigger>
    <bo-navigation-menu-trigger label="Enterprise" disabled />
  </bo-navigation-menu>
</ExampleFrame>

## Tastaturinteraktion {#keyboard-interaction}

| Taste                                         | Aktion                                                                |
| --------------------------------------------- | --------------------------------------------------------------------- |
| <kbd>Enter</kbd>, <kbd>Space</kbd>            | Öffnet oder schließt das Panel des fokussierten Auslösers.            |
| <kbd>Arrow Down</kbd>                         | Öffnet das Panel des fokussierten Auslösers.                          |
| <kbd>Arrow Right</kbd>, <kbd>Arrow Left</kbd> | Setzt den Fokus auf den nächsten oder vorherigen Auslöser.            |
| <kbd>Home</kbd>, <kbd>End</kbd>               | Setzt den Fokus auf den ersten oder letzten Auslöser.                 |
| <kbd>Escape</kbd>                             | Schließt das geöffnete Panel und setzt den Fokus auf seinen Auslöser. |

Innerhalb eines Panels behalten die Pfeiltasten, <kbd>Home</kbd> und <kbd>End</kbd> ihre übliche Funktion.

## Barrierefreiheit {#accessibility}

- Das Menü rendert eine `nav`-Landmark. Verwenden Sie für jedes Menü auf einer Seite ein eindeutiges `aria-label`.
- Ein aktiver Link hat `aria-current="page"`.
- Der Auslöser hat `aria-expanded` und, solange sein Panel geöffnet ist, `aria-controls`. Das Panel hat keine Menürolle, da es Links enthält.
- Ein Klick außerhalb des Menüs oder ein Fokus, der das Menü verlässt, schließt ein geöffnetes Panel.

## API-Referenz {#api-reference}

### Props von BoNavigationMenu {#bonavigationmenu-props}

| Prop         | Typ                            | Standardwert        | Beschreibung                   |
| ------------ | ------------------------------ | ------------------- | ------------------------------ |
| `id`         | `string`                       | Automatisch erzeugt | Element-ID.                    |
| `dataTestId` | `string`                       | Automatisch erzeugt | Test-ID-Attribut.              |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | `Navigation`        | Name der Navigations-Landmark. |

### Props von BoNavigationMenuItem {#bonavigationmenuitem-props}

| Prop         | Typ       | Standardwert        | Beschreibung                                                 |
| ------------ | --------- | ------------------- | ------------------------------------------------------------ |
| `id`         | `string`  | Automatisch erzeugt | Element-ID.                                                  |
| `dataTestId` | `string`  | Automatisch erzeugt | Test-ID-Attribut.                                            |
| `href`       | `string`  | -                   | Linkziel. Ohne Linkziel rendert das Element nur seinen Slot. |
| `label`      | `string`  | -                   | Linktext.                                                    |
| `active`     | `boolean` | `false`             | Markiert die aktuelle Seite.                                 |

### Props von BoNavigationMenuTrigger {#bonavigationmenutrigger-props}

| Prop         | Typ       | Standardwert        | Beschreibung                            |
| ------------ | --------- | ------------------- | --------------------------------------- |
| `id`         | `string`  | Automatisch erzeugt | Button-ID.                              |
| `dataTestId` | `string`  | Automatisch erzeugt | Test-ID-Attribut.                       |
| `label`      | `string`  | -                   | Button-Text.                            |
| `disabled`   | `boolean` | `false`             | Verhindert, dass sich das Panel öffnet. |

### Props von BoNavigationMenuContent {#bonavigationmenucontent-props}

`BoNavigationMenuContent` rendert die Panel-Fläche eigenständig. Innerhalb eines Auslösers benötigen Sie die Komponente nicht, da dieser sein eigenes Panel rendert.

| Prop         | Typ      | Standardwert        | Beschreibung      |
| ------------ | -------- | ------------------- | ----------------- |
| `id`         | `string` | Automatisch erzeugt | Element-ID.       |
| `dataTestId` | `string` | Automatisch erzeugt | Test-ID-Attribut. |

### Slots {#slots}

| Komponente                | Slot      | Beschreibung                                            |
| ------------------------- | --------- | ------------------------------------------------------- |
| `BoNavigationMenu`        | `default` | Elemente und Auslöser.                                  |
| `BoNavigationMenuItem`    | `default` | Inhalt nach der Beschriftung oder anstelle eines Links. |
| `BoNavigationMenuTrigger` | `default` | Panel-Inhalt.                                           |
| `BoNavigationMenuContent` | `default` | Panel-Inhalt.                                           |
