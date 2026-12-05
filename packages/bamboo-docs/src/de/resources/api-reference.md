---
title: API-Referenz
description: Lernen Sie die Exporte, die gemeinsam genutzten Composables und die Typkonventionen von Bamboo kennen.
order: 1
---

# API-Referenz

Der öffentliche Vue-Einstiegspunkt von Bamboo exportiert Komponenten, Anwendungs-Plug-ins und Composables. Die einzelnen Komponentenseiten bleiben die maßgebliche Quelle für Props, Events, Slots und Beispiele. Diese Seite erklärt, wie die Teile zusammenpassen.

## Paketexporte {#package-exports}

```ts
import { BambooVue, BoButton, BoInput, BoToastViewport, useToast } from '@mrksbnc/bamboo-vue';
```

Das Paket exportiert außerdem Komponententypen über seine Komponenten-Barrel-Datei. Importieren Sie die Komponente und ihre öffentlichen Typen bevorzugt aus demselben Paket, statt auf `src`-Pfade zuzugreifen.

## Komponenten {#components}

Alle exportierten Komponentennamen verwenden das Präfix `Bo`. Zusammengesetzte Komponenten stellen ihre Teile separat bereit:

```ts
import {
	BoAccordion,
	BoAccordionItem,
	BoButtonGroup,
	BoButtonGroupItem,
	BoTabs,
	BoTabsContent,
	BoTabsList,
	BoTabsTrigger,
} from '@mrksbnc/bamboo-vue';
```

Den Interaktionsvertrag finden Sie auf der jeweiligen Komponentenseite, die unter [Komponenten](../components/) verlinkt ist. Untergeordnete Teile zusammengesetzter Komponenten sollten innerhalb ihres übergeordneten Elements bleiben, damit Tastatur- und ARIA-Zustand koordiniert werden können.

## Anwendungs-Plug-in {#application-plugin}

`BambooVue` registriert die exportierten Komponenten global und stellt einen gemeinsamen Zustand für Toasts, Drawer und Modals bereit.

```ts
import { BambooVue } from '@mrksbnc/bamboo-vue';

app.use(BambooVue);
```

Die globale Registrierung ist für eine Produkthülle praktisch. Direkte Importe lassen sich in einer Bibliothek oder einem Feature-Paket leichter nachverfolgen.

## Composables {#composables}

| Composable         | Verwendung                                                    | Gemeinsamer Zustand                                              |
| ------------------ | ------------------------------------------------------------- | ---------------------------------------------------------------- |
| `useToast`         | Benachrichtigungen mit Rückmeldungen in einer Warteschlange   | `createToastState` über das Plug-in oder einen Fallback-Zustand  |
| `useModal`         | Imperative Modal-Meldungen                                    | `createModalState` über das Plug-in oder einen Fallback-Zustand  |
| `useDrawer`        | Imperative Drawer-Meldungen                                   | `createDrawerState` über das Plug-in oder einen Fallback-Zustand |
| `useAlert`         | In der App positionierte Alert-Meldungen                      | Lokaler oder gemeinsamer Alert-Zustand                           |
| `useForm`          | Werte, Validierung und Sendestatus auf Formularebene          | Formularinstanz                                                  |
| `useFormField`     | Beschreibungen und Fehler auf Feldebene                       | Formularfeldinstanz                                              |
| `useFileSelection` | Dateiauswahl aus Dateieingaben und Dropzones vereinheitlichen | Auswahlinstanz                                                   |

Die Funktionen `create*State` sind nützlich, wenn eine Anwendung mehr als eine Vue-App hat oder in Tests einen isolierten Zustandscontainer bereitstellen muss.

## Props für Identität und Barrierefreiheit {#identity-and-accessibility-props}

Komponenten, die eine aussagekräftige DOM-Identität rendern, akzeptieren `id` und `dataTestId`. Wenn keine explizite ID angegeben ist, erzeugen die Komponenten stabile Instanz-IDs. Übergeben Sie eine explizite ID, wenn ein anderes Element darauf verweisen muss, zum Beispiel eine benutzerdefinierte Beschriftung oder Beschreibung.

Gängige Barrierefreiheits-Props verwenden Vue-freundliche Namen in camelCase:

```vue
<bo-input
	id="billing-email"
	aria-label="Billing email"
	aria-describedby="billing-email-help"
	autocomplete="email"
/>
```

Die gerenderten Attribute verwenden ihre nativen Namen in kebab-case. Regeln für Benennung und Beziehungen finden Sie unter [Barrierefreiheit](../guide/accessibility).

## CSS-Einstiegspunkt {#css-entry-point}

```ts
import '@mrksbnc/bamboo-vue/lib.css';
```

Das Stylesheet enthält die Komponenten-Styles, die `--bo-*`-Design-Tokens für den hellen und den dunklen Modus und die Regeln für reduzierte Bewegung. Importieren Sie es einmalig im Einstiegspunkt Ihrer Anwendung.

Wenn Ihre App Tailwind CSS v4 verwendet, importieren Sie nach Tailwind zusätzlich `@mrksbnc/bamboo-vue/theme.css`, um die Tokens als Utilities wie `bg-bo-primary` zu verwenden. Weitere Informationen finden Sie unter [Farbe und Theming](../guide/color-and-theming).

## Core-Paket {#core-package}

`@workspace/bamboo-core` ist ein internes Workspace-Paket, das die Vue-Implementierung von Bamboo verwendet. Es enthält Definitionen und Manifeste, keine zweite Komponenten-API für Anwendungen. Wenn Sie eine Komponente beitragen, aktualisieren Sie ihre Definition, ihr Manifest, ihre Vue-Implementierung, ihre Tests und ihre Dokumentation gemeinsam.

## Erwartungen an die Versionierung {#versioning-expectations}

Behandeln Sie Änderungen an Props und Events als API-Änderungen. Fügen Sie für ein neu unterstütztes Verhalten ein Dokumentationsbeispiel hinzu, für überprüfbares Verhalten einen Regressionstest und für Änderungen, die für Benutzer sichtbar sind, einen Release-Hinweis. Die lokale Prüfreihenfolge finden Sie unter [Testen und Qualität](../guide/testing-and-quality).
