---
title: Layout und Abstände
description: Erstellen Sie vorhersehbare responsive Layouts mit Innenabständen, Lücken, Breiten und Überlaufregeln.
order: 2
---

# Layout und Abstände

Bamboo-Komponenten bringen ihre internen Abstände selbst mit, aber das Layout der Anwendung gehört nicht in die Komponente. Verwenden Sie konsequent eine kleine Anzahl von Grundbausteinen auf Seitenebene: einen zentrierten Container, eine gut lesbare Inhaltsbreite, einen Abstandsrhythmus und explizite responsive Breakpoints.

## Der Abstandsrhythmus {#the-spacing-rhythm}

Die Standard-Abstandsskala von Tailwind basiert auf Schritten von `0.25rem`:

| Utility-Stufe |       Rem | Pixel bei 16px | Typische Verwendung                                                   |
| ------------- | --------: | -------------: | --------------------------------------------------------------------- |
| `1`           | `0.25rem` |          `4px` | Abstand zwischen Icon und Beschriftung, Innenabstand kompakter Badges |
| `2`           |  `0.5rem` |          `8px` | Inline-Steuerelemente, Abstand von Hilfetexten in Feldern             |
| `3`           | `0.75rem` |         `12px` | Schaltflächengruppen, kompakte Karten                                 |
| `4`           |    `1rem` |         `16px` | Standard-Innenabstand von Feldern und Karten                          |
| `6`           |  `1.5rem` |         `24px` | Trennung von Abschnitten, Innenabstand von Modals                     |
| `8`           |    `2rem` |         `32px` | Trennung von Seitenabschnitten                                        |
| `12`          |    `3rem` |         `48px` | Hero-Bereiche und größere Layout-Umbrüche                             |

Bevorzugen Sie `gap` für Beziehungen zwischen Geschwisterelementen und `p-*` für den inneren Freiraum eines Containers. Vermeiden Sie ausgleichende Außenabstände an jedem Kindelement. Sie machen responsive Änderungen und Slot-Inhalte schwerer nachvollziehbar.

## Ein Seitencontainer {#a-page-container}

```vue
<template>
	<main class="min-h-screen bg-bo-muted px-4 py-8 sm:px-6 lg:px-8">
		<div class="mx-auto grid w-full max-w-7xl gap-8">
			<header class="grid max-w-3xl gap-2">
				<bo-text font-size="3xl" font-weight="semibold">Account settings</bo-text>
				<bo-text variant="secondary">Manage identity, notifications, and security.</bo-text>
			</header>
			<section class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
				<bo-card>Primary settings</bo-card>
				<aside class="grid content-start gap-4">Helpful information</aside>
			</section>
		</div>
	</main>
</template>
```

Die Spuren mit `minmax(0, ...)` verhindern, dass langer Inhalt ein Grid breiter als seinen Container macht. `w-full max-w-*` hält das Layout flexibel und begrenzt gleichzeitig die Lese- und Interaktionsbreite.

## Innenabstände und Touch-Ziele {#padding-and-touch-targets}

Innenabstände sollen ein Ziel schaffen, das sich bequem bedienen lässt, und nicht nur Text vom Rahmen fernhalten. Halten Sie interaktive Steuerelemente nach Möglichkeit mindestens `44px` hoch oder breit, und verkleinern Sie die Trefferfläche einer Schaltfläche nicht nur, damit sie in eine dichte Zeile passt.

```html
<div class="grid gap-4 rounded-lg border border-bo-border p-4 sm:p-6">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<bo-text font-weight="semibold">Notifications</bo-text>
		<bo-button size="sm">Manage</bo-button>
	</div>
	<div class="grid gap-3 sm:grid-cols-2">
		<bo-input label="Email" />
		<bo-input label="Phone" />
	</div>
</div>
```

Verwenden Sie `p-4 sm:p-6`, wenn eine Karte auf größeren Bildschirmen mehr Platz benötigt. Verwenden Sie `px-*` und `py-*` unabhängig voneinander, wenn der horizontale und der vertikale Rhythmus unterschiedliche Aufgaben haben.

## Formularlayouts {#form-layouts}

Formulare sind in der Regel einspaltig besser lesbar. Verteilen Sie unabhängige Felder nur dann auf Spalten, wenn Beschriftungen und Fehlermeldungen weiterhin Platz zum Umbrechen haben.

```html
<form class="grid w-full max-w-2xl gap-4">
	<bo-input label="Project name" />
	<div class="grid gap-4 sm:grid-cols-2">
		<bo-input label="Start date" />
		<bo-input label="End date" />
	</div>
	<bo-textarea label="Description" class="min-h-32" />
	<div class="flex flex-wrap justify-end gap-2 pt-2">
		<bo-button kind="ghost">Cancel</bo-button>
		<bo-button type="submit">Create project</bo-button>
	</div>
</form>
```

Vermeiden Sie es, zwei Felder in eine Zeile zu setzen, wenn der Fehlerzustand eines Felds die Zeile höher machen kann als das andere Feld. Das Layout soll verständlich bleiben, wenn Fehler, Übersetzungen und Zoom seine Höhe ändern.

## Responsive Regeln {#responsive-rules}

- Beginnen Sie mit einer Spalte, und fügen Sie bei `sm`, `md` oder `lg` nur dann Spalten hinzu, wenn der Inhalt dafür geeignet ist.
- Bevorzugen Sie `flex-wrap` für Aktionszeilen, die wachsen oder übersetzt werden können.
- Verwenden Sie `min-w-0` für Grid- und Flex-Kindelemente, die langen Text enthalten.
- Setzen Sie horizontales Scrollen auf den kleinsten sinnvollen Bereich, zum Beispiel eine Datentabelle, nicht auf die ganze Seite.
- Halten Sie fixierte Overlays mit Einschränkungen im Stil von `w-[calc(100%-2rem)]` und sicheren Randabständen innerhalb des Viewports.

## Überlauf und Kürzung {#overflow-and-truncation}

Kürzen eignet sich für sekundäre Beschriftungen, aber niemals für erforderliche Anweisungen oder die Namen destruktiver Aktionen.

```html
<div class="flex min-w-0 items-center gap-2">
	<bo-icon icon="file" aria-hidden="true" />
	<bo-text class="min-w-0 truncate" aria-label="Quarterly report final version.pdf">
		Quarterly report final version.pdf
	</bo-text>
</div>
```

Wenn der vollständige Wert wichtig ist, stellen Sie ihn über einen Tooltip, eine zugängliche Beschriftung, eine Detailansicht oder eine Kopieraktion bereit. Verlassen Sie sich bei wichtigen Informationen nicht allein auf Hover.

## Text von rechts nach links {#right-to-left-text}

Bamboo-Komponenten werden gespiegelt, wenn ein Vorfahrenelement `dir="rtl"` setzt, in der Regel das `<html>`-Element. Innenabstände, Außenabstände und abgerundete Ecken verwenden logische Eigenschaften und folgen daher der Textrichtung. Richtungsabhängige Icons, zum Beispiel die Chevrons in einer Breadcrumb, einem Untermenü, einem Karussell oder einer Paginierung, drehen sich in die Richtung, in die sich der Inhalt bewegt.

Einige Werte behalten absichtlich ihre physische Seite:

- `left` und `right` bei `text-align` von `BoText`. Verwenden Sie `start` oder `end`, um der Textrichtung zu folgen.
- Die Seiten `left` und `right` eines Sheets, eines Drawers oder einer Seitenleiste.
- Die Positionen `left` und `right` von Alert- und Toast-Containern.
- Die Platzierungen `left` und `right` eines Popovers oder eines Tooltips. Ihre Ausrichtungen `start` und `end` an der oberen und unteren Seite folgen dagegen der Textrichtung.

Bevorzugen Sie in Ihren eigenen Layouts logische Utilities wie `ms-*`, `pe-*`, `start-*`, `text-start` und `rounded-s-*` gegenüber ihren physischen Formen.

## Checkliste zur Layoutprüfung {#layout-audit-checklist}

- Bleibt das Layout bei einer Breite von `320px` bedienbar?
- Kann Text um 200 % wachsen, ohne Steuerelemente abzuschneiden oder Aktionen auszublenden?
- Brechen Beschriftungen, Fehler und Hilfetexte um, ohne die Bedeutung benachbarter Felder zu verändern?
- Sind Scrollbereiche beschriftet und per Tastatur erreichbar?
- Liegen fixierte Overlays innerhalb der sicheren Ränder des Viewports?
- Sind interaktive Ziele groß genug, ohne sich auf ein winziges Icon zu verlassen?
- Ist das Layout mit `dir="rtl"` auf dem Wurzelelement weiterhin korrekt lesbar?
