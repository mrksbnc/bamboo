<template>
	<Teleport to="body">
		<Transition name="bo-sheet">
			<div
				v-if="open"
				:class="SHEET_MANIFEST.styles.backdrop"
				data-slot="sheet-backdrop"
				@click.self="onBackdropClick"
			/>
		</Transition>
		<Transition name="bo-sheet">
			<div
				v-if="open"
				:data-side="side"
				:class="SHEET_MANIFEST.styles.wrapper"
				@click.self="onBackdropClick"
			>
				<div
					:id="id"
					:data-testid="dataTestId"
					:role="role"
					:aria-modal="true"
					:aria-label="ariaLabel"
					:aria-labelledby="ariaLabelledBy ?? (title ? titleId : undefined)"
					:aria-describedby="ariaDescribedBy ?? (description ? descriptionId : undefined)"
					:data-state="'open'"
					:data-side="side"
					data-slot="sheet-content"
					:class="panelClasses"
					tabindex="-1"
					ref="panelRef"
				>
					<div
						v-if="title || description || $slots['header']"
						:class="SHEET_MANIFEST.styles.header"
						data-slot="sheet-header"
					>
						<slot name="header">
							<div :class="SHEET_MANIFEST.styles.headerContent">
								<h2
									v-if="title"
									:id="titleId"
									:class="SHEET_MANIFEST.styles.title"
									data-slot="sheet-title"
								>
									{{ title }}
								</h2>
							</div>
						</slot>
						<p
							v-if="description"
							:id="descriptionId"
							:class="SHEET_MANIFEST.styles.description"
							data-slot="sheet-description"
						>
							{{ description }}
						</p>
					</div>
					<div v-if="$slots['default']" :class="SHEET_MANIFEST.styles.body" data-slot="sheet-body">
						<slot />
					</div>
					<div
						v-if="$slots['footer']"
						:class="SHEET_MANIFEST.styles.footer"
						data-slot="sheet-footer"
					>
						<slot name="footer" />
					</div>
					<button
						v-if="showClose"
						type="button"
						:aria-label="closeAriaLabel"
						:class="SHEET_MANIFEST.styles.close"
						data-slot="sheet-close"
						@click="onClose"
					>
						<bo-icon icon="x" />
					</button>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<script setup lang="ts">
import type { BoSheetProps } from '@workspace/bamboo-core';
import { SHEET_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId, mergeTwClasses } from '@workspace/bamboo-core';
import { computed, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useOverlay } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<BoSheetProps>(), {
	id: () => generateComponentId('sheet'),
	dataTestId: () => generateDataTestId('sheet'),
	side: () => SHEET_MANIFEST.defaults.side,
	size: () => SHEET_MANIFEST.defaults.size,
	closeOnBackdrop: () => SHEET_MANIFEST.defaults.closeOnBackdrop,
	closeOnEscape: () => SHEET_MANIFEST.defaults.closeOnEscape,
	showClose: () => SHEET_MANIFEST.defaults.showClose,
	closeAriaLabel: () => SHEET_MANIFEST.defaults.closeAriaLabel,
	role: () => SHEET_MANIFEST.defaults.role,
});

const open = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{ close: [] }>();
defineSlots<{ header?: () => unknown; footer?: () => unknown; default?: () => unknown }>();

const panelRef = useTemplateRef<HTMLElement>('panelRef');
const titleId = computed(() => `${props.id}-title`);
const descriptionId = computed(() => `${props.id}-description`);
const side = computed(() => props.side || SHEET_MANIFEST.defaults.side);
const panelClasses = computed(() =>
	mergeTwClasses(
		SHEET_MANIFEST.styles.panel.base,
		SHEET_MANIFEST.styles.panel.side[side.value],
		SHEET_MANIFEST.styles.panel.size[props.size || SHEET_MANIFEST.defaults.size],
	),
);

function onClose(): void {
	open.value = false;
	emit('close');
}

function onBackdropClick(): void {
	if (props.closeOnBackdrop) {
		onClose();
	}
}

useOverlay({
	open,
	panel: panelRef,
	closeOnEscape: () => props.closeOnEscape,
	onEscape: onClose,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/sheet.manifest.css';
</style>
