<template>
	<fixture-row
		title="app shell: header, groups, icons, active item, sub menu, badges, actions, footer, inset"
	>
		<bo-sidebar-provider v-model:collapsed="expanded" :class="shell" class="h-[640px]">
			<bo-sidebar collapsible aria-label="Workspace">
				<bo-sidebar-header>
					<bo-sidebar-menu>
						<bo-sidebar-menu-button icon="command" label="Acme Inc.">
							<span class="ms-auto text-xs text-neutral-500">Enterprise</span>
						</bo-sidebar-menu-button>
					</bo-sidebar-menu>
				</bo-sidebar-header>
				<bo-sidebar-content>
					<bo-sidebar-group label="Platform">
						<bo-sidebar-menu>
							<bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
							<bo-sidebar-menu-item href="#" icon="inbox" label="Inbox">
								<bo-sidebar-menu-badge>24</bo-sidebar-menu-badge>
							</bo-sidebar-menu-item>
							<bo-sidebar-menu-item href="#" icon="folder" label="Projects">
								<bo-sidebar-menu-badge>3</bo-sidebar-menu-badge>
							</bo-sidebar-menu-item>
							<bo-sidebar-menu-sub>
								<bo-sidebar-menu-sub-item href="#" label="Design system" active />
								<bo-sidebar-menu-sub-item href="#" label="Marketing site" />
								<bo-sidebar-menu-sub-item href="#" label="Archived app" disabled />
								<bo-sidebar-menu-sub-item>
									<bo-sidebar-menu-sub-button icon="plus" label="New project" />
								</bo-sidebar-menu-sub-item>
							</bo-sidebar-menu-sub>
							<bo-sidebar-menu-item href="#" icon="calendar" label="Calendar" />
							<bo-sidebar-menu-item href="#" icon="bar_chart_2" label="Reports" disabled />
						</bo-sidebar-menu>
					</bo-sidebar-group>
					<bo-sidebar-group label="Favourites">
						<template #action>
							<bo-sidebar-group-action icon="plus" label="Add favourite" />
						</template>
						<bo-sidebar-menu>
							<bo-sidebar-menu-button
								icon="star"
								label="Quarterly planning for the platform and infrastructure teams"
							>
								<template #action>
									<bo-sidebar-menu-action icon="more_horizontal" label="More" />
								</template>
							</bo-sidebar-menu-button>
							<bo-sidebar-menu-button icon="star" label="Hiring pipeline" />
						</bo-sidebar-menu>
					</bo-sidebar-group>
					<bo-sidebar-group v-model:open="helpOpen" label="Help (collapsed group)" collapsible>
						<bo-sidebar-menu>
							<bo-sidebar-menu-item href="#" icon="life_buoy" label="Support" />
						</bo-sidebar-menu>
					</bo-sidebar-group>
				</bo-sidebar-content>
				<bo-sidebar-footer>
					<bo-sidebar-menu>
						<bo-sidebar-menu-button icon="user" label="Bence Markus">
							<bo-icon icon="chevrons_up" size="sm" class="ms-auto" aria-hidden="true" />
						</bo-sidebar-menu-button>
					</bo-sidebar-menu>
				</bo-sidebar-footer>
				<bo-sidebar-rail />
			</bo-sidebar>
			<bo-sidebar-inset class="min-w-0 flex-1">
				<header
					class="flex h-14 items-center gap-2 border-b border-neutral-200 dark:border-neutral-800"
				>
					<bo-sidebar-trigger />
					<span class="text-sm text-neutral-500">Projects / Design system</span>
				</header>
				<div class="grid grid-cols-3 gap-4 py-6">
					<div v-for="n in 3" :key="n" :class="placeholder" class="h-28" />
					<div :class="placeholder" class="col-span-3 h-56" />
				</div>
			</bo-sidebar-inset>
		</bo-sidebar-provider>
	</fixture-row>
	<fixture-row title="collapsed (v-model:collapsed = true)">
		<bo-sidebar-provider v-model:collapsed="collapsed" :class="shell" class="h-60">
			<bo-sidebar collapsible aria-label="Collapsed">
				<bo-sidebar-content>
					<bo-sidebar-menu>
						<bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
						<bo-sidebar-menu-item href="#" icon="inbox" label="Inbox" />
					</bo-sidebar-menu>
				</bo-sidebar-content>
			</bo-sidebar>
			<bo-sidebar-inset class="min-w-0 flex-1">
				<header
					class="flex h-14 items-center gap-2 border-b border-neutral-200 dark:border-neutral-800"
				>
					<bo-sidebar-trigger />
					<span class="text-sm text-neutral-500">Dashboard</span>
				</header>
				<div :class="placeholder" class="mt-6 h-28" />
			</bo-sidebar-inset>
		</bo-sidebar-provider>
	</fixture-row>
	<fixture-row title="side right, custom width 12rem">
		<div :class="shell" class="h-60">
			<bo-sidebar-inset class="min-w-0 flex-1">
				<div :class="placeholder" class="mt-6 h-40" />
			</bo-sidebar-inset>
			<bo-sidebar side="right" width="12rem" aria-label="Inspector">
				<bo-sidebar-content>
					<bo-sidebar-group label="Inspector">
						<bo-sidebar-menu>
							<bo-sidebar-menu-button icon="layers" label="Layers" active />
							<bo-sidebar-menu-button icon="sliders" label="Properties" />
							<bo-sidebar-menu-button icon="trash_2" label="Delete" disabled />
						</bo-sidebar-menu>
					</bo-sidebar-group>
				</bo-sidebar-content>
			</bo-sidebar>
		</div>
	</fixture-row>
	<fixture-row title="side top">
		<div :class="shell" class="h-48 flex-col">
			<bo-sidebar side="top" aria-label="Top navigation">
				<bo-sidebar-header>
					<strong class="text-sm">Acme</strong>
				</bo-sidebar-header>
				<bo-sidebar-menu>
					<bo-sidebar-menu-item href="#" label="Overview" active />
					<bo-sidebar-menu-item href="#" label="Customers" />
				</bo-sidebar-menu>
			</bo-sidebar>
			<bo-sidebar-inset class="min-w-0 flex-1">
				<div :class="placeholder" class="mt-6 h-20" />
			</bo-sidebar-inset>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoIcon,
	BoSidebar,
	BoSidebarContent,
	BoSidebarFooter,
	BoSidebarGroup,
	BoSidebarGroupAction,
	BoSidebarHeader,
	BoSidebarInset,
	BoSidebarMenu,
	BoSidebarMenuAction,
	BoSidebarMenuBadge,
	BoSidebarMenuButton,
	BoSidebarMenuItem,
	BoSidebarMenuSub,
	BoSidebarMenuSubButton,
	BoSidebarMenuSubItem,
	BoSidebarProvider,
	BoSidebarRail,
	BoSidebarTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const expanded = ref(false);
const collapsed = ref(true);
const helpOpen = ref(false);
const shell =
	'flex w-full overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950';
const placeholder = 'rounded-xl bg-neutral-100 dark:bg-neutral-900';
</script>
