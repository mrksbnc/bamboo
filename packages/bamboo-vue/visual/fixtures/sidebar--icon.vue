<template>
	<fixture-row title="collapsed to icons: header, groups, badge, action, sub menu, footer, rail">
		<bo-sidebar-provider collapsed :class="shell" class="h-[480px]">
			<bo-sidebar collapsible collapse-mode="icon" aria-label="Workspace">
				<bo-sidebar-header>
					<bo-sidebar-menu>
						<bo-sidebar-menu-button icon="command" label="Acme Inc.">
							<bo-icon icon="chevrons_up" size="sm" class="ms-auto" aria-hidden="true" />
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
								<template #action>
									<bo-sidebar-menu-action icon="more_horizontal" label="More" />
								</template>
							</bo-sidebar-menu-item>
							<bo-sidebar-menu-sub>
								<bo-sidebar-menu-sub-item href="#" label="Design system" />
							</bo-sidebar-menu-sub>
						</bo-sidebar-menu>
					</bo-sidebar-group>
					<bo-sidebar-group label="Favourites" collapsible>
						<bo-sidebar-menu>
							<bo-sidebar-menu-button icon="star" label="Hiring pipeline" />
						</bo-sidebar-menu>
					</bo-sidebar-group>
				</bo-sidebar-content>
				<bo-sidebar-footer>
					<bo-sidebar-menu>
						<bo-sidebar-menu-button icon="user" label="Account" />
					</bo-sidebar-menu>
				</bo-sidebar-footer>
				<bo-sidebar-rail />
			</bo-sidebar>
			<bo-sidebar-inset class="min-w-0 flex-1 p-4"><bo-sidebar-trigger /></bo-sidebar-inset>
		</bo-sidebar-provider>
	</fixture-row>
	<fixture-row title="collapsed to icons on the right, menu without a group">
		<bo-sidebar-provider collapsed :class="shell" class="h-40">
			<bo-sidebar-inset class="min-w-0 flex-1 p-4"><bo-sidebar-trigger /></bo-sidebar-inset>
			<bo-sidebar side="right" collapsible collapse-mode="icon" aria-label="Inspector">
				<bo-sidebar-content>
					<bo-sidebar-menu>
						<bo-sidebar-menu-button icon="layers" label="Layers" active />
						<bo-sidebar-menu-button icon="sliders" label="Properties" />
					</bo-sidebar-menu>
				</bo-sidebar-content>
			</bo-sidebar>
		</bo-sidebar-provider>
	</fixture-row>
</template>

<script setup lang="ts">
import {
	BoIcon,
	BoSidebar,
	BoSidebarContent,
	BoSidebarFooter,
	BoSidebarGroup,
	BoSidebarHeader,
	BoSidebarInset,
	BoSidebarMenu,
	BoSidebarMenuAction,
	BoSidebarMenuBadge,
	BoSidebarMenuButton,
	BoSidebarMenuItem,
	BoSidebarMenuSub,
	BoSidebarMenuSubItem,
	BoSidebarProvider,
	BoSidebarRail,
	BoSidebarTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const shell =
	'flex w-full overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950';
</script>
