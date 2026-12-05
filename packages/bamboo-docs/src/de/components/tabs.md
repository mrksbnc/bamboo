---
title: Tabs
description: Eine per Tastatur bedienbare Tab-Liste mit zugehörigen Inhaltsbereichen.
category: navigation
tags:
  - tabs
  - navigation
  - keyboard
  - a11y
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTabs, BoTabsContent, BoTabsList, BoTabsTrigger } from '@mrksbnc/bamboo-vue';

const active = ref('overview');
const settingsTab = ref('profile');
const basicExample = `<bo-tabs v-model="active">
  <bo-tabs-list aria-label="Project sections">
    <bo-tabs-trigger value="overview">Overview</bo-tabs-trigger>
    <bo-tabs-trigger value="activity">Activity</bo-tabs-trigger>
  </bo-tabs-list>
  <bo-tabs-content value="overview">Project overview.</bo-tabs-content>
  <bo-tabs-content value="activity">Recent project activity.</bo-tabs-content>
</bo-tabs>`;
const verticalExample = `<bo-tabs v-model="settingsTab" orientation="vertical" activation-mode="manual">
  <bo-tabs-list aria-label="Settings sections">
    <bo-tabs-trigger value="profile">Profile</bo-tabs-trigger>
    <bo-tabs-trigger value="security">Security</bo-tabs-trigger>
  </bo-tabs-list>
  <bo-tabs-content value="profile">Profile settings.</bo-tabs-content>
  <bo-tabs-content value="security">Security settings.</bo-tabs-content>
</bo-tabs>`;
const lineExample = `<bo-tabs v-model="active">
  <bo-tabs-list variant="line" aria-label="Project pages">
    <bo-tabs-trigger value="overview">Overview</bo-tabs-trigger>
    <bo-tabs-trigger value="activity">Activity</bo-tabs-trigger>
  </bo-tabs-list>
  <bo-tabs-content value="overview">Project overview.</bo-tabs-content>
  <bo-tabs-content value="activity">Recent project activity.</bo-tabs-content>
</bo-tabs>`;
</script>

# Tabs

`bo-tabs` koordiniert eine Liste von Auslösern und Inhaltsbereichen. Wenn kein Wert angegeben ist, wird der erste aktivierte Auslöser aktiv, sobald er sich registriert.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-tabs v-model="active"><bo-tabs-list aria-label="Project sections"><bo-tabs-trigger value="overview">Overview</bo-tabs-trigger><bo-tabs-trigger value="activity">Activity</bo-tabs-trigger></bo-tabs-list><bo-tabs-content value="overview">Project overview.</bo-tabs-content><bo-tabs-content value="activity">Recent project activity.</bo-tabs-content></bo-tabs>
</ExampleFrame>

## Variante „line“ {#line-variant}

Setzen Sie `variant="line"` auf `bo-tabs-list`, um den Hintergrund zu entfernen und den aktiven Tab mit einer Linie zu markieren.

<ExampleFrame :code="lineExample">
  <bo-tabs v-model="active"><bo-tabs-list variant="line" aria-label="Project pages"><bo-tabs-trigger value="overview">Overview</bo-tabs-trigger><bo-tabs-trigger value="activity">Activity</bo-tabs-trigger></bo-tabs-list><bo-tabs-content value="overview">Project overview.</bo-tabs-content><bo-tabs-content value="activity">Recent project activity.</bo-tabs-content></bo-tabs>
</ExampleFrame>

## Ausrichtung und Aktivierung {#orientation-and-activation}

`orientation` ändert die Richtung der Tab-Liste und die Navigation mit den Pfeiltasten. `activationMode="automatic"` wählt aus, während sich der Fokus bewegt; `manual` verschiebt den Fokus, ohne auszuwählen, bis die Eingabetaste oder die Leertaste gedrückt wird.

<ExampleFrame :code="verticalExample">
  <bo-tabs v-model="settingsTab" orientation="vertical" activation-mode="manual"><bo-tabs-list aria-label="Settings sections"><bo-tabs-trigger value="profile">Profile</bo-tabs-trigger><bo-tabs-trigger value="security">Security</bo-tabs-trigger></bo-tabs-list><bo-tabs-content value="profile">Profile settings.</bo-tabs-content><bo-tabs-content value="security">Security settings.</bo-tabs-content></bo-tabs>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Geben Sie `bo-tabs-list` ein `aria-label`.
- Nur der aktive Auslöser ist in der Tab-Reihenfolge. Die Pfeiltasten, <kbd>Pos1</kbd> und <kbd>Ende</kbd> wechseln zwischen den Auslösern.
- Jede Tab-Gruppe hat eigene IDs, sodass zwei Gruppen auf einer Seite dieselben Werte verwenden können.

## API-Referenz {#api-reference}

| Komponente / Prop | Typ                          | Standardwert | Beschreibung                                                                      |
| ----------------- | ---------------------------- | ------------ | --------------------------------------------------------------------------------- |
| `BoTabs`          | Komponente                   | -            | Wurzelkontext der Auswahl.                                                        |
| `modelValue`      | `string \| number`           | -            | Aktiver Wert, verwendet von `v-model`.                                            |
| `defaultValue`    | `string \| number`           | -            | Anfänglicher ungesteuerter Wert.                                                  |
| `orientation`     | `'horizontal' \| 'vertical'` | `horizontal` | Layout- und Navigationsachse.                                                     |
| `activationMode`  | `'automatic' \| 'manual'`    | `automatic`  | Aktivierungsverhalten bei Fokus.                                                  |
| `disabled`        | `boolean`                    | `false`      | Deaktiviert die Tab-Gruppe.                                                       |
| `BoTabsList`      | Komponente                   | -            | `tablist`; akzeptiert `ariaLabel` und `variant` (`default` oder `line`).          |
| `BoTabsTrigger`   | Komponente                   | -            | Auslöser mit erforderlichem `value` und optionalem `disabled` und `ariaLabel`.    |
| `BoTabsContent`   | Komponente                   | -            | Bereich mit erforderlichem `value`; `forceMount` hält inaktive Inhalte gemountet. |

Das Wurzelelement löst `update:modelValue` aus. Auslöser unterstützen Eingabetaste/Leertaste, Pos1, Ende und die zur Achse passenden Pfeiltasten.
