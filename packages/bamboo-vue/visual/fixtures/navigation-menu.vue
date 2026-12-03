<template>
	<fixture-row
		title="links, active link, triggers, disabled trigger (closed; cannot be opened without a click)"
	>
		<div class="h-32 w-full">
			<bo-navigation-menu aria-label="Main">
				<bo-navigation-menu-item href="#" label="Home" active />
				<bo-navigation-menu-item href="#" label="Docs" />
				<bo-navigation-menu-trigger label="Products">
					<bo-navigation-menu-item href="#" label="Analytics" />
					<bo-navigation-menu-item href="#" label="Automation" />
				</bo-navigation-menu-trigger>
				<bo-navigation-menu-trigger label="Resources">
					<bo-navigation-menu-item href="#" label="Blog" />
				</bo-navigation-menu-trigger>
				<bo-navigation-menu-trigger label="Enterprise" disabled>
					<bo-navigation-menu-item href="#" label="Contact sales" />
				</bo-navigation-menu-trigger>
			</bo-navigation-menu>
		</div>
	</fixture-row>
	<fixture-row title="item slot content: link with default slot, custom content without href">
		<div class="h-32 w-full">
			<bo-navigation-menu aria-label="Secondary">
				<bo-navigation-menu-item href="#">
					<bo-icon icon="home" size="sm" aria-hidden="true" />
					Dashboard
				</bo-navigation-menu-item>
				<bo-navigation-menu-item
					href="#"
					label="A very long navigation link label that keeps going"
				/>
				<bo-navigation-menu-item>
					<bo-button size="sm" kind="outline">Sign in</bo-button>
				</bo-navigation-menu-item>
			</bo-navigation-menu>
		</div>
	</fixture-row>
	<fixture-row title="content panel (standalone)">
		<div class="w-64 rounded-2xl border border-neutral-200 dark:border-neutral-800">
			<bo-navigation-menu-content>
				<a href="#" class="bo-navigation-menu__link">Analytics</a>
				<a href="#" class="bo-navigation-menu__link">Automation</a>
			</bo-navigation-menu-content>
		</div>
	</fixture-row>
	<fixture-row title="empty menu">
		<div class="h-24 w-full">
			<bo-navigation-menu aria-label="Empty" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import {
	BoButton,
	BoIcon,
	BoNavigationMenu,
	BoNavigationMenuContent,
	BoNavigationMenuItem,
	BoNavigationMenuTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
