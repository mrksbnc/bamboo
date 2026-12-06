---
title: Erste Schritte
order: 1
description: Installiere Bamboo, füge die Styles hinzu, und rendere deine ersten Komponenten.
---

# Erste Schritte

Bamboo ist eine Bibliothek typisierter, barrierefreier Vue-3-Komponenten. Auf dieser Seite erfährst du, wie du das Paket installierst, die Styles hinzufügen und deine ersten Komponenten rendern.

## Voraussetzungen {#requirements}

- Vue 3.5 oder höher.
- Node.js 18 oder höher.
- Ein Bundler, der Vue-Single-File-Components und CSS-Importe unterstützt, zum Beispiel Vite.

## Paket installieren {#install-the-package}

::: code-group

```bash [npm]
npm install @mrksbnc/bamboo-vue
```

```bash [pnpm]
pnpm add @mrksbnc/bamboo-vue
```

```bash [yarn]
yarn add @mrksbnc/bamboo-vue
```

:::

Installiere nur `@mrksbnc/bamboo-vue`. Das Paket enthält alles, was die Komponenten benötigen.

## Styles hinzufügen {#add-the-styles}

Importiere das Stylesheet einmalig im Einstiegspunkt deiner Anwendung:

```ts [main.ts]
import { createApp } from 'vue';
import App from './App.vue';
import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).mount('#app');
```

`lib.css` enthält die Komponenten-Styles und die Design-Tokens für den hellen und den dunklen Modus. Wenn du die Datei nicht importierst, werden die Komponenten ohne Styles gerendert.

### Eigene Basis-Styles beibehalten {#keep-your-own-base-styles}

`lib.css` enthält den Tailwind-CSS-Reset, der die Standard-Styles von Überschriften, Listen und Schaltflächen auf der gesamten Seite entfernt. Die Datei enthält außerdem Utility-Klassen ohne Präfix und verkürzt jede Animation auf der Seite, wenn der Benutzer reduzierte Bewegung bevorzugt.

Wenn deine App eigene Basis-Styles hat, importiere stattdessen `components.css`. Die Datei enthält dieselben Tokens und Komponenten-Styles, aber der Reset und die Regeln für reduzierte Bewegung gelten nur für Elemente, die Bamboo rendert:

```ts [main.ts]
import '@mrksbnc/bamboo-vue/components.css';
```

Inhalte, die du in Slots übergibst, behalten deine eigenen Styles. Lege die Schriftart und die Zeilenhöhe auf `body` fest, da die Komponenten sie erben.

### Bamboo mit Tailwind CSS verwenden {#use-bamboo-with-tailwind-css}

Wenn deine App Tailwind CSS v4 verwendet, importiere nach Tailwind zusätzlich `theme.css`. Damit kannst du die Bamboo-Tokens als Utilities wie `bg-bo-card` und `rounded-bo-lg` in deinem eigenen Markup verwenden:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

Die Liste der Tokens findest du unter [Farben und Theming](./color-and-theming).

## Komponenten verwenden {#use-the-components}

Importiere jede Komponente dort, wo du sie verwendest. Direkte Importe halten Abhängigkeiten sichtbar und ermöglichen es deinem Bundler, Komponenten zu entfernen, die du nicht verwendest.

```vue [App.vue]
<template>
	<bo-button @click="count++">Clicked {{ count }} times</bo-button>
</template>

<script setup lang="ts">
import { BoButton } from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const count = ref(0);
</script>
```

### Alle Komponenten global registrieren {#register-all-components-globally}

Um alle Komponenten ohne Import zu verwenden, installiere das Plug-in `BambooVue`:

```ts [main.ts]
import { BambooVue } from '@mrksbnc/bamboo-vue';
import { createApp } from 'vue';
import App from './App.vue';
import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).use(BambooVue).mount('#app');
```

Das Plug-in registriert jede `Bo*`-Komponente und stellt den gemeinsamen Zustand bereit, den `useToast`, `useDrawer` und `useModal` verwenden. Es fügt keinen Router hinzu und ändert die Styles deiner Anwendung nicht.

### Nur die verwendeten Icons ausliefern {#ship-only-the-icons-you-use}

Der Haupteinstiegspunkt enthält alle Icons, sodass jeder Icon-Name ohne Einrichtung funktioniert. Die Icons machen den größten Teil seiner Größe aus. Wenn du nur einige davon verwendest, importiere die Komponenten stattdessen aus dem Einstiegspunkt `slim`, und registriere die Icons, die du benötigst:

```ts [main.ts]
import { iconDownload, iconSettings } from '@mrksbnc/bamboo-vue/icons';
import { registerIcons } from '@mrksbnc/bamboo-vue/slim';

registerIcons({ download: iconDownload, settings: iconSettings });
```

Der Einstiegspunkt `slim` hat dieselben Exporte wie der Haupteinstiegspunkt. Die Icons, die die Komponenten selbst rendern, zum Beispiel das Chevron eines Select, sind immer verfügbar. Ein Icon, das du nicht registriert hast, rendert nichts.

Importiere nur aus einem Einstiegspunkt. Jeder Einstiegspunkt hat seinen eigenen Plug-in-Zustand und seine eigenen Icons. Eine Komponente aus dem einen sieht also nicht, was du im anderen registriert hast.

## Ein erstes Formular erstellen {#build-a-first-form}

Verwende Beschriftungen, ein `form`-Element und eine ausdrückliche Senden-Schaltfläche. Wenn du `label` und `error` setzt, verknüpft Bamboo sie für assistive Technologien mit dem nativen Steuerelement.

```vue [ProfileForm.vue]
<template>
	<form class="grid w-full max-w-md gap-4" @submit.prevent="save">
		<bo-input v-model="name" name="name" label="Name" autocomplete="name" required />
		<bo-input
			v-model="email"
			name="email"
			type="email"
			label="Email"
			autocomplete="email"
			:error="emailError"
			required
		/>
		<bo-button type="submit" :is-loading="saving">Save profile</bo-button>
	</form>
</template>

<script setup lang="ts">
import { BoButton, BoInput } from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const emailError = ref('');
const saving = ref(false);

async function save(): Promise<void> {
	emailError.value = email.value.includes('@') ? '' : 'Enter a valid email address.';
	if (emailError.value) {
		return;
	}
	saving.value = true;
	try {
		await Promise.resolve();
	} finally {
		saving.value = false;
	}
}
</script>
```

## Benachrichtigungen anzeigen {#show-notifications}

Verwende `useToast`, um von einer beliebigen Stelle deiner App eine Benachrichtigung anzuzeigen. Binde für jede verwendete Position einen `bo-toast-viewport` ein, normalerweise in der Anwendungshülle:

```vue [AppShell.vue]
<template>
	<router-view />
	<bo-toast-viewport position="top-right" />
</template>

<script setup lang="ts">
import { BoToastViewport } from '@mrksbnc/bamboo-vue';
</script>
```

```ts
import { useToast } from '@mrksbnc/bamboo-vue';

const { show } = useToast();

show({
	title: 'Saved',
	description: 'Your changes are available to your team.',
	variant: 'success',
});
```

## Dunklen Modus aktivieren {#turn-on-dark-mode}

Bamboo wechselt zu seinen dunklen Tokens, wenn ein Vorfahrenelement die Klasse `dark` hat. In der Regel setzt du die Klasse auf das `html`-Element:

```ts
document.documentElement.classList.toggle('dark', prefersDarkMode);
```

Um ein kurzes Aufblitzen des falschen Themes zu vermeiden, setze die Klasse vor der ersten Darstellung, zum Beispiel in einem Inline-Skript in `index.html`. Weitere Informationen findest du unter [Farben und Theming](./color-and-theming).

## Fehlerbehebung {#troubleshooting}

### Komponenten werden ohne Styles gerendert {#components-render-without-styles}

Prüfe, ob du `@mrksbnc/bamboo-vue/lib.css` einmal importierst, bevor du die App mountest.

### Eine Komponente ist nicht registriert {#a-component-isn-t-registered}

Importiere die Komponente direkt, oder installiere das Plug-in `BambooVue`, bevor du die App mountest.

### IDs unterscheiden sich zwischen Server und Client {#ids-differ-between-the-server-and-the-client}

Bamboo erzeugt IDs mit `useId` von Vue. Wenn Inhalte in separat gerenderten Bäumen auf dasselbe Element verweisen müssen, übergib eine explizite `id`.

### Eine Benachrichtigung erscheint doppelt {#a-notification-appears-twice}

Binde für jede `position` nur einen Toast-Viewport ein. Jeder Viewport mit passender Position rendert den Toast.
