---
layout: home
footer: false
markdownStyles: false

title: Bamboo
description: Eine typisierte Vue-Komponentenbibliothek mit semantischen Design-Tokens, hellem und dunklem Theme und barrierefreien Standardeinstellungen.
---

<LandingHome>

<template #install>

::: code-group

```sh [pnpm]
pnpm add @mrksbnc/bamboo-vue
```

```sh [npm]
npm install @mrksbnc/bamboo-vue
```

```sh [yarn]
yarn add @mrksbnc/bamboo-vue
```

:::

</template>

<template #example>

```vue [NotificationSettings.vue]
<script setup lang="ts">
import { BoButton, BoCard, BoInput, BoSwitch } from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const email = ref('');
const weeklyDigest = ref(true);
</script>

<template>
	<bo-card title="Notifications" description="Choose where updates go.">
		<div class="grid gap-5">
			<bo-input
				v-model="email"
				full-width
				type="email"
				label="Email"
				placeholder="you@example.com"
			/>
			<bo-switch v-model="weeklyDigest" label="Weekly digest" />
		</div>

		<template #footer>
			<bo-button>Save changes</bo-button>
			<bo-button kind="outline" variant="secondary">Cancel</bo-button>
		</template>
	</bo-card>
</template>
```

</template>

<template #theming>

```css [app.css]
@import '@mrksbnc/bamboo-vue/lib.css';

:root {
	--bo-primary: oklch(0.52 0.14 150);
	--bo-radius: 0.375rem;
}
```

</template>

</LandingHome>
