<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="item"
		:data-variant="variant"
		:data-size="size"
		:role="role ?? (inGroup ? 'listitem' : undefined)"
		:aria-label="ariaLabel"
		:class="itemClasses"
	>
		<div v-if="$slots['header']" data-slot="item-header" :class="ITEM_MANIFEST.styles.header">
			<slot name="header" />
		</div>

		<div v-if="$slots['media']" data-slot="item-media" :class="mediaClasses">
			<slot name="media" />
		</div>

		<div
			v-if="title || description || $slots['title'] || $slots['default']"
			data-slot="item-content"
			:class="ITEM_MANIFEST.styles.content"
		>
			<div
				v-if="title || $slots['title']"
				data-slot="item-title"
				:class="ITEM_MANIFEST.styles.title"
			>
				<a v-if="href" :href="href" :class="ITEM_MANIFEST.styles.link">
					<slot name="title">{{ title }}</slot>
				</a>
				<slot v-else name="title">{{ title }}</slot>
			</div>
			<slot>
				<p
					v-if="description"
					data-slot="item-description"
					:class="ITEM_MANIFEST.styles.description"
				>
					{{ description }}
				</p>
			</slot>
		</div>

		<div v-if="$slots['actions']" data-slot="item-actions" :class="ITEM_MANIFEST.styles.actions">
			<slot name="actions" />
		</div>

		<div v-if="$slots['footer']" data-slot="item-footer" :class="ITEM_MANIFEST.styles.footer">
			<slot name="footer" />
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	generateComponentId,
	generateDataTestId,
	ITEM_MANIFEST,
	mergeTwClasses,
	type BoItemProps,
} from '@workspace/bamboo-core';
import { computed, inject } from 'vue';
import { itemGroupKey } from '#/components/bo-item/keys.js';

const props = withDefaults(defineProps<BoItemProps>(), {
	id: () => generateComponentId('item'),
	dataTestId: () => generateDataTestId('item'),
	variant: () => ITEM_MANIFEST.defaults.variant,
	size: () => ITEM_MANIFEST.defaults.size,
	mediaVariant: () => ITEM_MANIFEST.defaults.mediaVariant,
});

defineSlots<{
	header?: () => unknown;
	media?: () => unknown;
	title?: () => unknown;
	default?: () => unknown;
	actions?: () => unknown;
	footer?: () => unknown;
}>();

const inGroup = inject(itemGroupKey, false);

const itemClasses = computed<string>(() => {
	return mergeTwClasses(
		ITEM_MANIFEST.styles.base,
		ITEM_MANIFEST.styles.variant[props.variant],
		ITEM_MANIFEST.styles.size[props.size],
	);
});

const mediaClasses = computed<string>(() => {
	return mergeTwClasses(
		ITEM_MANIFEST.styles.media,
		ITEM_MANIFEST.styles.mediaVariant[props.mediaVariant],
	);
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/item.manifest.css';
</style>
