<template>
	<Teleport to="body">
		<Transition name="bo-modal">
			<div
				v-if="open"
				data-slot="modal-overlay"
				:class="MODAL_MANIFEST.styles.backdrop"
				@click.self="onBackdropClick"
			/>
		</Transition>
		<Transition name="bo-modal">
			<div
				v-if="open"
				data-slot="modal-wrapper"
				:class="MODAL_MANIFEST.styles.wrapper"
				@click.self="onBackdropClick"
			>
				<div
					:id="id"
					:data-testid="dataTestId"
					:role="role"
					:aria-modal="true"
					:aria-label="ariaLabel"
					:aria-labelledby="
						ariaLabel ? undefined : (ariaLabelledBy ?? (title ? titleId : undefined))
					"
					:aria-describedby="ariaDescribedBy ?? descriptionId"
					:data-state="'open'"
					data-slot="modal-content"
					:class="panelClasses"
					tabindex="-1"
					ref="panelRef"
				>
					<div v-if="title || $slots['header']" data-slot="modal-header" :class="headerClasses">
						<div :class="MODAL_MANIFEST.styles.header.content">
							<slot name="header">
								<h2 :id="titleId" :class="MODAL_MANIFEST.styles.header.title">
									{{ title }}
								</h2>
							</slot>
						</div>
					</div>

					<div :id="descriptionId" data-slot="modal-body" :class="MODAL_MANIFEST.styles.body">
						<slot />
					</div>

					<div
						v-if="$slots['footer']"
						data-slot="modal-footer"
						:class="MODAL_MANIFEST.styles.footer"
					>
						<slot name="footer" />
					</div>

					<button
						v-if="showClose"
						type="button"
						data-slot="modal-close"
						:class="MODAL_MANIFEST.styles.close"
						:aria-label="closeAriaLabel"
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
import {
	MODAL_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoModalProps,
} from '@workspace/bamboo-core';
import { computed, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useOverlay } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<BoModalProps>(), {
	id: () => generateComponentId('modal'),
	dataTestId: () => generateDataTestId('modal'),
	size: () => MODAL_MANIFEST.defaults.size,
	closeOnBackdrop: () => MODAL_MANIFEST.defaults.closeOnBackdrop,
	closeOnEscape: () => MODAL_MANIFEST.defaults.closeOnEscape,
	showClose: () => MODAL_MANIFEST.defaults.showClose,
	closeAriaLabel: () => MODAL_MANIFEST.defaults.closeAriaLabel,
	role: () => MODAL_MANIFEST.defaults.role,
});

const emit = defineEmits<{
	(event: 'close'): void;
	(event: 'update:open', value: boolean): void;
}>();

defineSlots<{
	header?: () => unknown;
	footer?: () => unknown;
	default?: () => unknown;
}>();

const panelRef = useTemplateRef<HTMLElement>('panelRef');
const titleId = computed<string>(() => {
	return `${props.id}-title`;
});
const descriptionId = computed<string>(() => {
	return `${props.id}-description`;
});

const panelClasses = computed<string>(() => {
	return mergeTwClasses(
		MODAL_MANIFEST.styles.panel.base,
		MODAL_MANIFEST.styles.panel.size[props.size || MODAL_MANIFEST.defaults.size],
	);
});

const headerClasses = computed<string>(() => {
	return MODAL_MANIFEST.styles.header.base;
});

function onClose(): void {
	emit('update:open', false);
	emit('close');
}

function onBackdropClick(): void {
	if (props.closeOnBackdrop) {
		onClose();
	}
}

useOverlay({
	open: () => props.open,
	panel: panelRef,
	closeOnEscape: () => props.closeOnEscape,
	onEscape: onClose,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/modal.manifest.css';
</style>
