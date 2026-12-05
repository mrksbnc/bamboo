---
title: Navbar
description: Függőleges navigációs keret készítése reszponzív területekkel.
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

A `bo-navbar` komponenst függőleges keretként használja a termék arculati elemeihez, a navigációs hivatkozásokhoz és a fiókműveletekhez. A menükapcsolója a reszponzív nyitott állapotot kezeli.

## Alapvető használat {#basic-usage}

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

## Területek {#regions}

Az elsődleges `content` terület körüli tartalomhoz használja a `top`, a `middle` és a `bottom` slotot.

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

## Akadálymentesség {#accessibility}

- A komponens egy `nav` tájékozódási pontot (landmark) renderel. Egy oldalon mindegyikhez állítson be egyedi `aria-label` értéket.
- A menügomb `aria-expanded` és `aria-controls` attribútummal rendelkezik. Az <kbd>Esc</kbd> billentyű bezárja a nyitott menüt.

## API-referencia {#api-reference}

| Prop / esemény / slot       | Típus     | Alapértelmezett        | Leírás                                                                     |
| --------------------------- | --------- | ---------------------- | -------------------------------------------------------------------------- |
| `id` / `dataTestId`         | `string`  | Automatikusan generált | A navigáció attribútumai.                                                  |
| `open`                      | `boolean` | `false`                | A `v-model:open` által használt reszponzív menüállapot.                    |
| `update:open`               | esemény   | -                      | A komponens akkor bocsátja ki, amikor a menükapcsoló állapota megváltozik. |
| `ariaLabel`                 | `string`  | `Main navigation`      | A navigációs tájékozódási pont címkéje.                                    |
| `header` / `brand`          | slot      | -                      | A termék neve vagy logója.                                                 |
| `content` / `links`         | slot      | -                      | Az elsődleges hivatkozások.                                                |
| `top` / `middle` / `bottom` | slot      | -                      | Az elsődleges hivatkozásterület körüli tartalom.                           |
| `footer` / `actions`        | slot      | -                      | Fiók- vagy másodlagos műveletek.                                           |
