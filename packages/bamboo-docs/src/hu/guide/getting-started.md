---
title: Első lépések
order: 1
description: A Bamboo telepítése, a stílusainak hozzáadása és az első komponensek renderelése.
---

# Első lépések

A Bamboo típusos, akadálymentes Vue 3-komponensek könyvtára. Ez az oldal bemutatja, hogyan telepítheti a csomagot, hogyan adhatja hozzá a stílusait, és hogyan renderelheti az első komponenseit.

## Követelmények {#requirements}

- Vue 3.5 vagy újabb.
- Node.js 18 vagy újabb.
- Olyan bundler, amely támogatja a Vue egyfájlos komponenseket és a CSS-importokat, például a Vite.

## A csomag telepítése {#install-the-package}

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

Csak a `@mrksbnc/bamboo-vue` csomagot telepítse. Ez mindent tartalmaz, amire a komponenseknek szükségük van.

## A stílusok hozzáadása {#add-the-styles}

Importálja a stíluslapot egyszer, az alkalmazás belépési pontjában:

```ts [main.ts]
import { createApp } from 'vue';
import App from './App.vue';
import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).mount('#app');
```

A `lib.css` tartalmazza a komponensek stílusait, valamint a világos és sötét mód design tokenjeit. Ha nem importálja, a komponensek stílusok nélkül jelennek meg.

### Saját alapstílusok megtartása {#keep-your-own-base-styles}

A `lib.css` tartalmazza a Tailwind CSS resetet, amely az egész oldalon eltávolítja a címsorok, listák és gombok alapértelmezett stílusait. Előtag nélküli utility osztályokat is tartalmaz, és az oldal minden animációját lerövidíti, ha a felhasználó a csökkentett mozgást részesíti előnyben.

Ha az alkalmazásnak saját alapstílusai vannak, helyette a `components.css` fájlt importálja. Ez ugyanazokat a tokeneket és komponensstílusokat tartalmazza, de a reset és a csökkentett mozgásra vonatkozó szabályok csak a Bamboo által renderelt elemekre vonatkoznak:

```ts [main.ts]
import '@mrksbnc/bamboo-vue/components.css';
```

A slotokban átadott tartalom megtartja a saját stílusait. A betűtípust és a sormagasságot a `body` elemen állítsa be, mert a komponensek ezeket öröklik.

### A Bamboo használata Tailwind CSS-sel {#use-bamboo-with-tailwind-css}

Ha az alkalmazás Tailwind CSS v4-et használ, a Tailwind után importálja a `theme.css` fájlt is. Ezzel a Bamboo tokenjeit utility osztályként, például `bg-bo-card` és `rounded-bo-lg` formában használhatja a saját markupjában:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

A tokenek listáját a [Színek és témázás](./color-and-theming) oldalon találja.

## A komponensek használata {#use-the-components}

Minden komponenst ott importáljon, ahol használja. A közvetlen importok láthatóvá teszik a függőségeket, és lehetővé teszik, hogy a bundler eltávolítsa a nem használt komponenseket.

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

### Az összes komponens globális regisztrálása {#register-all-components-globally}

Ha minden komponenst importálás nélkül szeretne használni, telepítse a `BambooVue` plugint:

```ts [main.ts]
import { BambooVue } from '@mrksbnc/bamboo-vue';
import { createApp } from 'vue';
import App from './App.vue';
import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).use(BambooVue).mount('#app');
```

A plugin regisztrál minden `Bo*` komponenst, és biztosítja a `useToast`, a `useDrawer` és a `useModal` által használt közös állapotot. Nem ad hozzá routert, és nem módosítja az alkalmazás stílusait.

### Csak a használt ikonok szállítása {#ship-only-the-icons-you-use}

A fő belépési pont minden ikont tartalmaz, így bármely ikonnév beállítás nélkül működik. A méretének nagy részét az ikonok teszik ki. Ha csak néhányat használ közülük, a komponenseket inkább a `slim` belépési pontból importálja, és regisztrálja a szükséges ikonokat:

```ts [main.ts]
import { iconDownload, iconSettings } from '@mrksbnc/bamboo-vue/icons';
import { registerIcons } from '@mrksbnc/bamboo-vue/slim';

registerIcons({ download: iconDownload, settings: iconSettings });
```

A `slim` belépési pont ugyanazokat az exportokat tartalmazza, mint a fő belépési pont. A komponensek által renderelt saját ikonok, például a választómező nyila, mindig elérhetők. A nem regisztrált ikon semmit sem renderel.

Csak egy belépési pontból importáljon. Minden belépési pontnak saját pluginállapota és ikonkészlete van, így az egyikből származó komponens nem látja, amit a másikban regisztrált.

## Az első űrlap elkészítése {#build-a-first-form}

Használjon címkéket, `form` elemet és explicit beküldés gombot. Ha beállítja a `label` és az `error` propot, a Bamboo a kisegítő technológiák számára összekapcsolja őket a natív vezérlővel.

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

## Értesítések megjelenítése {#show-notifications}

A `useToast` segítségével az alkalmazás bármely pontjáról megjeleníthet értesítést. Minden használt pozícióhoz csatoljon egy `bo-toast-viewport` komponenst, általában az alkalmazáskeretben:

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

## A sötét mód bekapcsolása {#turn-on-dark-mode}

A Bamboo a sötét tokenekre vált, ha egy szülőelem rendelkezik a `dark` osztállyal. Az osztályt általában a `html` elemre szokás tenni:

```ts
document.documentElement.classList.toggle('dark', prefersDarkMode);
```

A rossz téma felvillanásának elkerülése érdekében az osztályt az első kirajzolás előtt állítsa be, például az `index.html` fájl egy beágyazott szkriptjében. További információ: [Színek és témázás](./color-and-theming).

## Hibaelhárítás {#troubleshooting}

### A komponensek stílusok nélkül jelennek meg {#components-render-without-styles}

Ellenőrizze, hogy egyszer, az alkalmazás csatolása előtt importálja-e a `@mrksbnc/bamboo-vue/lib.css` fájlt.

### Egy komponens nincs regisztrálva {#a-component-isn-t-registered}

Importálja közvetlenül a komponenst, vagy telepítse a `BambooVue` plugint az alkalmazás csatolása előtt.

### Az azonosítók eltérnek a szerveren és a kliensen {#ids-differ-between-the-server-and-the-client}

A Bamboo a Vue `useId` függvényével generál azonosítókat. Ha külön renderelt fákban lévő tartalomnak ugyanarra az elemre kell hivatkoznia, adjon meg explicit `id` értéket.

### Egy értesítés kétszer jelenik meg {#a-notification-appears-twice}

Minden `position` értékhez csak egy toast nézetablakot csatoljon. Minden egyező pozíciójú nézetablak megjeleníti a toast értesítést.
