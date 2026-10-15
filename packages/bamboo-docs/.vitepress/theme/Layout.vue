<script setup lang="ts">
import { inBrowser, useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { watchEffect } from 'vue';
import LandingHome from './LandingHome.vue';

const { lang, frontmatter } = useData();

watchEffect(() => {
	if (inBrowser && typeof document !== 'undefined') {
		document.cookie = `nf_lang=${lang.value}; expires=Mon, 1 Jan 2035 00:00:00 UTC; path=/`;
	}
});
</script>

<template>
	<DefaultTheme.Layout>
		<template #home-hero-before>
			<LandingHome v-if="frontmatter.layout === 'home'" />
		</template>
	</DefaultTheme.Layout>
</template>
