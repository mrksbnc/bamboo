<template>
	<fixture-row title="open sheet on a small screen">
		<bo-sidebar-provider :mobile-breakpoint="100000" class="h-64">
			<bo-sidebar collapsible aria-label="Workspace">
				<bo-sidebar-header>
					<bo-sidebar-menu>
						<bo-sidebar-menu-button icon="command" label="Acme Inc." />
					</bo-sidebar-menu>
				</bo-sidebar-header>
				<bo-sidebar-content>
					<bo-sidebar-group label="Platform">
						<bo-sidebar-menu>
							<bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
							<bo-sidebar-menu-item href="#" icon="inbox" label="Inbox">
								<bo-sidebar-menu-badge>24</bo-sidebar-menu-badge>
							</bo-sidebar-menu-item>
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
			<bo-sidebar-inset class="min-w-0 flex-1 p-4">
				<bo-sidebar-trigger id="sheet-trigger" />
			</bo-sidebar-inset>
		</bo-sidebar-provider>
	</fixture-row>
</template>

<script setup lang="ts">
import { nextTick, onMounted } from 'vue';
import {
	BoSidebar,
	BoSidebarContent,
	BoSidebarFooter,
	BoSidebarGroup,
	BoSidebarHeader,
	BoSidebarInset,
	BoSidebarMenu,
	BoSidebarMenuBadge,
	BoSidebarMenuButton,
	BoSidebarMenuItem,
	BoSidebarProvider,
	BoSidebarRail,
	BoSidebarTrigger,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

// The provider reads the screen size after it mounts, and the sheet opens after that.
onMounted(async () => {
	await nextTick();
	await nextTick();
	document.getElementById('sheet-trigger')?.click();
});
</script>
