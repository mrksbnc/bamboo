---
title: Testen und Qualität
description: Führen Sie die Prüfungen aus, die Verhalten, Barrierefreiheit, Dokumentation und Release-Qualität absichern.
order: 6
---

# Testen und Qualität

Verwenden Sie lokal und in der CI dieselben Prüfungen. Ein erfolgreicher Durchlauf der Unit-Tests ist notwendig, aber nicht ausreichend: Änderungen an der Bibliothek erfordern außerdem Typprüfung, Produktions-Builds, das Rendern der Dokumentation, Linting, Rechtschreibprüfung, Formatierung und eine Überprüfung der Barrierefreiheit.

## Lokale Prüfreihenfolge {#local-verification-sequence}

```bash
pnpm install
pnpm fmt:check
pnpm type-check
pnpm test
pnpm lint:spell
pnpm docs:build
pnpm build
pnpm size
```

`pnpm size` misst die Dateien in `packages/bamboo-vue/dist`. Bauen Sie das Paket daher zuerst. Der Befehl bündelt außerdem einige Beispielimporte, zum Beispiel eine Komponente aus dem Einstiegspunkt `slim`, um zu prüfen, dass Apps nur den Code erhalten, den sie importieren. Die Grenzwerte stehen in `packages/bamboo-vue/.size-limit.json`. Wenn eine Änderung mehr Platz benötigt, erhöhen Sie den Grenzwert im selben Pull Request, und begründen Sie dies.

Um zu prüfen, wie Komponenten tatsächlich gerendert werden, führen Sie die Screenshot-Tests aus. Sie benötigen Docker:

```bash
pnpm --filter @mrksbnc/bamboo-vue test:visual
```

Führen Sie während der Entwicklung die gezielten Paketprüfungen aus:

```bash
pnpm --filter @mrksbnc/bamboo-vue type-check
pnpm --filter @mrksbnc/bamboo-vue exec vitest run src/components/bo-input/bo-input.test.ts
pnpm --filter @workspace/bamboo-docs build
```

## Was die einzelnen Prüfungen absichern {#what-each-check-protects}

| Prüfung       | Sichert ab                                                          |
| ------------- | ------------------------------------------------------------------- |
| `fmt:check`   | Stabile Formatierung und gut prüfbare Diffs                         |
| `type-check`  | Öffentliche Verträge für Props, Events, Composables und Templates   |
| `test`        | Komponentenverhalten, SSR, Hydration und Composable-Zustand         |
| `lint:spell`  | Qualität der Dokumentation und der API-Benennung                    |
| `docs:build`  | Routenauflösung, Beispiele, Frontmatter und SSR-Rendering           |
| `build`       | Bündelung des Pakets, CSS-Generierung und Ausgabe der Deklarationen |
| `size`        | Budgets für Bundle und CSS                                          |
| `test:visual` | Rendering jeder Komponente im hellen und im dunklen Modus           |

## Testmatrix für Komponenten {#component-test-matrix}

Decken Sie für eine neue oder geänderte Komponente Folgendes ab:

- Standard-Rendering und erzeugte Identität.
- Gesteuerten und ungesteuerten Zustand, sofern beides unterstützt wird.
- Tastaturverhalten und Fokusbewegung.
- Deaktivierte, schreibgeschützte, ungültige, ladende und leere Zustände.
- Zugängliche Namen und Beziehungen.
- Slots und wichtige Layoutvarianten.
- SSR-Rendering, wenn die Komponente Browser-APIs, Teleport, Timer oder globale Listener verwendet.

## Überprüfung der Dokumentation {#documentation-review}

Jede Komponentenseite sollte folgende Fragen beantworten:

1. Welches Problem löst diese Komponente?
2. Was ist das kleinste sinnvolle Beispiel?
3. Welche Varianten und Zustände sind relevant?
4. Wie verhält sie sich bei Tastaturbedienung und mit Screenreadern?
5. Welche Props, Events, Slots und bereitgestellten Methoden sind verfügbar?
6. Wofür sollte sie nicht verwendet werden?

Beispiele sollten echte Beschriftungen, zugängliche Namen, responsive Wrapper und Inhalte verwenden, die lang genug sind, um das Überlaufverhalten zu zeigen.

## Hinweise zur Überprüfung {#audit-notes}

Warnungen in Tests sind Befunde, die Sie überprüfen sollten, keine automatischen Fehlschläge. Warnungen über fehlende Provider bedeuten in der Regel, dass ein Viewport-Test seinen State-Provider installieren sollte. Warnungen über fehlende erforderliche Props bedeuten in der Regel, dass eine SSR-Fixture die kleinsten gültigen Props verwenden sollte. Warnungen, die nur den Browser betreffen, sollten von echten Regressionen der Komponenten getrennt werden.
