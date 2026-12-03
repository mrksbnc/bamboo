<template>
	<main v-if="fixture" class="fixture" :data-fixture="name">
		<component :is="fixture" @vue:mounted="onMounted" />
	</main>
	<nav v-else class="fixture-index">
		<a v-for="item in names" :key="item" :href="`?fixture=${item}`">{{ item }}</a>
	</nav>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

defineProps<{ name: string; names: string[]; fixture?: Component }>();

/** Playwright waits for this attribute before it takes a screenshot. */
function onMounted(): void {
	requestAnimationFrame(() => document.body.setAttribute('data-ready', 'true'));
}
</script>
