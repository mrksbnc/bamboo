---
title: Navbar
description: Erstellen Sie eine vertikale Navigationshülle mit responsiven Bereichen.
category: navigation
tags: [navbar, navigation, responsive]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoAvatar, BoButton, BoNavbar } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const selectedNav = ref('home');
const example = `<bo-navbar class="h-full shrink-0" v-model:open="open" aria-label="Workspace">
  <template #header><bo-avatar label="BM" size="sm" /></template>
  <template #content>
    <button
      type="button"
      class="bo-navbar__link"
      :class="{ 'bo-navbar__link--active': selectedNav === 'home' }"
      @click="selectedNav = 'home'"
    >
      Home
    </button>
    <button
      type="button"
      class="bo-navbar__link"
      :class="{ 'bo-navbar__link--active': selectedNav === 'projects' }"
      @click="selectedNav = 'projects'"
    >
      Projects
    </button>
  </template>
  <template #footer><bo-button kind="outline" size="sm">Sign in</bo-button></template>
</bo-navbar>`;
const regionsExample = `<bo-navbar class="h-full shrink-0">
  <template #header>Workspace</template>
  <template #top>
    <span class="text-xs text-bo-muted-foreground">Team switcher</span>
  </template>
  <template #content>
    <button type="button" class="bo-navbar__link">Primary links</button>
  </template>
  <template #bottom>
    <span class="px-2 text-xs text-bo-muted-foreground">Version 1.0</span>
  </template>
</bo-navbar>`;
</script>

# Navbar

Verwenden Sie `bo-navbar` als vertikale Hülle für die Produktidentität, Navigationslinks und Kontoaktionen. Der Menüschalter bildet den responsiven Öffnungszustand ab.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="example">
  <div class="flex h-[32rem] w-full max-w-3xl overflow-hidden rounded-lg border border-bo-border bg-bo-background">
    <bo-navbar class="h-full shrink-0" v-model:open="open" aria-label="Workspace">
      <template #header>
        <div class="flex items-center gap-2 px-1">
          <bo-avatar label="BM" size="sm" />
          <span class="font-semibold tracking-tight">Bamboo</span>
        </div>
      </template>
      <template #content>
        <button type="button" class="bo-navbar__link" :class="{ 'bo-navbar__link--active': selectedNav === 'home' }" @click="selectedNav = 'home'">Home</button>
        <button type="button" class="bo-navbar__link" :class="{ 'bo-navbar__link--active': selectedNav === 'projects' }" @click="selectedNav = 'projects'">Projects</button>
      </template>
      <template #footer><bo-button kind="outline" size="sm">Sign in</bo-button></template>
    </bo-navbar>
    <main class="hidden min-w-0 flex-1 p-6 md:block">
      <h3 class="font-medium">Workspace overview</h3>
      <p class="mt-2 text-sm text-bo-muted-foreground">The navbar stays in the side rail while page content occupies the remaining space.</p>
    </main>
  </div>
</ExampleFrame>

## Bereiche {#regions}

Verwenden Sie `top`, `middle` und `bottom` für Inhalte rund um den primären Bereich `content`.

<ExampleFrame :code="regionsExample">
  <div class="flex h-[32rem] w-full max-w-3xl overflow-hidden rounded-lg border border-bo-border bg-bo-background">
    <bo-navbar class="h-full shrink-0">
      <template #header>Workspace</template>
      <template #top><span class="text-xs text-bo-muted-foreground">Team switcher</span></template>
      <template #content><button type="button" class="bo-navbar__link">Primary links</button></template>
      <template #bottom><span class="px-2 text-xs text-bo-muted-foreground">Version 1.0</span></template>
    </bo-navbar>
    <main class="hidden min-w-0 flex-1 p-6 md:block">
      <h3 class="font-medium">Primary content</h3>
      <p class="mt-2 text-sm text-bo-muted-foreground">Use the named regions to keep the side navigation structured.</p>
    </main>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Die Komponente rendert eine `nav`-Landmark. Setzen Sie für jede Landmark auf einer Seite ein eindeutiges `aria-label`.
- Die Menüschaltfläche hat `aria-expanded` und `aria-controls`. Die <kbd>Escape</kbd>-Taste schließt das geöffnete Menü.

## API-Referenz {#api-reference}

| Prop / Event / Slot         | Typ       | Standardwert        | Beschreibung                                                 |
| --------------------------- | --------- | ------------------- | ------------------------------------------------------------ |
| `id` / `dataTestId`         | `string`  | Automatisch erzeugt | Attribute der Navigation.                                    |
| `open`                      | `boolean` | `false`             | Responsiver Menüzustand für `v-model:open`.                  |
| `update:open`               | Event     | -                   | Wird ausgelöst, wenn der Menüschalter seinen Zustand ändert. |
| `ariaLabel`                 | `string`  | `Main navigation`   | Beschriftung der Navigations-Landmark.                       |
| `header` / `brand`          | Slot      | -                   | Produktname oder Logo.                                       |
| `content` / `links`         | Slot      | -                   | Primäre Links.                                               |
| `top` / `middle` / `bottom` | Slot      | -                   | Inhalt rund um den primären Linkbereich.                     |
| `footer` / `actions`        | Slot      | -                   | Konto- oder sekundäre Aktionen.                              |
