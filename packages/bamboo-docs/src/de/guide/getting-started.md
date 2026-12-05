---
title: Erste Schritte
order: 1
description: Installieren Sie Bamboo, fügen Sie die Styles hinzu, und rendern Sie Ihre ersten Komponenten.
---

# Erste Schritte

Bamboo ist eine Bibliothek typisierter, barrierefreier Vue-3-Komponenten. Auf dieser Seite erfahren Sie, wie Sie das Paket installieren, die Styles hinzufügen und Ihre ersten Komponenten rendern.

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

Installieren Sie nur `@mrksbnc/bamboo-vue`. Das Paket enthält alles, was die Komponenten benötigen.

## Styles hinzufügen {#add-the-styles}

Importieren Sie das Stylesheet einmalig im Einstiegspunkt Ihrer Anwendung:

```ts [main.ts]
import { createApp } from 'vue';
import App from './App.vue';
import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).mount('#app');
```

`lib.css` enthält die Komponenten-Styles und die Design-Tokens für den hellen und den dunklen Modus. Wenn Sie die Datei nicht importieren, werden die Komponenten ohne Styles gerendert.

### Eigene Basis-Styles beibehalten {#keep-your-own-base-styles}

`lib.css` enthält den Tailwind-CSS-Reset, der die Standard-Styles von Überschriften, Listen und Schaltflächen auf der gesamten Seite entfernt. Die Datei enthält außerdem Utility-Klassen ohne Präfix und verkürzt jede Animation auf der Seite, wenn der Benutzer reduzierte Bewegung bevorzugt.

Wenn Ihre App eigene Basis-Styles hat, importieren Sie stattdessen `components.css`. Die Datei enthält dieselben Tokens und Komponenten-Styles, aber der Reset und die Regeln für reduzierte Bewegung gelten nur für Elemente, die Bamboo rendert:

```ts [main.ts]
import '@mrksbnc/bamboo-vue/components.css';
```

Inhalte, die Sie in Slots übergeben, behalten Ihre eigenen Styles. Legen Sie die Schriftart und die Zeilenhöhe auf `body` fest, da die Komponenten sie erben.

### Bamboo mit Tailwind CSS verwenden {#use-bamboo-with-tailwind-css}

Wenn Ihre App Tailwind CSS v4 verwendet, importieren Sie nach Tailwind zusätzlich `theme.css`. Damit können Sie die Bamboo-Tokens als Utilities wie `bg-bo-card` und `rounded-bo-lg` in Ihrem eigenen Markup verwenden:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

Die Liste der Tokens finden Sie unter [Farbe und Theming](./color-and-theming).

## Komponenten verwenden {#use-the-components}

Importieren Sie jede Komponente dort, wo Sie sie verwenden. Direkte Importe halten Abhängigkeiten sichtbar und ermöglichen es Ihrem Bundler, Komponenten zu entfernen, die Sie nicht verwenden.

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

Um alle Komponenten ohne Import zu verwenden, installieren Sie das Plug-in `BambooVue`:

```ts [main.ts]
import { BambooVue } from '@mrksbnc/bamboo-vue';
import { createApp } from 'vue';
import App from './App.vue';
import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).use(BambooVue).mount('#app');
```

Das Plug-in registriert jede `Bo*`-Komponente und stellt den gemeinsamen Zustand bereit, den `useToast`, `useDrawer` und `useModal` verwenden. Es fügt keinen Router hinzu und ändert nicht die Styles Ihrer Anwendung.

### Nur die verwendeten Icons ausliefern {#ship-only-the-icons-you-use}

Der Haupteinstiegspunkt enthält alle Icons, sodass jeder Icon-Name ohne Einrichtung funktioniert. Die Icons machen den größten Teil seiner Größe aus. Wenn Sie nur einige davon verwenden, importieren Sie die Komponenten stattdessen aus dem Einstiegspunkt `slim`, und registrieren Sie die Icons, die Sie benötigen:

```ts [main.ts]
import { iconDownload, iconSettings } from '@mrksbnc/bamboo-vue/icons';
import { registerIcons } from '@mrksbnc/bamboo-vue/slim';

registerIcons({ download: iconDownload, settings: iconSettings });
```

Der Einstiegspunkt `slim` hat dieselben Exporte wie der Haupteinstiegspunkt. Die Icons, die die Komponenten selbst rendern, zum Beispiel das Chevron eines Select, sind immer verfügbar. Ein Icon, das Sie nicht registriert haben, rendert nichts.

Importieren Sie nur aus einem Einstiegspunkt. Jeder Einstiegspunkt hat seinen eigenen Plug-in-Zustand und seine eigenen Icons. Eine Komponente aus dem einen sieht also nicht, was Sie im anderen registriert haben.

## Ein erstes Formular erstellen {#build-a-first-form}

Verwenden Sie Beschriftungen, ein `form`-Element und eine ausdrückliche Senden-Schaltfläche. Wenn Sie `label` und `error` setzen, verknüpft Bamboo sie für assistive Technologien mit dem nativen Steuerelement.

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

Verwenden Sie `useToast`, um von einer beliebigen Stelle Ihrer App eine Benachrichtigung anzuzeigen. Binden Sie für jede verwendete Position einen `bo-toast-viewport` ein, normalerweise in der Anwendungshülle:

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

Bamboo wechselt zu seinen dunklen Tokens, wenn ein Vorfahrenelement die Klasse `dark` hat. In der Regel setzen Sie die Klasse auf das `html`-Element:

```ts
document.documentElement.classList.toggle('dark', prefersDarkMode);
```

Um ein kurzes Aufblitzen des falschen Themes zu vermeiden, setzen Sie die Klasse vor der ersten Darstellung, zum Beispiel in einem Inline-Skript in `index.html`. Weitere Informationen finden Sie unter [Farbe und Theming](./color-and-theming).

## Fehlerbehebung {#troubleshooting}

### Komponenten werden ohne Styles gerendert {#components-render-without-styles}

Prüfen Sie, ob Sie `@mrksbnc/bamboo-vue/lib.css` einmal importieren, bevor Sie die App mounten.

### Eine Komponente ist nicht registriert {#a-component-isn-t-registered}

Importieren Sie die Komponente direkt, oder installieren Sie das Plug-in `BambooVue`, bevor Sie die App mounten.

### IDs unterscheiden sich zwischen Server und Client {#ids-differ-between-the-server-and-the-client}

Bamboo erzeugt IDs mit `useId` von Vue. Wenn Inhalte in separat gerenderten Bäumen auf dasselbe Element verweisen müssen, übergeben Sie eine explizite `id`.

### Eine Benachrichtigung erscheint doppelt {#a-notification-appears-twice}

Binden Sie für jede `position` nur einen Toast-Viewport ein. Jeder Viewport mit passender Position rendert den Toast.
