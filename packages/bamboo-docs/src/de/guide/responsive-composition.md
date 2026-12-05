---
title: Responsive Komposition
description: Setzen Sie Bamboo-Bausteine zu robusten Oberflächen für Desktop, Tablet und Mobilgeräte zusammen.
order: 5
---

# Responsive Komposition

Responsives Design ist eine Regel für Inhalte, kein verkleinertes Desktop-Layout. Setzen Sie Komponenten so zusammen, dass Steuerelemente umbrechen, Lesebreiten angenehm bleiben und sekundäre Inhalte sich verschieben können, ohne die Reihenfolge der Aufgabe zu ändern.

## Muster für die Anwendungshülle {#shell-pattern}

```vue
<template>
	<div class="min-h-screen bg-bo-muted">
		<bo-navbar class="border-b border-bo-border" />
		<div class="mx-auto grid w-full max-w-7xl lg:grid-cols-[16rem_minmax(0,1fr)]">
			<aside class="hidden border-e border-bo-border p-4 lg:block">
				<nav aria-label="Workspace navigation">...</nav>
			</aside>
			<main class="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
				<slot />
			</main>
		</div>
	</div>
</template>
```

Das `min-w-0` auf der Hauptspalte ist wichtig. Ohne diese Klasse können lange Tabellen, Code oder Benutzerinhalte eine Mindestbreite erzwingen, die größer als der Viewport ist.

## Aktionszeilen {#action-rows}

```html
<div class="flex flex-wrap items-center justify-between gap-3">
	<div class="min-w-0">
		<bo-text class="block truncate" font-size="xl" font-weight="semibold">Project activity</bo-text>
		<bo-text variant="secondary">Recent changes from your team.</bo-text>
	</div>
	<div class="flex flex-wrap gap-2">
		<bo-button kind="outline">Filter</bo-button>
		<bo-button>New activity</bo-button>
	</div>
</div>
```

Zwingen Sie Aktionszeilen nicht, in einer Zeile zu bleiben. Ein Umbruch ist besser als abgeschnittene Beschriftungen, horizontales Scrollen der Seite oder Ersatz durch reine Icons, bei dem zugängliche Namen verloren gehen.

## Mobile Alternativen {#mobile-alternatives}

Wenn eine Desktop-Seitenleiste oder -Tabelle auf Mobilgeräten nicht nützlich ist, bieten Sie eine echte Alternative an:

- Verschieben Sie die Navigation in einen Drawer mit einem beschrifteten Auslöser.
- Verwenden Sie für dichte Tabellendaten eine Darstellung als Karten oder Liste, wenn die Beziehungen zwischen den Spalten nicht wesentlich sind.
- Behalten Sie die Tabelle in einem ausdrücklich beschrifteten horizontalen Scrollbereich, wenn die Beziehungen wesentlich sind.
- Verschieben Sie sekundäre Filter in ein aufklappbares Element oder einen Popover, aber lassen Sie die Zusammenfassung der aktiven Filter sichtbar.

## Teleportierte Flächen {#teleported-surfaces}

Dialoge, Drawer, Popover und Toast-Viewports können im Body des Dokuments gerendert werden. Ihre visuelle Position ist daher unabhängig vom lokalen Stapelkontext. Binden Sie sie in der Nähe der Anwendungshülle ein, beschriften Sie sie, und vermeiden Sie, dass sie in `overflow-hidden`-Containern abgeschnitten werden.

## Checkliste für die responsive Überprüfung {#responsive-review-checklist}

- 320 px: Keine erforderliche Aktion ist abgeschnitten oder unerreichbar.
- 768 px: Zweispaltige Layouts haben genug Platz für Beschriftungen und Fehler.
- 1024 px: Navigation und Inhalt konkurrieren nicht um eine schmale Lesespalte.
- 200 % Zoom: Der Inhalt fließt neu, statt zu einem winzigen fixierten Viewport zu werden.
- Lange Übersetzungen: Beschriftungen, Schaltflächen und Menüs bleiben verständlich.
- Tastatur: Umbrochene Steuerelemente behalten eine logische Tab-Reihenfolge.
