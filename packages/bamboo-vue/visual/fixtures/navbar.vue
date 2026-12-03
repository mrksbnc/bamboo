<template>
	<fixture-row v-for="state in states" :key="state.title" :title="state.title">
		<div
			class="flex h-[28rem] w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950"
		>
			<bo-navbar :open="state.open" class="h-full shrink-0" aria-label="Workspace">
				<template #header>
					<div class="flex items-center gap-2 px-1">
						<bo-avatar label="BM" size="sm" />
						<span class="font-semibold tracking-tight">Bamboo</span>
					</div>
				</template>
				<template #top>
					<span class="text-xs text-neutral-500">Acme Inc.</span>
				</template>
				<template #content>
					<button
						v-for="link in links"
						:key="link"
						type="button"
						class="bo-navbar__link"
						:class="{ 'bo-navbar__link--active': link === 'Projects' }"
					>
						{{ link }}
					</button>
				</template>
				<template #footer>
					<div class="flex items-center gap-2">
						<bo-button kind="outline" size="sm">Sign in</bo-button>
						<bo-button kind="ghost" size="sm">Help</bo-button>
					</div>
				</template>
			</bo-navbar>
			<main class="min-w-0 flex-1 p-6">
				<h3 class="m-0 text-base font-medium">Workspace overview</h3>
				<p class="mt-2 text-sm text-neutral-500">
					The navbar stays in the side rail while page content occupies the remaining space.
				</p>
			</main>
		</div>
	</fixture-row>
	<fixture-row title="regions: header, top, content, middle, actions, bottom">
		<div
			class="flex h-[24rem] w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950"
		>
			<bo-navbar class="h-full shrink-0">
				<template #brand><strong class="text-sm">Workspace</strong></template>
				<template #top><span class="text-xs text-neutral-500">Team switcher</span></template>
				<template #links>
					<a href="#" class="bo-navbar__link bo-navbar__link--active">Dashboard</a>
					<a href="#" class="bo-navbar__link"
						>A very long navigation label that has to wrap or truncate</a
					>
				</template>
				<template #middle
					><span class="px-3 text-xs text-neutral-500">Middle region</span></template
				>
				<template #actions><bo-button size="sm">New project</bo-button></template>
				<template #bottom><span class="text-xs text-neutral-500">Version 1.0</span></template>
			</bo-navbar>
			<main class="min-w-0 flex-1 p-6 text-sm text-neutral-500">Primary content</main>
		</div>
	</fixture-row>
	<fixture-row title="empty navbar">
		<div
			class="flex h-48 w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800"
		>
			<bo-navbar class="h-full shrink-0" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoAvatar, BoButton, BoNavbar } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const links = ['Home', 'Projects', 'Reports', 'Settings'];
const states = [
	{
		title: 'app shell, closed (mobile toggle state is only visible below the md breakpoint)',
		open: false,
	},
	{ title: 'app shell, open', open: true },
];
</script>
