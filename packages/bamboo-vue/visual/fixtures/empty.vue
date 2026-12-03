<template>
	<fixture-row title="title, description, media and action">
		<bo-empty title="No projects yet" description="Create a project to get started.">
			<template #media><bo-icon icon="folder" size="lg" /></template>
			<template #action><bo-button>Create project</bo-button></template>
		</bo-empty>
	</fixture-row>
	<fixture-row title="title only">
		<bo-empty title="No results" />
	</fixture-row>
	<fixture-row title="description only, with two actions">
		<bo-empty description="You have no notifications.">
			<template #action>
				<bo-button kind="outline">Refresh</bo-button>
				<bo-button kind="ghost">Settings</bo-button>
			</template>
		</bo-empty>
	</fixture-row>
	<fixture-row title="custom default slot">
		<bo-empty>
			<template #media><bo-icon icon="search" size="xl" /></template>
			<strong>Nothing matches this filter.</strong>
			<p>Try a broader search.</p>
			<template #action><bo-button kind="outline">Clear filters</bo-button></template>
		</bo-empty>
	</fixture-row>
	<fixture-row title="side by side in a fixed-height grid">
		<div class="grid h-64 w-full grid-cols-2 gap-4">
			<bo-empty title="No invoices" description="Invoices appear here once you bill a customer.">
				<template #media><bo-icon icon="file_text" size="lg" /></template>
			</bo-empty>
			<bo-empty title="No members" description="Invite people to collaborate.">
				<template #media><bo-icon icon="users" size="lg" /></template>
				<template #action><bo-button size="sm">Invite</bo-button></template>
			</bo-empty>
		</div>
	</fixture-row>
	<fixture-row title="long title and description">
		<bo-empty
			title="There are no archived conversations in this workspace for the selected time range"
			description="Archived conversations are kept for twelve months. Change the date range, pick a different workspace, or ask an administrator to restore the conversations you are looking for."
		>
			<template #media><bo-icon icon="archive" size="lg" /></template>
		</bo-empty>
	</fixture-row>
	<fixture-row title="empty (no props, no slots)">
		<bo-empty />
	</fixture-row>
	<fixture-row title="icon media">
		<bo-empty
			media-variant="icon"
			title="No projects yet"
			description="Create a project to get started."
		>
			<template #media><bo-icon icon="folder" /></template>
			<template #action><bo-button>Create project</bo-button></template>
		</bo-empty>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoButton, BoEmpty, BoIcon } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
