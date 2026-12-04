<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		:role="role"
		:data-has-icon="dataHasIcon"
		:aria-labelledby="ariaLabelledBy"
		:aria-describedby="description && !slots['default'] ? descriptionId : undefined"
		:class="classValues"
	>
		<bo-icon
			v-if="showIcon && iconValue"
			:icon="iconValue"
			size="sm"
			:variant="iconVariant"
			aria-hidden="true"
		/>
		<div :class="ALERT_MANIFEST.styles.content">
			<slot>
				<bo-text
					v-if="title"
					:id="titleId"
					variant="inherit"
					font-size="sm"
					font-weight="medium"
					:class="ALERT_MANIFEST.styles.title"
				>
					{{ title }}
				</bo-text>
				<bo-text
					v-if="description"
					:id="descriptionId"
					variant="inherit"
					font-size="sm"
					:class="ALERT_MANIFEST.styles.description"
				>
					{{ description }}
				</bo-text>
			</slot>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	ALERT_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoAlertProps,
	type BoIconVariant,
	type Icon,
} from '@workspace/bamboo-core';
import { computed, useSlots } from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoText } from '#/components/bo-text/index.js';

const props = withDefaults(defineProps<BoAlertProps>(), {
	id: () => generateComponentId('alert'),
	dataTestId: () => generateDataTestId('alert'),
	role: () => ALERT_MANIFEST.defaults.role,
	variant: () => ALERT_MANIFEST.defaults.variant,
	showIcon: () => ALERT_MANIFEST.defaults.showIcon,
});

const slots = useSlots();

const titleId = computed<string>(() => `${props.id}-title`);

const descriptionId = computed<string>(() => `${props.id}-description`);

const iconValue = computed<Icon | null>(() => {
	if (props.icon) {
		return props.icon;
	}

	const map: Record<string, Icon> = {
		primary: 'fa_regular_circle_question',
		success: 'fa_regular_circle_check',
		warning: 'fa_regular_circle_dot',
		destructive: 'fa_regular_circle_xmark',
	};

	return map[props.variant || 'default'] ?? null;
});

const iconVariant = computed<BoIconVariant>(() => {
	const map: Record<string, BoIconVariant> = {
		primary: 'primary',
		success: 'success',
		warning: 'warning',
		destructive: 'destructive',
		default: 'secondary',
	};

	return map[props.variant || 'default'] ?? 'secondary';
});

const classValues = computed<string>(() =>
	mergeTwClasses(
		ALERT_MANIFEST.styles.base,
		ALERT_MANIFEST.styles.variant[props.variant || 'default'],
	),
);

const dataHasIcon = computed<string | undefined>(() => {
	return props.showIcon && iconValue.value ? 'true' : undefined;
});

const ariaLabelledBy = computed<string | undefined>(() => {
	return props.title && !slots['default'] ? titleId.value : undefined;
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/alert.manifest.css';
</style>
