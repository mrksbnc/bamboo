---
title: Carousel
description: Ein tastaturfreundliches Karussell zur Darstellung zusammengehöriger Inhalte.
category: display
tags:
  - carousel
  - responsive
  - interaction
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCarousel } from '@mrksbnc/bamboo-vue';

const slide = ref(0);
const compactSlide = ref(0);
const basicExample = `<bo-carousel v-model="slide">
  <template #item-0>First slide</template>
  <template #item-1>Second slide</template>
  <template #item-2>Third slide</template>
</bo-carousel>`;
const loopExample = `<bo-carousel v-model="compactSlide" loop aria-label="Release highlights">
  <template #item-0>Faster builds</template>
  <template #item-1>New integrations</template>
</bo-carousel>`;
</script>

# Carousel

`bo-carousel` zeigt eine Abfolge benannter `item-N`-Slots mit Bedienelementen für vorherige und nächste Folie und einem gesteuerten aktiven Index an. Verwenden Sie die Komponente für zusammengehörige Inhalte, nicht für wichtige Navigation oder Inhalte, die Nutzer gleichzeitig vergleichen müssen.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-2xl">
    <bo-carousel v-model="slide">
      <template #item-0><div class="rounded-xl bg-blue-100 p-12 text-center dark:bg-blue-950">Project overview</div></template>
      <template #item-1><div class="rounded-xl bg-emerald-100 p-12 text-center dark:bg-emerald-950">Team activity</div></template>
      <template #item-2><div class="rounded-xl bg-amber-100 p-12 text-center dark:bg-amber-950">Release notes</div></template>
    </bo-carousel>
    <p class="mt-3 text-center text-sm text-bo-muted-foreground">Slide {{ slide + 1 }} of 3</p>
  </div>
</ExampleFrame>

<ExampleFrame :code="loopExample">
  <div class="w-full max-w-xl">
    <bo-carousel v-model="compactSlide" loop aria-label="Release highlights">
      <template #item-0><div class="rounded-md border border-bo-border p-8 text-center">Faster builds</div></template>
      <template #item-1><div class="rounded-md border border-bo-border p-8 text-center">New integrations</div></template>
    </bo-carousel>
  </div>
</ExampleFrame>

## Umfangreiche Folieninhalte {#rich-slide-content}

Folien können Cards, Bilder und Aktionen enthalten. Geben Sie jeder Folie eine eindeutige Überschrift, und fügen Sie eine sichtbare Beschreibung hinzu. Wenn Sie Bedienelemente über Slots bereitstellen, verwenden Sie echte Schaltflächen mit zugänglichen Namen.

```vue
<bo-carousel v-model="slide" aria-label="Release highlights">
  <template #item-0><article><h3>Faster builds</h3><p>...</p><bo-button>Read more</bo-button></article></template>
  <template #item-1><article><h3>New integrations</h3><p>...</p></article></template>
</bo-carousel>
```

## Zustände und Verhalten {#states-and-behavior}

- `v-model` bestimmt die aktive Folie, nullbasiert gezählt, und kann von externen Bedienelementen aktualisiert werden.
- Deaktivieren oder verbergen Sie die Navigation, wenn es kein vorheriges oder nächstes Element gibt.
- Vermeiden Sie automatische Wiedergabe bei wesentlichen Inhalten. Wenn Sie automatische Wiedergabe hinzufügen, pausieren Sie sie bei Hover und Fokus, und stellen Sie ein Bedienelement zum Pausieren bereit.
- Halten Sie die Folienhöhe stabil, um Layoutverschiebungen zu vermeiden.

## Hinweise zu Barrierefreiheit und responsivem Design {#accessibility-and-responsive-guidance}

Geben Sie `aria-label` an, wenn der Kontext des Karussells nicht offensichtlich ist. Die Pfeiltasten der jeweiligen Ausrichtung wechseln zwischen den Folien, außer in einem Textfeld. Ausgeblendete Folien sind inert. Die automatische Wiedergabe pausiert, solange sich der Zeiger oder der Fokus darin befindet. Verwenden Sie auf schmalen Bildschirmen eine einzelne Folie; lassen Sie den Folieninhalt `w-full` verwenden, und begrenzen Sie den Container, statt eine feste Breite zu erzwingen.

## API-Referenz {#api-reference}

| Prop          | Typ                          | Standardwert        | Beschreibung                              |
| ------------- | ---------------------------- | ------------------- | ----------------------------------------- |
| `modelValue`  | `number`                     | `0`                 | Index der aktiven Folie (`v-model`).      |
| `id`          | `string`                     | Automatisch erzeugt | ID des Wurzelelements.                    |
| `ariaLabel`   | `string`                     | `Carousel`          | Zugänglicher Name.                        |
| `loop`        | `boolean`                    | `false`             | Springt von der letzten Folie zur ersten. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'`      | Navigationsachse.                         |

### Slots und Methoden {#slots-and-methods}

| Slot/API      | Beschreibung                        |
| ------------- | ----------------------------------- |
| `item-N`      | Inhalt für Folie `N`.               |
| `previous()`  | Wechselt zur vorherigen Folie.      |
| `next()`      | Wechselt zur nächsten Folie.        |
| `goTo(index)` | Wechselt zu einer bestimmten Folie. |
