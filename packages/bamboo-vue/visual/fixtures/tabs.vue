<template>
	<fixture-row title="horizontal (second tab active)" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs default-value="h-password">
				<bo-tabs-list aria-label="Account settings">
					<bo-tabs-trigger value="h-account">Account</bo-tabs-trigger>
					<bo-tabs-trigger value="h-password">Password</bo-tabs-trigger>
					<bo-tabs-trigger value="h-notifications">Notifications</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="h-account">Make changes to your account here.</bo-tabs-content>
				<bo-tabs-content value="h-password">Change your password here.</bo-tabs-content>
				<bo-tabs-content value="h-notifications">Manage your notifications.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="first tab selected automatically (no default value)" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs>
				<bo-tabs-list aria-label="Overview">
					<bo-tabs-trigger value="auto-overview">Overview</bo-tabs-trigger>
					<bo-tabs-trigger value="auto-analytics">Analytics</bo-tabs-trigger>
					<bo-tabs-trigger value="auto-reports">Reports</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="auto-overview">Overview panel.</bo-tabs-content>
				<bo-tabs-content value="auto-analytics">Analytics panel.</bo-tabs-content>
				<bo-tabs-content value="auto-reports">Reports panel.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="with a disabled tab" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs v-model="controlled">
				<bo-tabs-list aria-label="Billing">
					<bo-tabs-trigger value="d-plan">Plan</bo-tabs-trigger>
					<bo-tabs-trigger value="d-invoices">Invoices</bo-tabs-trigger>
					<bo-tabs-trigger value="d-usage" disabled>Usage</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="d-plan">Your current plan.</bo-tabs-content>
				<bo-tabs-content value="d-invoices">Past invoices.</bo-tabs-content>
				<bo-tabs-content value="d-usage">Usage details.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="whole tabs disabled" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs default-value="g-one" disabled>
				<bo-tabs-list aria-label="Disabled group">
					<bo-tabs-trigger value="g-one">One</bo-tabs-trigger>
					<bo-tabs-trigger value="g-two">Two</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="g-one">Content one.</bo-tabs-content>
				<bo-tabs-content value="g-two">Content two.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="vertical" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs default-value="v-general" orientation="vertical" class="flex-row gap-4">
				<bo-tabs-list aria-label="Settings sections">
					<bo-tabs-trigger value="v-general">General</bo-tabs-trigger>
					<bo-tabs-trigger value="v-security">Security</bo-tabs-trigger>
					<bo-tabs-trigger value="v-integrations" disabled>Integrations</bo-tabs-trigger>
					<bo-tabs-trigger value="v-advanced">Advanced</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="v-general">General settings panel.</bo-tabs-content>
				<bo-tabs-content value="v-security">Security settings panel.</bo-tabs-content>
				<bo-tabs-content value="v-integrations">Integrations panel.</bo-tabs-content>
				<bo-tabs-content value="v-advanced">Advanced settings panel.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="vertical (no layout classes, as documented)" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs default-value="vd-general" orientation="vertical">
				<bo-tabs-list aria-label="Plain vertical">
					<bo-tabs-trigger value="vd-general">General</bo-tabs-trigger>
					<bo-tabs-trigger value="vd-security">Security</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="vd-general">General settings panel.</bo-tabs-content>
				<bo-tabs-content value="vd-security">Security settings panel.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="many tabs with long labels in a narrow container" class="flex-col">
		<div class="w-80">
			<bo-tabs default-value="l-1">
				<bo-tabs-list aria-label="Long labels">
					<bo-tabs-trigger value="l-1">Organization overview</bo-tabs-trigger>
					<bo-tabs-trigger value="l-2">Members and permissions</bo-tabs-trigger>
					<bo-tabs-trigger value="l-3">Billing history</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="l-1">Overview content.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="line variant, horizontal" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs default-value="lh-first">
				<bo-tabs-list variant="line" aria-label="Line horizontal">
					<bo-tabs-trigger value="lh-first">First</bo-tabs-trigger>
					<bo-tabs-trigger value="lh-second">Second</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="lh-first">First panel.</bo-tabs-content>
				<bo-tabs-content value="lh-second">Second panel.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
	<fixture-row title="line variant, vertical" class="flex-col">
		<div class="w-[480px]">
			<bo-tabs default-value="lv-first" orientation="vertical">
				<bo-tabs-list variant="line" aria-label="Line vertical">
					<bo-tabs-trigger value="lv-first">First</bo-tabs-trigger>
					<bo-tabs-trigger value="lv-second">Second</bo-tabs-trigger>
				</bo-tabs-list>
				<bo-tabs-content value="lv-first">First panel.</bo-tabs-content>
				<bo-tabs-content value="lv-second">Second panel.</bo-tabs-content>
			</bo-tabs>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoTabs, BoTabsContent, BoTabsList, BoTabsTrigger } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const controlled = ref('d-invoices');
</script>
