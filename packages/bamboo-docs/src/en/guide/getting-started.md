---
title: Getting started
order: 1
description: Install Bamboo, add its styles, and render your first components.
---

# Getting started

Bamboo is a library of typed, accessible Vue 3 components. This page shows you how to install the package, add its styles, and render your first components.

## Requirements

- Vue 3.5 or later.
- Node.js 18 or later.
- A bundler that supports Vue single-file components and CSS imports, such as Vite.

## Configure the registry

Bamboo is published to GitHub Packages, not to the public npm registry. Before you install it, tell your package manager where to find the `@mrksbnc` scope and how to authenticate:

1. Create a GitHub personal access token (classic) with the `read:packages` scope.
2. Add an `.npmrc` file to the root of your project:

   ```ini [.npmrc]
   @mrksbnc:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

3. Set the `GITHUB_TOKEN` environment variable to your token. In GitHub Actions, the built-in `GITHUB_TOKEN` works if the workflow has the `packages: read` permission.

Don't commit the token itself. The `${GITHUB_TOKEN}` placeholder is read from the environment when you install.

## Install the package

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

Install only `@mrksbnc/bamboo-vue`. It includes everything the components need.

## Add the styles

Import the stylesheet once, in your application entry point:

```ts [main.ts]
import { createApp } from 'vue';
import App from './App.vue';

import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).mount('#app');
```

`lib.css` contains the component styles and the design tokens for light and dark mode. If you don't import it, the components render without styles.

### Keep your own base styles

`lib.css` includes the Tailwind CSS reset, which removes the default styles of headings, lists, and buttons on the whole page. It also includes unprefixed utility classes, and it shortens every animation on the page if the user prefers reduced motion.

If your app has its own base styles, import `components.css` instead. It contains the same tokens and component styles, but the reset and the reduced motion rules apply only to elements that Bamboo renders:

```ts [main.ts]
import '@mrksbnc/bamboo-vue/components.css';
```

Content that you pass in slots keeps your own styles. Set the font and the line height on `body`, because components inherit them.

### Use Bamboo with Tailwind CSS

If your app uses Tailwind CSS v4, also import `theme.css` after Tailwind. It lets you use the Bamboo tokens as utilities, such as `bg-bo-card` and `rounded-bo-lg`, in your own markup:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

For the list of tokens, see [Color and theming](./color-and-theming).

## Use the components

Import each component where you use it. Direct imports keep dependencies visible and let your bundler remove components that you don't use.

```vue [App.vue]
<template>
	<bo-button @click="count++">Clicked {{ count }} times</bo-button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton } from '@mrksbnc/bamboo-vue';

const count = ref(0);
</script>
```

### Register all components globally

To use every component without importing it, install the `BambooVue` plugin:

```ts [main.ts]
import { createApp } from 'vue';
import { BambooVue } from '@mrksbnc/bamboo-vue';
import App from './App.vue';

import '@mrksbnc/bamboo-vue/lib.css';

createApp(App).use(BambooVue).mount('#app');
```

The plugin registers every `Bo*` component and provides the shared state that `useToast`, `useDrawer`, and `useModal` use. It doesn't add a router or change your application styles.

### Ship only the icons you use

The main entry contains every icon, so that any icon name works without setup. The icons are most of its size. If you use only some of them, import the components from the `slim` entry instead, and register the icons that you need:

```ts [main.ts]
import { registerIcons } from '@mrksbnc/bamboo-vue/slim';
import { iconDownload, iconSettings } from '@mrksbnc/bamboo-vue/icons';

registerIcons({ download: iconDownload, settings: iconSettings });
```

The `slim` entry has the same exports as the main entry. The icons that the components themselves render, such as the chevron of a select, are always available. An icon that you didn't register renders nothing.

Import from one entry only. Each entry has its own plugin state and icons, so a component from one doesn't see what you registered in the other.

## Build a first form

Use labels, a `form` element, and an explicit submit button. When you set `label` and `error`, Bamboo connects them to the native control for assistive technologies.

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
import { ref } from 'vue';
import { BoButton, BoInput } from '@mrksbnc/bamboo-vue';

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

## Show notifications

Use `useToast` to show a notification from anywhere in your app. Mount one `bo-toast-viewport` for each position that you use, usually in the application shell:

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

## Turn on dark mode

Bamboo switches to its dark tokens when an ancestor element has the `dark` class. Usually you put the class on the `html` element:

```ts
document.documentElement.classList.toggle('dark', prefersDarkMode);
```

To avoid a flash of the wrong theme, set the class before the first paint, for example in an inline script in `index.html`. For more information, see [Color and theming](./color-and-theming).

## Troubleshooting

### The install fails with a 401 or 404 error

Your package manager can't read the GitHub Packages registry. Check that `.npmrc` contains the `@mrksbnc:registry` line, that `GITHUB_TOKEN` is set in the shell that runs the install, and that the token has the `read:packages` scope.

### Components render without styles

Check that you import `@mrksbnc/bamboo-vue/lib.css` once, before you mount the app.

### A component isn't registered

Import the component directly, or install the `BambooVue` plugin before you mount the app.

### IDs differ between the server and the client

Bamboo generates IDs with Vue's `useId`. If content in separately rendered trees must reference the same element, pass an explicit `id`.

### A notification appears twice

Mount only one toast viewport for each `position`. Every viewport with a matching position renders the toast.
