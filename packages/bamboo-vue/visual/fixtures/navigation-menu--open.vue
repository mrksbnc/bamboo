<template>
	<fixture-row title="open panel with links and an active link">
		<div ref="menu" class="h-56 w-full">
			<bo-navigation-menu aria-label="Main">
				<bo-navigation-menu-item href="#" label="Home" />
				<bo-navigation-menu-trigger label="Products">
					<bo-navigation-menu-content>
						<a href="#" class="bo-navigation-menu__link" aria-current="page" data-active="true"
							>Analytics</a
						>
						<a href="#" class="bo-navigation-menu__link">Automation</a>
						<a href="#" class="bo-navigation-menu__link">Integrations</a>
					</bo-navigation-menu-content>
				</bo-navigation-menu-trigger>
				<bo-navigation-menu-trigger label="Resources">
					<bo-navigation-menu-item href="#" label="Blog" />
				</bo-navigation-menu-trigger>
			</bo-navigation-menu>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue';
import {
	BoNavigationMenu,
	BoNavigationMenuContent,
	BoNavigationMenuItem,
	BoNavigationMenuTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const menu = useTemplateRef<HTMLElement>('menu');

// The menu has no prop that opens a panel.
onMounted(() => {
	menu.value?.querySelector<HTMLElement>('[data-slot="navigation-menu-trigger"]')?.click();
});
</script>
