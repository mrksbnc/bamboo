<template>
	<fixture-row title="default separator, links and current page">
		<bo-breadcrumb :items="items" />
	</fixture-row>
	<fixture-row title="with icons">
		<bo-breadcrumb :items="iconItems" />
	</fixture-row>
	<fixture-row title="custom separators" class="flex-col">
		<bo-breadcrumb :items="items" separator="›" />
		<bo-breadcrumb :items="items" separator="→" />
		<bo-breadcrumb :items="items" separator="•" />
	</fixture-row>
	<fixture-row title="items without href (plain text), single item, empty">
		<bo-breadcrumb :items="plainItems" />
		<bo-breadcrumb :items="[{ label: 'Home', href: '/' }]" />
		<bo-breadcrumb :items="[]" aria-label="Empty breadcrumb" />
	</fixture-row>
	<fixture-row title="long trail in a narrow container">
		<div class="w-80">
			<bo-breadcrumb :items="longItems" />
		</div>
	</fixture-row>
	<fixture-row title="collapsed items">
		<bo-breadcrumb :items="longItems" :max-items="3" />
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoBreadcrumbItem } from '@workspace/bamboo-core';
import { BoBreadcrumb } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const items: BoBreadcrumbItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Components', href: '/components' },
	{ label: 'Breadcrumb' },
];
const iconItems: BoBreadcrumbItem[] = [
	{ label: 'Home', href: '/', icon: 'home' },
	{ label: 'Projects', href: '/projects', icon: 'folder' },
	{ label: 'Settings', icon: 'settings' },
];
const plainItems: BoBreadcrumbItem[] = [
	{ label: 'Workspace' },
	{ label: 'Reports' },
	{ label: 'March' },
];
const longItems: BoBreadcrumbItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Organisation settings', href: '/org' },
	{ label: 'Billing and invoices', href: '/org/billing' },
	{ label: 'Invoice 2026-03 for the platform engineering team' },
];
</script>
