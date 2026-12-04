<template>
	<Teleport to="body">
		<Transition name="bo-alert-dialog">
			<div
				v-if="open"
				:class="ALERT_DIALOG_MANIFEST.styles.backdrop"
				data-slot="alert-dialog-backdrop"
			/>
		</Transition>
		<Transition name="bo-alert-dialog">
			<div v-if="open" :class="ALERT_DIALOG_MANIFEST.styles.wrapper">
				<div
					:id="id"
					:data-testid="dataTestId"
					:data-state="'open'"
					:data-size="size"
					:role="role"
					:aria-modal="true"
					:aria-label="ariaLabel"
					:aria-labelledby="ariaLabelledBy ?? (title ? titleId : undefined)"
					:aria-describedby="ariaDescribedBy ?? (description ? descriptionId : undefined)"
					data-slot="alert-dialog-content"
					:class="panelClasses"
					tabindex="-1"
					ref="panelRef"
				>
					<div :class="ALERT_DIALOG_MANIFEST.styles.header" data-slot="alert-dialog-header">
						<div
							v-if="$slots['media']"
							:class="ALERT_DIALOG_MANIFEST.styles.media"
							data-slot="alert-dialog-media"
						>
							<slot name="media" />
						</div>
						<h2
							v-if="title"
							:id="titleId"
							:class="ALERT_DIALOG_MANIFEST.styles.title"
							data-slot="alert-dialog-title"
						>
							{{ title }}
						</h2>
						<p
							v-if="description"
							:id="descriptionId"
							:class="ALERT_DIALOG_MANIFEST.styles.description"
							data-slot="alert-dialog-description"
						>
							{{ description }}
						</p>
						<slot name="header" />
					</div>

					<div
						v-if="$slots['default']"
						:class="ALERT_DIALOG_MANIFEST.styles.body"
						data-slot="alert-dialog-body"
					>
						<slot />
					</div>

					<div :class="ALERT_DIALOG_MANIFEST.styles.footer" data-slot="alert-dialog-footer">
						<bo-button v-if="showCancel" kind="outline" @click="onCancel">
							{{ cancelText }}
						</bo-button>
						<bo-button
							:variant="variant === 'destructive' ? 'destructive' : 'primary'"
							@click="onConfirm"
						>
							{{ confirmText }}
						</bo-button>
					</div>

					<button
						v-if="showClose"
						type="button"
						:aria-label="closeAriaLabel"
						:class="ALERT_DIALOG_MANIFEST.styles.close"
						data-slot="alert-dialog-close"
						@click="onCancel"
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
	ALERT_DIALOG_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoAlertDialogProps,
} from '@workspace/bamboo-core';
import { computed, useTemplateRef } from 'vue';
import { BoButton } from '#/components/bo-button/index.js';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useOverlay } from '#/composables/internal/use-overlay.js';

const props = withDefaults(defineProps<BoAlertDialogProps>(), {
	id: () => generateComponentId('alert-dialog'),
	dataTestId: () => generateDataTestId('alert-dialog'),
	confirmText: () => ALERT_DIALOG_MANIFEST.defaults.confirmText,
	cancelText: () => ALERT_DIALOG_MANIFEST.defaults.cancelText,
	showCancel: () => ALERT_DIALOG_MANIFEST.defaults.showCancel,
	variant: () => ALERT_DIALOG_MANIFEST.defaults.variant,
	size: () => ALERT_DIALOG_MANIFEST.defaults.size,
	closeOnEscape: () => ALERT_DIALOG_MANIFEST.defaults.closeOnEscape,
	showClose: () => ALERT_DIALOG_MANIFEST.defaults.showClose,
	closeAriaLabel: () => ALERT_DIALOG_MANIFEST.defaults.closeAriaLabel,
	role: () => ALERT_DIALOG_MANIFEST.defaults.role,
});

const open = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{ confirm: []; cancel: []; close: [] }>();

defineSlots<{ media?: () => unknown; header?: () => unknown; default?: () => unknown }>();

const panelRef = useTemplateRef<HTMLElement>('panelRef');
const titleId = computed(() => `${props.id}-title`);
const descriptionId = computed(() => `${props.id}-description`);
const panelClasses = computed(() =>
	mergeTwClasses(
		ALERT_DIALOG_MANIFEST.styles.panel,
		ALERT_DIALOG_MANIFEST.styles.size[props.size],
		ALERT_DIALOG_MANIFEST.styles.variant[props.variant || ALERT_DIALOG_MANIFEST.defaults.variant],
	),
);

function close(event: 'confirm' | 'cancel'): void {
	open.value = false;
	if (event === 'confirm') {
		emit('confirm');
	} else {
		emit('cancel');
	}
	emit('close');
}

function onConfirm(): void {
	close('confirm');
}

function onCancel(): void {
	close('cancel');
}

useOverlay({
	open,
	panel: panelRef,
	closeOnEscape: () => props.closeOnEscape,
	onEscape: onCancel,
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/alert-dialog.manifest.css';
</style>
