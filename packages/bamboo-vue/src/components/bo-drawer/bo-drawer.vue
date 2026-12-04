<template>
	<Teleport to="body">
		<Transition name="bo-drawer">
			<div
				v-if="open"
				:data-side="side"
				:class="DRAWER_MANIFEST.styles.wrapper"
				@click.self="onBackdropClick"
			>
				<div
					:class="DRAWER_MANIFEST.styles.backdrop"
					aria-hidden="true"
					data-slot="drawer-backdrop"
					@click="onBackdropClick"
				/>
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
					data-slot="drawer-content"
					:class="panelClasses"
					tabindex="-1"
					ref="panelRef"
				>
					<div
						v-if="side === 'bottom'"
						:class="DRAWER_MANIFEST.styles.handle"
						aria-hidden="true"
						data-slot="drawer-handle"
					/>
					<div
						v-if="title || description || $slots['header']"
						:class="DRAWER_MANIFEST.styles.header"
						data-slot="drawer-header"
					>
						<slot name="header">
							<div :class="DRAWER_MANIFEST.styles.headerContent">
								<h2
									v-if="title"
									:id="titleId"
									:class="DRAWER_MANIFEST.styles.title"
									data-slot="drawer-title"
								>
									{{ title }}
								</h2>
							</div>
						</slot>
						<p
							v-if="description"
							:id="descriptionId"
							:class="DRAWER_MANIFEST.styles.description"
							data-slot="drawer-description"
						>
							{{ description }}
						</p>
					</div>
					<div
						v-if="$slots['default']"
						:class="DRAWER_MANIFEST.styles.body"
						data-slot="drawer-body"
					>
						<slot />
					</div>
					<div
						v-if="$slots['footer']"
						:class="DRAWER_MANIFEST.styles.footer"
						data-slot="drawer-footer"
					>
						<slot name="footer" />
					</div>
					<button
						v-if="showClose"
						type="button"
						:aria-label="closeAriaLabel"
						:class="DRAWER_MANIFEST.styles.close"
						data-slot="drawer-close"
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
import type { BoDrawerProps } from '@workspace/bamboo-core';
import { DRAWER_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId, mergeTwClasses } from '@workspace/bamboo-core';
import { computed, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useOverlay } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<BoDrawerProps>(), {
	id: () => generateComponentId('drawer'),
	dataTestId: () => generateDataTestId('drawer'),
	side: () => DRAWER_MANIFEST.defaults.side,
	size: () => DRAWER_MANIFEST.defaults.size,
	closeOnBackdrop: () => DRAWER_MANIFEST.defaults.closeOnBackdrop,
	closeOnEscape: () => DRAWER_MANIFEST.defaults.closeOnEscape,
	showClose: () => DRAWER_MANIFEST.defaults.showClose,
	closeAriaLabel: () => DRAWER_MANIFEST.defaults.closeAriaLabel,
	role: () => DRAWER_MANIFEST.defaults.role,
});

const open = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{
	(event: 'close'): void;
}>();
defineSlots<{ header?: () => unknown; footer?: () => unknown; default?: () => unknown }>();

const panelRef = useTemplateRef<HTMLElement>('panelRef');
const titleId = computed(() => {
	return `${props.id}-title`;
});
const descriptionId = computed(() => {
	return `${props.id}-description`;
});
const side = computed(() => {
	return props.side || DRAWER_MANIFEST.defaults.side;
});
const panelClasses = computed(() => {
	return mergeTwClasses(
		DRAWER_MANIFEST.styles.panel.base,
		DRAWER_MANIFEST.styles.panel.side[side.value],
		DRAWER_MANIFEST.styles.panel.size[props.size || DRAWER_MANIFEST.defaults.size],
	);
});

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
@import '@workspace/bamboo-core/manifests/drawer.manifest.css';
</style>
