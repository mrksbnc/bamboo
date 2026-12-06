---
title: Separator
description: Eine visuelle oder semantische Trennlinie zwischen Inhaltsgruppen.
category: layout
tags:
  - separator
  - layout
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoSeparator } from '@mrksbnc/bamboo-vue';

const basicExample = `<div class="grid w-full max-w-sm gap-4">
  <div class="grid gap-1">
    <span class="text-sm font-medium">Profile</span>
    <span class="text-sm text-bo-muted-foreground">Your name, photo, and bio.</span>
  </div>
  <bo-separator />
  <div class="grid gap-1">
    <span class="text-sm font-medium">Notifications</span>
    <span class="text-sm text-bo-muted-foreground">Email and push preferences.</span>
  </div>
</div>`;
const verticalExample = `<div class="flex h-5 items-center gap-4 text-sm">
  <span>Blog</span>
  <bo-separator orientation="vertical" />
  <span>Docs</span>
  <bo-separator orientation="vertical" />
  <span>Source</span>
</div>`;
const labeledExample = `<div class="grid w-full max-w-sm gap-6">
  <bo-separator label="or continue with" />
  <div class="flex h-16 items-center justify-center gap-4 text-sm">
    <span>Sign in</span>
    <bo-separator orientation="vertical" label="or" />
    <span>Create an account</span>
  </div>
</div>`;
</script>

# Separator

`bo-separator` markiert eine Grenze zwischen Inhalten. Die Komponente ist standardmäßig dekorativ und daher für assistive Technologien ausgeblendet, sofern du nicht `:decorative="false"` setzt.

## Horizontale Trennlinie {#horizontal-separator}

Standardmäßig ist die Trennlinie eine 1 px starke horizontale Linie, die die Breite ihres Containers ausfüllt. Setze sie zwischen Gruppen zusammengehöriger Inhalte, zum Beispiel zwischen die Abschnitte einer Einstellungsseite.

<ExampleFrame :code="basicExample">
  <div class="grid w-full max-w-sm gap-4">
    <div class="grid gap-1">
      <span class="text-sm font-medium">Profile</span>
      <span class="text-sm text-bo-muted-foreground">Your name, photo, and bio.</span>
    </div>
    <bo-separator />
    <div class="grid gap-1">
      <span class="text-sm font-medium">Notifications</span>
      <span class="text-sm text-bo-muted-foreground">Email and push preferences.</span>
    </div>
  </div>
</ExampleFrame>

## Vertikale Trennlinie {#vertical-separator}

Setze `orientation="vertical"`, um Elemente in einer Zeile zu trennen. Eine vertikale Trennlinie nimmt die volle Höhe ihres Containers ein. Gib der Zeile daher eine Höhe, zum Beispiel `h-5`.

<ExampleFrame :code="verticalExample">
  <div class="flex h-5 items-center gap-4 text-sm">
    <span>Blog</span>
    <bo-separator orientation="vertical" />
    <span>Docs</span>
    <bo-separator orientation="vertical" />
    <span>Source</span>
  </div>
</ExampleFrame>

## Beschriftung {#label}

Ein `label` platziert sichtbaren Text in der Mitte der Trennlinie, mit einer Linie auf jeder Seite. Das funktioniert in beiden Ausrichtungen. Eine vertikale Trennlinie mit Beschriftung braucht einen Container, der hoch genug für den Text und beide Linien ist.

<ExampleFrame :code="labeledExample">
  <div class="grid w-full max-w-sm gap-6">
    <bo-separator label="or continue with" />
    <div class="flex h-16 items-center justify-center gap-4 text-sm">
      <span>Sign in</span>
      <bo-separator orientation="vertical" label="or" />
      <span>Create an account</span>
    </div>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Eine dekorative Trennlinie hat `role="none"`. Setze `:decorative="false"`, wenn die Grenze eine Bedeutung hat. Dadurch werden `role="separator"` und `aria-orientation` gesetzt.
- Das `label` ist auch der zugängliche Name einer nicht dekorativen Trennlinie. Setze `aria-label`, um ihn zu überschreiben.

## API-Referenz {#api-reference}

| Prop          | Typ                          | Standardwert        | Beschreibung                                           |
| ------------- | ---------------------------- | ------------------- | ------------------------------------------------------ |
| `id`          | `string`                     | Automatisch erzeugt | Element-ID.                                            |
| `dataTestId`  | `string`                     | Automatisch erzeugt | Test-ID.                                               |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal`        | Richtung der Trennlinie.                               |
| `decorative`  | `boolean`                    | `true`              | Blendet die Trennlinie für assistive Technologien aus. |
| `label`       | `string`                     | -                   | Sichtbare, zentrierte Beschriftung.                    |
| `role`        | `HTMLAttributes['role']`     | -                   | Optionale ARIA-Rolle.                                  |
| `ariaLabel`   | `string`                     | -                   | Zugängliche Beschriftung.                              |
