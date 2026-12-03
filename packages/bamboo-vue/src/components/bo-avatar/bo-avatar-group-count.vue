<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="avatar-group-count"
		:data-size="size"
		:role="ariaLabel ? 'img' : undefined"
		:aria-label="ariaLabel"
		:class="[AVATAR_MANIFEST.styles.groupCount, AVATAR_MANIFEST.styles.size[size]]"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	AVATAR_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoAvatarGroupCountProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoAvatarGroupCountProps>(), {
	id: () => generateComponentId('avatar-group-count'),
	dataTestId: () => generateDataTestId('avatar-group-count'),
	size: () => AVATAR_MANIFEST.defaults.size,
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/avatar.manifest.css';
</style>
