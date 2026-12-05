---
title: Marker
description: Ein kleiner Punkt, der neben einer Beschriftung einen Status anzeigt.
category: feedback
tags:
  - marker
  - status
  - indicator
outline: deep
---

<script setup lang="ts">
import { BoMarker } from '@mrksbnc/bamboo-vue';

const variants = ['default', 'primary', 'secondary', 'success', 'warning', 'destructive'] as const;

const basicExample = `<span class="flex items-center gap-2 text-sm">
  <bo-marker variant="success" />
  All systems operational
</span>`;

const variantsExample = `<span v-for="variant in variants" :key="variant" class="flex items-center gap-2 text-sm">
  <bo-marker :variant="variant" />
  {{ variant }}
</span>`;

const labelExample = `<span class="flex items-center gap-2 text-sm">
  <bo-marker variant="destructive" role="img" aria-label="Offline" />
  mail.example.com
</span>`;
</script>

# Marker

Verwende `bo-marker`, um einer Beschriftung, einer Listenzeile oder einem Button einen Statuspunkt hinzuzufügen. Der Marker hat keinen eigenen Text. Verwende ihn daher neben Text, der dasselbe aussagt.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <span class="flex items-center gap-2 text-sm">
    <bo-marker variant="success" />
    All systems operational
  </span>
</ExampleFrame>

## Varianten {#variants}

Setze `variant` auf die Bedeutung des Status, nicht auf eine gewünschte Farbe.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-6">
    <span v-for="variant in variants" :key="variant" class="flex items-center gap-2 text-sm">
      <bo-marker :variant="variant" />
      {{ variant }}
    </span>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

Farbe allein vermittelt nicht jedem, was der Status ist. Wenn der Text neben dem Marker den Status nicht nennt, setze `role="img"` und `aria-label`:

<ExampleFrame :code="labelExample">
  <span class="flex items-center gap-2 text-sm">
    <bo-marker variant="destructive" role="img" aria-label="Offline" />
    mail.example.com
  </span>
</ExampleFrame>

Ohne `role` ignorieren assistive Technologien den Marker.

## API-Referenz {#api-reference}

### Props {#props}

| Prop         | Typ                            | Standardwert        | Beschreibung                                                                 |
| ------------ | ------------------------------ | ------------------- | ---------------------------------------------------------------------------- |
| `id`         | `string`                       | Automatisch erzeugt | Element-ID.                                                                  |
| `dataTestId` | `string`                       | Automatisch erzeugt | Test-ID-Attribut.                                                            |
| `variant`    | `BoMarkerVariant`              | `default`           | `default`, `primary`, `secondary`, `success`, `warning` oder `destructive`.  |
| `role`       | `HTMLAttributes['role']`       | -                   | Rolle des Punkts. Setze `img`, wenn er für sich allein eine Bedeutung trägt. |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                   | Zugänglicher Name. Verwende ihn zusammen mit `role`.                         |

Der Marker hat keine Slots und löst keine Events aus.
