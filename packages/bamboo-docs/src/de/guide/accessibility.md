---
title: Barrierefreiheit
description: Hinweise zu Tastatur, Fokus, Benennung, Formularen, Bewegung und Live-Regionen für Bamboo-Oberflächen.
order: 4
---

# Barrierefreiheit

Bamboo-Komponenten bieten barrierefreie Standardeinstellungen, doch keine Komponente kann die Bedeutung von Anwendungsinhalten erschließen. Wie barrierefrei das Ergebnis letztlich ist, hängt von Namen, Beschriftungen, Beziehungen, der Fokusreihenfolge und der Art ab, wie Komponenten zusammengesetzt werden.

## Die Mindestanforderungen {#the-minimum-bar}

- Jedes interaktive Steuerelement hat eine sichtbare Beschriftung oder einen expliziten zugänglichen Namen.
- Jedes Formularfeld stellt seine Beschreibung und seinen Fehler über die Beziehung des nativen Steuerelements bereit.
- Jeder Dialog, jeder Drawer, jedes Menü, jede Tab-Liste und jedes zusammengesetzte Widget hat eine aussagekräftige Beschriftung.
- Jeder Tastaturpfad hat eine sichtbare Fokusanzeige und keine Tastaturfalle.
- Statusänderungen werden angekündigt, ohne den Fokus zu verschieben.
- Farbe ist nie der einzige Hinweis auf einen Zustand.
- Bewegung berücksichtigt `prefers-reduced-motion`.

## Namen und Beschreibungen {#names-and-descriptions}

Verwenden Sie bevorzugt sichtbaren Inhalt als zugänglichen Namen. Verwenden Sie `ariaLabel` nur für reine Icon-Steuerelemente oder wenn der sichtbare Text als Name nicht ausreicht.

```vue
<bo-button prefix-icon="download" aria-label="Download report" />
<bo-input
	label="Workspace name"
	description="Use a name your team will recognize."
	v-model="workspaceName"
/>
```

Fügen Sie kein `aria-label` hinzu, das dem sichtbaren Text widerspricht. Wenn ein Steuerelement eine sichtbare Beschriftung außerhalb der Komponente hat, verbinden Sie sie mit `ariaLabelledBy` oder über eine native `for`/`id`-Beziehung.

## Formularfehler {#form-errors}

Behalten Sie den Wert nach der Validierung im Feld, kennzeichnen Sie das fehlerhafte Feld und kündigen Sie den Fehler über die Beschreibungsbeziehung an.

```vue
<bo-input
	id="password"
	v-model="password"
	label="Password"
	type="password"
	autocomplete="current-password"
	:error="passwordError"
	aria-describedby="password-requirements"
/>
<p id="password-requirements" class="text-sm text-bo-muted-foreground">
  Use at least 12 characters.
</p>
```

Verwenden Sie `aria-invalid` nur, wenn der Wert aktuell ungültig ist. Markieren Sie ein unberührtes Feld nicht allein deshalb als ungültig, weil es leer ist, wenn der Benutzer die Aktion noch nicht versucht hat.

## Tastaturverhalten {#keyboard-behavior}

| Muster                    | Erwartetes Tastaturverhalten                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| Button, Toggle, Switch    | `Enter` und `Space` aktivieren; der Fokus bleibt vorhersehbar                                           |
| Menü und Dropdown         | Pfeiltasten bewegen sich zwischen den Elementen; `Escape` schließt; `Enter` wählt aus                   |
| Tabs                      | Pfeiltasten wechseln die Tabs; `Home`/`End` springen, sofern unterstützt, zum ersten/letzten Tab        |
| Dialog und Drawer         | `Escape` schließt, sofern erlaubt; der Fokus wechselt in die Oberfläche und kehrt beim Schließen zurück |
| Slider                    | Pfeiltasten passen den Wert an; `Home`/`End` erreichen, sofern unterstützt, die Grenzwerte              |
| Accordion und Collapsible | `Enter`/`Space` schalten den Auslöser um                                                                |
| Scrollbereich             | Hat einen zugänglichen Namen und kann den Fokus erhalten, wenn Scrollen per Tastatur nötig ist          |

Verwenden Sie für eigene Anwendungssteuerelemente nach Möglichkeit native Elemente. Wenn eine Komponente ein Tastaturmodell bereitstellt, umschließen Sie sie nicht mit einem anderen Element, das dieselben Tasten abfängt.

## Fokusverwaltung {#focus-management}

Der Fokus sollte dem Benutzer zeigen, wo die nächste Aktion stattfindet.

- Behalten Sie den Standard-Fokusrahmen bei, es sei denn, der Ersatz ist mindestens genauso gut sichtbar.
- Entfernen Sie Fokusrahmen nicht mit `outline-none`, ohne einen Ersatz-Fokusstil bereitzustellen.
- Geben Sie den Fokus an den Auslöser zurück, nachdem sich ein Modal, Drawer, Menü oder Popover geschlossen hat.
- Wenn nach einer Aktion Inhalt hinzugefügt wird, kündigen Sie ihn an oder verschieben Sie den Fokus nur, wenn der Benutzer sofort handeln muss.
- Verwenden Sie `bo-visually-hidden` für ergänzenden Screenreader-Text, nicht für erforderliche visuelle Anweisungen.

## Dialoge, Drawer, Menüs und Popover {#dialogs-drawers-menus-and-popovers}

Geben Sie jedem Overlay einen Namen. Ein sichtbarer Titel ist vorzuziehen; andernfalls geben Sie `ariaLabel` oder `ariaLabelledBy` an. Gestalten Sie destruktive Aktionen eindeutig und verlassen Sie sich nicht allein auf Farbe.

```vue
<bo-dialog
	v-model:open="open"
	title="Delete project"
	description="This permanently removes the project and its data."
>
  <template #footer>
    <bo-button kind="ghost" @click="open = false">Cancel</bo-button>
    <bo-button variant="destructive" @click="removeProject">Delete project</bo-button>
  </template>
</bo-dialog>
```

Menüs enthalten Aktionen. Wenn der Inhalt erklärend ist oder einem Formular ähnelt, verwenden Sie einen Dialog, ein Popover oder einen Drawer, statt ihn in eine Menüsemantik zu zwängen.

## Live-Regionen und Status {#live-regions-and-status}

Verwenden Sie einen Toast oder einen Alert für ein Ergebnis, das nicht die nächste erforderliche Aktion ist. Verwenden Sie einen Inline-Fehler oder einen Dialog, wenn der Benutzer etwas korrigieren muss, bevor er fortfahren kann.

```vue
<bo-alert variant="success" title="Profile saved">
  Your changes are now visible to your team.
</bo-alert>
```

Halten Sie Statusmeldungen knapp. Vermeiden Sie es, einen Fortschritt wiederholt anzukündigen, der sich viele Male pro Sekunde ändert. Stellen Sie bei langen Vorgängen einen Fortschrittswert und eine stabile Beschriftung bereit.

## Bilder, Icons und Diagramme {#images-icons-and-charts}

- Dekorative Icons verwenden `aria-hidden="true"` oder die dekorative Option der Komponente.
- Informative Icons benötigen eine sichtbare Beschriftung oder einen zugänglichen Namen.
- Bilder benötigen einen hilfreichen Alternativtext, es sei denn, benachbarter Text liefert bereits dieselbe Information.
- Diagramme benötigen eine knappe zugängliche Beschriftung und eine Textzusammenfassung der wichtigen Werte in der Nähe.
- Legen Sie wesentliche Bedeutung nicht allein in eine SVG-Farbe oder eine visuelle Legende.

## Bewegung und reduzierte Bewegung {#motion-and-reduced-motion}

Der CSS-Einstiegspunkt von Bamboo verkürzt die Dauer von Animationen und Übergängen für Benutzer, die reduzierte Bewegung anfordern. Auch Anwendungscode sollte Bewegung vermeiden, die erforderliche Informationen nur durch Bewegung vermittelt.

```css
@media (prefers-reduced-motion: reduce) {
	.app-transition {
		transition: none;
	}
}
```

## Ablauf für Barrierefreiheitsprüfungen {#accessibility-audit-workflow}

1. Führen Sie die vollständige Testsuite und die Typprüfung aus.
2. Wenden Sie automatisierte Regeln wie axe auf repräsentative Zustände an, nicht nur auf die anfängliche Seite.
3. Navigieren Sie ausschließlich mit der Tastatur durch die Seite.
4. Testen Sie bei 200 % Zoom und mit einem schmalen Viewport.
5. Testen Sie das helle und das dunkle Theme, reduzierte Bewegung und, sofern verfügbar, einen Screenreader.
6. Prüfen Sie dynamische Zustände: Validierung, Laden, leer, deaktiviert, geöffnet, aufgeklappt, ausgewählt und Fehler.

Automatisierte Prüfungen finden strukturelle Probleme; sie prüfen nicht, ob Beschriftungen, Anweisungen und Fokusbewegungen für einen Menschen sinnvoll sind.

## Übersicht der Komponentenprüfung {#component-audit-map}

| Bedarf                            | Zu prüfende Komponenten                                     |
| --------------------------------- | ----------------------------------------------------------- |
| Namen und Beschreibungen          | Input, Textarea, Select, Tags Input, Slider, Progress       |
| Zusammengesetzte Tastatur-Widgets | Tabs, Menü, Dropdown, Context Menu, Accordion, Toggle Group |
| Fokusfallen und Fokusrückgabe     | Dialog, Modal, Drawer, Popover, Hover Card                  |
| Status und Ankündigungen          | Alert, Toast, Ladeindikatoren, Skeleton                     |
| Dateninterpretation               | Table, Chart, Avatar, Icon                                  |
