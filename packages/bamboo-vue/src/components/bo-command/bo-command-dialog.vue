<template>
	<Teleport to="body">
		<Transition name="bo-dialog">
			<div v-if="open" :class="DIALOG_MANIFEST.styles.backdrop" data-slot="dialog-backdrop" />
		</Transition>
		<Transition name="bo-dialog">
			<div
				v-if="open"
				data-state="open"
				:class="DIALOG_MANIFEST.styles.wrapper"
				@click.self="onBackdropClick"
			>
				<div
					v-bind="$attrs"
					:id="id"
					ref="panelRef"
					:data-testid="dataTestId"
					role="dialog"
					aria-modal="true"
					:aria-label="ariaLabel"
					data-state="open"
					data-slot="command-dialog"
					:class="panelClasses"
					tabindex="-1"
				>
					<bo-command
						:id="`${id}-command`"
						v-model:search="search"
						:filter="filter"
						:should-filter="shouldFilter"
						:loop="loop"
						:aria-label="ariaLabel"
					>
						<template #default="slotProps">
							<slot v-bind="slotProps" />
						</template>
					</bo-command>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<script setup lang="ts">
import {
	COMMAND_MANIFEST,
	DIALOG_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoCommandDialogProps,
} from '@workspace/bamboo-core';
import { useTemplateRef, watch } from 'vue';
import BoCommand from '#/components/bo-command/bo-command.vue';
import { useOverlay } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<Omit<BoCommandDialogProps, 'open' | 'search'>>(), {
	id: () => generateComponentId('command-dialog'),
	dataTestId: () => generateDataTestId('command-dialog'),
	shouldFilter: () => COMMAND_MANIFEST.defaults.shouldFilter,
	loop: () => COMMAND_MANIFEST.defaults.loop,
	ariaLabel: () => COMMAND_MANIFEST.defaults.ariaLabel,
	closeOnBackdrop: () => COMMAND_MANIFEST.defaults.closeOnBackdrop,
	closeOnEscape: () => COMMAND_MANIFEST.defaults.closeOnEscape,
});
defineOptions({ inheritAttrs: false });

const open = defineModel<boolean>('open', { default: false });
const search = defineModel<string>('search', { default: '' });

defineSlots<{ default?: (props: { search: string; visibleCount: number }) => unknown }>();

const panelRef = useTemplateRef<HTMLElement>('panelRef');
const panelClasses = [
	DIALOG_MANIFEST.styles.panel.base,
	DIALOG_MANIFEST.styles.panel.size.default,
	COMMAND_MANIFEST.styles.dialog,
];

function close(): void {
	open.value = false;
}

function onBackdropClick(): void {
	if (props.closeOnBackdrop) {
		close();
	}
}

useOverlay({
	open,
	panel: panelRef,
	closeOnEscape: () => props.closeOnEscape,
	onEscape: close,
});

// Every visit starts with the whole list.
watch(open, (isOpen) => {
	if (isOpen) {
		search.value = '';
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/dialog.manifest.css';
@import '@workspace/bamboo-core/manifests/command.manifest.css';
</style>
