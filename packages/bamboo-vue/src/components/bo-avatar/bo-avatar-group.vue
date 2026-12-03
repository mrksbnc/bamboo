<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		data-slot="avatar-group"
		:role="role"
		:aria-label="ariaLabel"
		:class="AVATAR_MANIFEST.styles.group"
	>
		<slot />
	</div>
</template>

<script setup lang="ts">
import {
	AVATAR_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoAvatarGroupProps,
} from '@workspace/bamboo-core';

withDefaults(defineProps<BoAvatarGroupProps>(), {
	id: () => generateComponentId('avatar-group'),
	dataTestId: () => generateDataTestId('avatar-group'),
	role: 'group',
});

defineSlots<{ default?: () => unknown }>();
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/avatar.manifest.css';
</style>
