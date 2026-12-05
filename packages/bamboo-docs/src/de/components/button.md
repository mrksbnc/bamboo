---
title: Button
description: Lösen Sie Aktionen mit kompakten, gestalteten Bedienelementen aus.
category: form
tags:
  - button
  - action
  - form
  - variants
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton } from '@mrksbnc/bamboo-vue';

const pressed = ref(false);
const buttonVariants = ['primary', 'secondary', 'success', 'warning', 'destructive', 'light', 'dark'] as const;
const buttonKinds = ['default', 'outline', 'ghost', 'link'] as const;

const basicExample = `<bo-button>Save changes</bo-button>`;

const variantsExample = `<div class="flex flex-wrap gap-2">
  <bo-button variant="primary">Primary</bo-button>
  <bo-button variant="secondary">Secondary</bo-button>
  <bo-button variant="success">Success</bo-button>
  <bo-button variant="warning">Warning</bo-button>
  <bo-button variant="destructive">Destructive</bo-button>
  <bo-button variant="light">Light</bo-button>
  <bo-button variant="dark">Dark</bo-button>
</div>`;

const kindsExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="default">Default</bo-button>
  <bo-button kind="outline" variant="secondary">Outline</bo-button>
  <bo-button kind="ghost" variant="secondary">Ghost</bo-button>
  <bo-button kind="link">Link</bo-button>
</div>`;

const outlineExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="outline" variant="secondary">Secondary outline</bo-button>
  <bo-button kind="outline" variant="primary">Primary outline</bo-button>
  <bo-button kind="outline" variant="destructive">Destructive outline</bo-button>
</div>`;

const ghostExample = `<div class="flex flex-wrap gap-2">
  <bo-button kind="ghost" variant="secondary">Secondary ghost</bo-button>
  <bo-button kind="ghost" variant="primary">Primary ghost</bo-button>
  <bo-button kind="ghost" variant="destructive">Destructive ghost</bo-button>
</div>`;

const matrixExample = `<div class="w-full space-y-3">
  <div
    v-for="kind in buttonKinds"
    :key="kind"
    class="grid grid-cols-[5rem_1fr] items-center gap-3"
  >
    <span class="text-sm font-medium">{{ kind }}</span>
    <div class="flex flex-wrap gap-2">
      <bo-button
        v-for="variant in buttonVariants"
        :key="\`\${kind}-\${variant}\`"
        :kind="kind"
        :variant="variant"
      >
        {{ variant }}
      </bo-button>
    </div>
  </div>
</div>`;

const sizesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-button size="xs">Extra small</bo-button>
  <bo-button size="sm">Small</bo-button>
  <bo-button size="default">Default</bo-button>
  <bo-button size="lg">Large</bo-button>
  <bo-button size="xl">Extra large</bo-button>
</div>`;

const shapesExample = `<div class="flex flex-wrap gap-2">
  <bo-button shape="default">Default radius</bo-button>
  <bo-button shape="pill">Pill</bo-button>
  <bo-button shape="flat">Flat</bo-button>
</div>`;

const statesExample = `<div class="flex flex-wrap items-center gap-2">
  <bo-button is-loading>Saving</bo-button>
  <bo-button is-loading loader-type="pulse">Publishing</bo-button>
  <bo-button disabled>Disabled</bo-button>
  <bo-button :aria-disabled="true" title="You need edit access">
    Focusable but unavailable
  </bo-button>
</div>`;

const pressedExample = `<bo-button kind="outline" variant="secondary" :pressed="pressed" @click="pressed = !pressed">
  {{ pressed ? 'Following' : 'Follow' }}
</bo-button>`;

const iconsExample = `<div class="flex flex-wrap gap-2">
  <bo-button prefix-icon="plus">New project</bo-button>
  <bo-button suffix-icon="arrow_right">Continue</bo-button>
  <bo-button kind="outline" variant="secondary" prefix-icon="download" aria-label="Download" />
</div>`;

const layoutExample = `<form class="grid w-full max-w-sm gap-3" @submit.prevent>
  <bo-button full-width>Full width action</bo-button>
  <bo-button type="submit">Submit form</bo-button>
</form>`;

const customColorExample = `<bo-button
  kind="default"
  :custom-color="{ background: '#0f766e', border: '#115e59', text: '#ffffff' }"
>
  Custom color
</bo-button>`;
</script>

# Button

Verwenden Sie `bo-button` für Aktionen, das Absenden von Formularen, Navigationsauslöser und andere ausdrückliche Befehle. Die Prop `variant` legt die Farbe fest, die Prop `kind` die Oberfläche.

## Grundlegende Verwendung {#basic-usage}

Ein Button rendert standardmäßig `type="button"`. Er sendet ein umgebendes Formular daher nur ab, wenn Sie `type="submit"` setzen.

<ExampleFrame :code="basicExample">
  <bo-button>Save changes</bo-button>
</ExampleFrame>

## Outline-Buttons {#outline-buttons}

Verwenden Sie `kind="outline"` für einen Button mit sichtbarem Rahmen auf dem Seitenhintergrund. Wenn Sie `variant="secondary"` setzen, erhalten Sie den neutralen Outline-Button, den die meisten Toolbars und Dialoge verwenden. Andere Varianten färben Rahmen und Text.

<ExampleFrame :code="outlineExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="outline" variant="secondary">Secondary outline</bo-button>
    <bo-button kind="outline" variant="primary">Primary outline</bo-button>
    <bo-button kind="outline" variant="destructive">Destructive outline</bo-button>
  </div>
</ExampleFrame>

## Ghost-Buttons {#ghost-buttons}

Verwenden Sie `kind="ghost"` für Aktionen mit geringer Betonung, die nur beim Darüberfahren einen Hintergrund zeigen. Die Variante `secondary` verwendet die Vordergrundfarbe. Das passt zu Icon-Aktionen in Tabellenzeilen und zu Schließen-Buttons.

<ExampleFrame :code="ghostExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="ghost" variant="secondary">Secondary ghost</bo-button>
    <bo-button kind="ghost" variant="primary">Primary ghost</bo-button>
    <bo-button kind="ghost" variant="destructive">Destructive ghost</bo-button>
  </div>
</ExampleFrame>

## Varianten {#variants}

Varianten drücken die Bedeutung oder die Betonung einer Aktion aus. Die Varianten `light` und `dark` behalten in beiden Themes dieselben Farben.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button variant="primary">Primary</bo-button>
    <bo-button variant="secondary">Secondary</bo-button>
    <bo-button variant="success">Success</bo-button>
    <bo-button variant="warning">Warning</bo-button>
    <bo-button variant="destructive">Destructive</bo-button>
    <bo-button variant="light">Light</bo-button>
    <bo-button variant="dark">Dark</bo-button>
  </div>
</ExampleFrame>

## Arten {#kinds}

Arten ändern die Oberfläche, ohne die Variante zu ändern. Jede Art hat einen 1px breiten Rahmen, der transparent ist, sofern die Art ihn nicht zeichnet. So haben Buttons unterschiedlicher Arten dieselbe Größe.

<ExampleFrame :code="kindsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button kind="default">Default</bo-button>
    <bo-button kind="outline" variant="secondary">Outline</bo-button>
    <bo-button kind="ghost" variant="secondary">Ghost</bo-button>
    <bo-button kind="link">Link</bo-button>
  </div>
</ExampleFrame>

## Matrix aus Varianten und Arten {#variant-and-kind-matrix}

Jede Variante funktioniert mit jeder Art. Vergleichen Sie mit dieser Matrix die Kombinationen im hellen und im dunklen Theme.

<ExampleFrame :code="matrixExample" align="start">
  <div class="w-full space-y-3">
    <div v-for="kind in buttonKinds" :key="kind" class="grid grid-cols-[5rem_1fr] items-center gap-3">
      <span class="text-sm font-medium">{{ kind }}</span>
      <div class="flex flex-wrap gap-2">
        <bo-button v-for="variant in buttonVariants" :key="`${kind}-${variant}`" :kind="kind" :variant="variant">
          {{ variant }}
        </bo-button>
      </div>
    </div>
  </div>
</ExampleFrame>

## Größen {#sizes}

Die Größe `default` ist 36px hoch. Verwenden Sie die kleineren Größen für dichte Toolbars und die größeren Größen für hervorgehobene Aktionen. Ein Button mit Icon verwendet einen kleineren horizontalen Innenabstand.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button size="xs">Extra small</bo-button>
    <bo-button size="sm">Small</bo-button>
    <bo-button size="default">Default</bo-button>
    <bo-button size="lg">Large</bo-button>
    <bo-button size="xl">Extra large</bo-button>
  </div>
</ExampleFrame>

## Formen {#shapes}

Die Prop `shape` legt den Eckenradius fest.

<ExampleFrame :code="shapesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button shape="default">Default radius</bo-button>
    <bo-button shape="pill">Pill</bo-button>
    <bo-button shape="flat">Flat</bo-button>
  </div>
</ExampleFrame>

## Zustände {#states}

Ein Button im Ladezustand zeigt einen Loader, setzt `aria-busy` und ist deaktiviert, bis der Ladevorgang endet. Ein `disabled`-Button kann keinen Fokus erhalten. Wenn Benutzer einen nicht verfügbaren Button erreichen müssen, zum Beispiel um einen Tooltip zu lesen, der erklärt, warum er nicht verfügbar ist, setzen Sie stattdessen `ariaDisabled`: Der Button bleibt fokussierbar, sieht deaktiviert aus und ignoriert Klicks.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-center gap-2">
    <bo-button is-loading>Saving</bo-button>
    <bo-button is-loading loader-type="pulse">Publishing</bo-button>
    <bo-button disabled>Disabled</bo-button>
    <bo-button :aria-disabled="true" title="You need edit access">Focusable but unavailable</bo-button>
  </div>
</ExampleFrame>

## Umschalt-Buttons {#toggle-buttons}

Wenn Sie `pressed` setzen, rendert der Button `aria-pressed` mit diesem Wert, sodass assistive Technologien ihn als Umschalt-Button ankündigen. Wenn Sie es nicht setzen, wird `aria-pressed` nicht gerendert. Solange `pressed` `true` ist, behält der Button seine Größe und zeigt die Hover-Farbe seiner Art. Für eine Toolbar mit Ein-/Aus-Bedienelementen verwenden Sie [Toggle](./toggle) oder [Toggle Group](./toggle-group).

<ExampleFrame :code="pressedExample">
  <bo-button kind="outline" variant="secondary" :pressed="pressed" @click="pressed = !pressed">
    {{ pressed ? 'Following' : 'Follow' }}
  </bo-button>
</ExampleFrame>

## Icons {#icons}

Verwenden Sie `prefixIcon` und `suffixIcon`, um Icons rund um die Beschriftung anzuzeigen. Ein Button ohne Beschriftung wird als quadratischer Icon-Button gerendert. Geben Sie ihm mit `ariaLabel` oder `ariaLabelledBy` einen zugänglichen Namen.

<ExampleFrame :code="iconsExample">
  <div class="flex flex-wrap gap-2">
    <bo-button prefix-icon="plus">New project</bo-button>
    <bo-button suffix-icon="arrow_right">Continue</bo-button>
    <bo-button kind="outline" variant="secondary" prefix-icon="download" aria-label="Download" />
  </div>
</ExampleFrame>

## Layout und eigene Farben {#layout-and-custom-colors}

Verwenden Sie `fullWidth` für Formularaktionen. Verwenden Sie `customColor` nur, wenn keine Variante die benötigte Farbe ausdrückt.

<ExampleFrame :code="layoutExample">
  <form class="grid w-full max-w-sm gap-3" @submit.prevent>
    <bo-button full-width>Full width action</bo-button>
    <bo-button type="submit">Submit form</bo-button>
  </form>
</ExampleFrame>

<ExampleFrame :code="customColorExample">
  <bo-button
    kind="default"
    :custom-color="{ background: '#0f766e', border: '#115e59', text: '#ffffff' }"
  >
    Custom color
  </bo-button>
</ExampleFrame>

## Buttons in einer Gruppe {#buttons-in-a-group}

Innerhalb einer [Button Group](./button-group) verbinden sich Buttons zu einem Bedienelement und verwenden `size` und `variant` der Gruppe, sofern Sie keine eigenen Werte setzen.

## API-Referenz {#api-reference}

### Props {#props}

| Prop                        | Typ                                                       | Standardwert        | Beschreibung                                                                                              |
| --------------------------- | --------------------------------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`         | `string`                                                  | Automatisch erzeugt | Die ID und die Test-ID des Buttons.                                                                       |
| `variant`                   | `BoButtonVariant`                                         | `primary`           | Die Farbe: `primary`, `secondary`, `success`, `warning`, `destructive`, `light` oder `dark`.              |
| `kind`                      | `BoButtonKind`                                            | `default`           | Die Oberfläche: `default`, `outline`, `ghost` oder `link`.                                                |
| `shape`                     | `BoButtonShape`                                           | `default`           | Der Eckenradius: `default`, `pill` oder `flat`.                                                           |
| `size`                      | `BoButtonSize`                                            | `default`           | Die Größe: `xs`, `sm`, `default`, `lg` oder `xl`.                                                         |
| `disabled`                  | `boolean`                                                 | `false`             | Bei `true` kann der Button weder den Fokus erhalten noch aktiviert werden.                                |
| `ariaDisabled`              | `boolean \| 'true' \| 'false'`                            | -                   | Bei `true` sieht der Button deaktiviert aus und ignoriert Klicks, bleibt aber fokussierbar.               |
| `isLoading`                 | `boolean`                                                 | `false`             | Bei `true` zeigt der Button einen Loader, setzt `aria-busy` und ist deaktiviert.                          |
| `loaderType`                | `BoLoaderType`                                            | `spinner`           | Der Loader, der während des Ladens angezeigt wird: `spinner` oder `pulse`.                                |
| `pressed`                   | `boolean`                                                 | -                   | Der gedrückte Zustand eines Umschalt-Buttons. Wenn Sie ihn setzen, rendert der Button `aria-pressed`.     |
| `fullWidth`                 | `boolean`                                                 | `false`             | Bei `true` nimmt der Button die volle Breite seines Containers ein.                                       |
| `type`                      | `'button' \| 'submit' \| 'reset'`                         | `button`            | Der native Button-Typ.                                                                                    |
| `name`                      | `string`                                                  | -                   | Der Name, der mit dem Formular gesendet wird.                                                             |
| `prefixIcon` / `suffixIcon` | `Icon`                                                    | -                   | Die Icons vor und nach der Beschriftung.                                                                  |
| `customColor`               | `{ text?: string; border?: string; background?: string }` | -                   | Die eigenen Farben für Text, Rahmen und Hintergrund.                                                      |
| `linkVariantWithShadow`     | `boolean`                                                 | `false`             | Bei `true` hat ein `link`-Button einen Schatten.                                                          |
| `role`                      | `string`                                                  | -                   | Die ARIA-Rolle. Ein nativer Button benötigt keine.                                                        |
| `ariaLabel`                 | `string`                                                  | -                   | Der zugängliche Name. Setzen Sie ihn bei Buttons, die nur ein Icon zeigen.                                |
| `ariaLabelledBy`            | `string`                                                  | -                   | Die ID des Elements, das den Button beschriftet.                                                          |
| `ariaDescribedBy`           | `string`                                                  | -                   | Die IDs der Elemente, die den Button beschreiben.                                                         |
| `ariaExpanded`              | `boolean \| 'true' \| 'false'`                            | -                   | Der aufgeklappte Zustand des Inhalts, den der Button steuert. Er wird nur gerendert, wenn Sie ihn setzen. |
| `ariaHasPopup`              | `boolean \| string`                                       | -                   | Der Typ des Popups, das der Button öffnet. Er wird nur gerendert, wenn Sie ihn setzen.                    |
| `ariaLive`                  | `'off' \| 'polite' \| 'assertive'`                        | -                   | Wie assistive Technologien Änderungen am Inhalt des Buttons ankündigen.                                   |
| `tabIndex` / `accessKey`    | `number` / `string`                                       | -                   | Die Tab-Reihenfolge und das Tastenkürzel des Buttons.                                                     |

### Slots und Events {#slots-and-events}

| Name          | Beschreibung                                                         |
| ------------- | -------------------------------------------------------------------- |
| `default`     | Die Beschriftung und weiterer Inhalt des Buttons.                    |
| Native Events | `click`, `focus`, `blur`, `keydown` und andere native Button-Events. |
