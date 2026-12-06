---
title: Farben und Theming
description: Verwende semantische Farb-Token, den dunklen Modus und überschriebene Token, um Bamboo-Komponenten anzupassen.
order: 3
---

# Farben und Theming

Bamboo-Komponenten verwenden keine rohen Palettenfarben. Sie lesen eine kleine Gruppe semantischer Design-Token. Das sind CSS-Variablen, die `lib.css` für den hellen und den dunklen Modus definiert. Um das Aussehen aller Komponenten zu ändern, überschreibe diese Variablen. Du musst keine Komponentenstile ändern.

## So funktionieren Token {#how-tokens-work}

Jedes Token beschreibt eine Rolle, keine Farbe. Zum Beispiel ist `--bo-primary` die Farbe der Hauptaktion und `--bo-muted-foreground` die Farbe von sekundärem Text. Token, die als Fläche dienen, haben ein passendes `-foreground`-Token für den Text auf dieser Fläche.

Wenn deine App Tailwind CSS v4 verwendet, importiere `theme.css` nach Tailwind. Die Datei ordnet jedes Token einer Tailwind-Theme-Farbe oder einem Tailwind-Radius mit dem Präfix `bo-` zu, sodass du dieselben Token in deinem eigenen Markup verwenden kannst:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

```html
<div class="rounded-bo-lg border border-bo-border bg-bo-card p-6 text-bo-card-foreground">
	<p class="text-sm text-bo-muted-foreground">Uses the same tokens as the components.</p>
</div>
```

Ohne Tailwind verwendest du die Variablen direkt, zum Beispiel `background: var(--bo-card)`.

## Farb-Token {#color-tokens}

| Token                                             | Tailwind-Farbe                                | Verwendung                                                              |
| ------------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------- |
| `--bo-background`, `--bo-foreground`              | `bo-background`, `bo-foreground`              | Die Seitenfläche und ihr Standardtext.                                  |
| `--bo-card`, `--bo-card-foreground`               | `bo-card`, `bo-card-foreground`               | Cards und andere erhöhte Flächen.                                       |
| `--bo-popover`, `--bo-popover-foreground`         | `bo-popover`, `bo-popover-foreground`         | Popover, Menüs, Tooltips und Toasts.                                    |
| `--bo-primary`, `--bo-primary-foreground`         | `bo-primary`, `bo-primary-foreground`         | Die Hauptaktion und ausgewählte Zustände. Bamboo-Blau.                  |
| `--bo-secondary`, `--bo-secondary-foreground`     | `bo-secondary`, `bo-secondary-foreground`     | Sekundäre Aktionen.                                                     |
| `--bo-muted`, `--bo-muted-foreground`             | `bo-muted`, `bo-muted-foreground`             | Dezente Flächen, Beschreibungen und Platzhaltertext.                    |
| `--bo-accent`, `--bo-accent-foreground`           | `bo-accent`, `bo-accent-foreground`           | Hover- und hervorgehobene Zustände, zum Beispiel bei einem Menüelement. |
| `--bo-destructive`, `--bo-destructive-foreground` | `bo-destructive`, `bo-destructive-foreground` | Fehler und Aktionen, die Daten entfernen.                               |
| `--bo-success`, `--bo-success-foreground`         | `bo-success`, `bo-success-foreground`         | Abgeschlossene oder fehlerfreie Zustände.                               |
| `--bo-warning`, `--bo-warning-foreground`         | `bo-warning`, `bo-warning-foreground`         | Zustände, die Aufmerksamkeit erfordern, bevor etwas fehlschlägt.        |
| `--bo-border`                                     | `bo-border`                                   | Rahmen und Trennlinien.                                                 |
| `--bo-input`                                      | `bo-input`                                    | Die Rahmen von Formularelementen.                                       |
| `--bo-ring`                                       | `bo-ring`                                     | Fokusrahmen.                                                            |
| `--bo-overlay`                                    | `bo-overlay`                                  | Der Hintergrund hinter Dialogen, Sheets und Drawern.                    |
| `--bo-chart-1` bis `--bo-chart-5`                 | `bo-chart-1` bis `bo-chart-5`                 | Die Farben der Datenreihen in einem Diagramm, in dieser Reihenfolge.    |
| `--bo-sidebar`                                    | `bo-sidebar`                                  | Die Fläche einer Sidebar.                                               |

Jedes Foreground-Token erreicht auf seiner Fläche ein WCAG-Kontrastverhältnis von mindestens 4,5:1, sowohl im hellen als auch im dunklen Modus. Im dunklen Modus sind `--bo-primary`, `--bo-success` und `--bo-destructive` heller, damit Text in diesen Farben auf dunklen Flächen lesbar bleibt. Gefüllte Komponenten wie Schaltflächen und Badges zeichnen `--bo-primary` dort mit 80 % Deckkraft und die anderen beiden mit 60 %, damit ihre weißen Beschriftungen dieses Verhältnis behalten. Wenn du ein Token überschreibst, halte für sein Paar ein Verhältnis von mindestens 4,5:1 ein.

Die Sidebar liest außerdem `--bo-sidebar-foreground`, `--bo-sidebar-primary`, `--bo-sidebar-primary-foreground`, `--bo-sidebar-accent`, `--bo-sidebar-accent-foreground`, `--bo-sidebar-border` und `--bo-sidebar-ring`. Bamboo setzt diese Token nicht: Jedes fällt auf das Token ohne `sidebar` im Namen zurück. Setze eines davon nur, wenn sich die Sidebar vom Rest der Seite unterscheiden muss.

## Radius {#radius}

`--bo-radius` legt den Basis-Eckenradius fest. Der Standardwert ist `0.625rem` (10 px). Bamboo leitet daraus vier Stufen ab:

| Tailwind-Radius | Wert                           | Standardwert |
| --------------- | ------------------------------ | ------------ |
| `rounded-bo-sm` | `calc(var(--bo-radius) - 4px)` | 6 px         |
| `rounded-bo-md` | `calc(var(--bo-radius) - 2px)` | 8 px         |
| `rounded-bo-lg` | `var(--bo-radius)`             | 10 px        |
| `rounded-bo-xl` | `calc(var(--bo-radius) + 4px)` | 14 px        |

Um alle Komponenten eckig zu machen, setze `--bo-radius: 0.25rem`. Für stärker abgerundete Ecken setzt du einen größeren Wert.

## Dunkler Modus {#dark-mode}

Bamboo wechselt zu den dunklen Werten, wenn ein Vorfahrenelement, in der Regel `<html>`, die Klasse `dark` hat. Die Regel `.dark` setzt außerdem `color-scheme: dark`, sodass native Scrollleisten und Formularelemente dazu passen.

```ts
document.documentElement.classList.toggle('dark', isDark);
```

Um der Einstellung des Betriebssystems zu folgen, lies `prefers-color-scheme` aus, und schalte die Klasse um, wenn sich die Einstellung ändert:

```ts
const query = window.matchMedia('(prefers-color-scheme: dark)');
const apply = () => document.documentElement.classList.toggle('dark', query.matches);
apply();
query.addEventListener('change', apply);
```

## Token für eine Marke überschreiben {#override-tokens-for-a-brand}

Importiere zuerst Bamboo, und überschreibe die Variablen dann in einem Stylesheet, das danach geladen wird. Überschreibe die hellen Werte in `:root` und die dunklen Werte in `.dark`.

```css [app.css]
@import '@mrksbnc/bamboo-vue/lib.css';

:root {
	--bo-primary: oklch(0.55 0.22 300);
	--bo-ring: oklch(0.65 0.2 300);
	--bo-radius: 0.5rem;
}

.dark {
	--bo-primary: oklch(0.65 0.2 300);
	--bo-ring: oklch(0.7 0.16 300);
}
```

Wenn eine Anwendung mehr als ein Theme verwendet, beschränke die Überschreibungen auf ein Attribut:

```css
[data-theme='forest'] {
	--bo-primary: oklch(0.52 0.15 155);
	--bo-ring: oklch(0.62 0.14 155);
}
```

```html
<div data-theme="forest">
	<bo-button>Save changes</bo-button>
</div>
```

Prüfe nach jeder Überschreibung den Kontrast. Jedes Flächen-Token und sein `-foreground`-Token müssen für Fließtext ein Kontrastverhältnis von mindestens 4,5:1 haben.

## Eigene Komponentenfarben {#custom-component-colors}

Komponenten mit einer Prop `customColor` akzeptieren jede CSS-Farbe, auch eine Variable. Verwende sie für Datenvisualisierung, benutzerdefinierte Labels oder einen einzelnen produktspezifischen Akzent.

```vue
<bo-text custom-color="var(--bo-primary)">Custom accent</bo-text>
<bo-icon icon="sparkles" custom-color="#c026d3" />
<bo-loading-spinner custom-color="rgb(14 116 144)" aria-label="Loading" />
```

Verwende keine eigene Farbe, um einen Zustand darzustellen, für den es bereits eine Variante gibt, zum Beispiel einen Fehler. Varianten folgen dem Theme und lassen sich leichter prüfen.

## Kontrast und Hinweise jenseits von Farbe {#contrast-and-non-color-cues}

- Verwende Farbe nicht als einziges Mittel, um einen Fehler, einen Erfolg oder eine Auswahl anzuzeigen. Ergänze Text, ein Symbol oder einen Rahmen.
- Halte Fokusrahmen auf jeder Fläche in beiden Themes sichtbar.
- Teste deaktivierte Bedienelemente separat. Eine reduzierte Deckkraft kann den Kontrasttest nicht bestehen, selbst wenn die Grundfarbe ihn besteht.

## Checkliste für den dunklen Modus {#dark-mode-checklist}

- Teste Text, Flächen, Rahmen, Fokusrahmen, Platzhalter und Hilfetexte.
- Prüfe Bilder, Diagramme und eigene SVG-Farben, nicht nur Text.
- Codiere `white` oder `black` nicht fest. Verwende stattdessen `bo-background` und `bo-foreground`.
- Folge standardmäßig der Systemeinstellung, und lass Nutzer explizit ein Theme wählen.
