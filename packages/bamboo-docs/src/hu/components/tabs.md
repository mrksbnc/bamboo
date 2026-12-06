---
title: Tabs
description: Billentyűzettel elérhető füllista és a hozzá tartozó tartalompanelek.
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

A `bo-tabs` kiváltó elemek listáját és tartalompaneleket hangol össze. Ha nincs megadva érték, az első engedélyezett kiváltó elem válik aktívvá, amikor regisztrálódik.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-tabs v-model="active"><bo-tabs-list aria-label="Project sections"><bo-tabs-trigger value="overview">Overview</bo-tabs-trigger><bo-tabs-trigger value="activity">Activity</bo-tabs-trigger></bo-tabs-list><bo-tabs-content value="overview">Project overview.</bo-tabs-content><bo-tabs-content value="activity">Recent project activity.</bo-tabs-content></bo-tabs>
</ExampleFrame>

## Vonalas változat {#line-variant}

Ha el szeretnéd távolítani a hátteret, és az aktív fület egy vonallal szeretnéd jelölni, állítsd be a `variant="line"` attribútumot a `bo-tabs-list` elemen.

<ExampleFrame :code="lineExample">
  <bo-tabs v-model="active"><bo-tabs-list variant="line" aria-label="Project pages"><bo-tabs-trigger value="overview">Overview</bo-tabs-trigger><bo-tabs-trigger value="activity">Activity</bo-tabs-trigger></bo-tabs-list><bo-tabs-content value="overview">Project overview.</bo-tabs-content><bo-tabs-content value="activity">Recent project activity.</bo-tabs-content></bo-tabs>
</ExampleFrame>

## Tájolás és aktiválás {#orientation-and-activation}

Az `orientation` módosítja a füllista irányát és a nyílbillentyűs navigációt. Az `activationMode="automatic"` a fókusz mozgatásakor kijelöl; a `manual` mód kijelölés nélkül mozgatja a fókuszt, amíg meg nem nyomják az Enter vagy a Szóköz billentyűt.

<ExampleFrame :code="verticalExample">
  <bo-tabs v-model="settingsTab" orientation="vertical" activation-mode="manual"><bo-tabs-list aria-label="Settings sections"><bo-tabs-trigger value="profile">Profile</bo-tabs-trigger><bo-tabs-trigger value="security">Security</bo-tabs-trigger></bo-tabs-list><bo-tabs-content value="profile">Profile settings.</bo-tabs-content><bo-tabs-content value="security">Security settings.</bo-tabs-content></bo-tabs>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Adj a `bo-tabs-list` elemnek `aria-label` attribútumot.
- A Tab-sorrendben csak az aktív kiváltó elem szerepel. A nyílbillentyűk, a <kbd>Home</kbd> és az <kbd>End</kbd> a kiváltó elemek között mozgatja a fókuszt.
- Minden fülkészletnek saját azonosítói vannak, így egy oldalon két készlet is használhatja ugyanazokat az értékeket.

## API-referencia {#api-reference}

| Komponens / prop | Típus                        | Alapértelmezett | Leírás                                                                                |
| ---------------- | ---------------------------- | --------------- | ------------------------------------------------------------------------------------- |
| `BoTabs`         | komponens                    | -               | A gyökérszintű kijelölési kontextus.                                                  |
| `modelValue`     | `string \| number`           | -               | Az aktív érték, a `v-model` használja.                                                |
| `defaultValue`   | `string \| number`           | -               | A kezdeti, nem vezérelt érték.                                                        |
| `orientation`    | `'horizontal' \| 'vertical'` | `horizontal`    | Az elrendezés és a navigáció tengelye.                                                |
| `activationMode` | `'automatic' \| 'manual'`    | `automatic`     | A fókuszra történő aktiválás viselkedése.                                             |
| `disabled`       | `boolean`                    | `false`         | Letiltja a fülkészletet.                                                              |
| `BoTabsList`     | komponens                    | -               | `tablist`; elfogadja az `ariaLabel` és a `variant` (`default` vagy `line`) propot.    |
| `BoTabsTrigger`  | komponens                    | -               | Kiváltó elem kötelező `value` és opcionális `disabled`, `ariaLabel` proppal.          |
| `BoTabsContent`  | komponens                    | -               | Panel kötelező `value` értékkel; a `forceMount` csatolva tartja az inaktív tartalmat. |

A gyökérelem kibocsátja az `update:modelValue` eseményt. A kiváltó elemek támogatják az Enter, a Szóköz, a Home és az End billentyűt, valamint a tengelynek megfelelő nyílbillentyűket.
