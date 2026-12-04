<template>
	<Teleport to="body">
		<Transition name="bo-dialog">
			<div v-if="open" :class="DIALOG_MANIFEST.styles.backdrop" data-slot="dialog-backdrop" />
		</Transition>
		<Transition name="bo-dialog">
			<div
				v-if="open"
				:data-state="'open'"
				:class="DIALOG_MANIFEST.styles.wrapper"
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
					data-slot="dialog-content"
					:class="panelClasses"
					tabindex="-1"
					ref="panelRef"
				>
					<div v-if="hasHeader" :class="DIALOG_MANIFEST.styles.header" data-slot="dialog-header">
						<slot name="header">
							<div :class="DIALOG_MANIFEST.styles.headerContent">
								<bo-icon
									v-if="dialogIcon"
									:icon="dialogIcon"
									:variant="dialogIconVariant"
									:class="DIALOG_MANIFEST.styles.icon"
								/>
								<h2
									v-if="title"
									:id="titleId"
									:class="DIALOG_MANIFEST.styles.title"
									data-slot="dialog-title"
								>
									{{ title }}
								</h2>
							</div>
						</slot>
						<p
							v-if="description"
							:id="descriptionId"
							:class="DIALOG_MANIFEST.styles.description"
							data-slot="dialog-description"
						>
							{{ description }}
						</p>
					</div>

					<div
						v-if="$slots['default']"
						:class="DIALOG_MANIFEST.styles.body"
						data-slot="dialog-body"
					>
						<slot />
					</div>

					<div
						v-if="$slots['footer']"
						:class="DIALOG_MANIFEST.styles.footer"
						data-slot="dialog-footer"
					>
						<slot name="footer" />
					</div>

					<button
						v-if="showClose"
						type="button"
						:aria-label="closeAriaLabel"
						:class="DIALOG_MANIFEST.styles.close"
						data-slot="dialog-close"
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
	DIALOG_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoDialogVariant,
	type BoIconVariant,
	type BoDialogProps,
	type Icon,
} from '@workspace/bamboo-core';
import { computed, useSlots, useTemplateRef } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useOverlay } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<BoDialogProps>(), {
	id: () => generateComponentId('dialog'),
	dataTestId: () => generateDataTestId('dialog'),
	size: () => DIALOG_MANIFEST.defaults.size,
	variant: () => DIALOG_MANIFEST.defaults.variant,
	closeOnBackdrop: () => DIALOG_MANIFEST.defaults.closeOnBackdrop,
	closeOnEscape: () => DIALOG_MANIFEST.defaults.closeOnEscape,
	showClose: () => DIALOG_MANIFEST.defaults.showClose,
	closeAriaLabel: () => DIALOG_MANIFEST.defaults.closeAriaLabel,
	role: () => DIALOG_MANIFEST.defaults.role,
});

const open = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{
	(event: 'close'): void;
}>();

defineSlots<{
	header?: () => unknown;
	footer?: () => unknown;
	default?: () => unknown;
}>();

const slots = useSlots();
const panelRef = useTemplateRef<HTMLElement>('panelRef');
const dialogIcon = computed<Icon | undefined>(() => {
	const icons: Partial<Record<BoDialogVariant, Icon>> = {
		info: 'alert_circle',
		warning: 'alert_triangle',
		destructive: 'alert_octagon',
	};
	return icons[props.variant || 'default'];
});
const dialogIconVariant = computed<BoIconVariant | undefined>(() => {
	const variants: Partial<Record<BoDialogVariant, BoIconVariant>> = {
		info: 'primary',
		warning: 'warning',
		destructive: 'destructive',
	};
	return variants[props.variant || 'default'];
});
const hasHeader = computed<boolean>(() => {
	return Boolean(slots['header'] || props.title || props.description || dialogIcon.value);
});
const titleId = computed(() => {
	return `${props.id}-title`;
});
const descriptionId = computed(() => {
	return `${props.id}-description`;
});
const panelClasses = computed(() => {
	return mergeTwClasses(
		DIALOG_MANIFEST.styles.panel.base,
		DIALOG_MANIFEST.styles.panel.size[props.size || DIALOG_MANIFEST.defaults.size],
		DIALOG_MANIFEST.styles.panel.variant[props.variant || DIALOG_MANIFEST.defaults.variant],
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
@import '@workspace/bamboo-core/manifests/dialog.manifest.css';
</style>
