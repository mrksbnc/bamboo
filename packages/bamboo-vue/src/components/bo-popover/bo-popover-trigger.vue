<template>
	<button
		ref="triggerRef"
		v-bind="$attrs"
		:id="context.triggerId.value"
		type="button"
		:class="POPOVER_MANIFEST.styles.trigger"
		:aria-haspopup="'dialog'"
		:aria-expanded="context.open.value ? 'true' : 'false'"
		:aria-controls="context.contentId.value"
		@click="context.open.value = !context.open.value"
	>
		<slot />
	</button>
</template>

<script setup lang="ts">
import { POPOVER_MANIFEST } from '@workspace/bamboo-core';
import { inject, ref, useAttrs, watch } from 'vue';
import { popoverContextKey } from '#/components/bo-popover/keys.js';

defineOptions({ inheritAttrs: false });
const context = inject(popoverContextKey);
if (!context) {
	throw new Error('BoPopoverTrigger must be used inside BoPopover');
}

const attrs = useAttrs();
watch(
	() => attrs['id'],
	(id) => {
		if (typeof id === 'string') {
			context.triggerId.value = id;
		}
	},
	{ immediate: true },
);
const triggerRef = ref<HTMLElement | null>(null);
watch(
	triggerRef,
	(element) => {
		context.triggerRef.value = element;
	},
	{ immediate: true },
);
</script>
