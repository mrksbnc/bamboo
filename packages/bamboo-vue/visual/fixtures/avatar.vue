<template>
	<fixture-row
		v-for="kind in kinds"
		:key="kind"
		:title="`kind: ${kind} (initials, every variant)`"
		class="items-center"
	>
		<bo-avatar
			v-for="variant in variants"
			:key="variant"
			:kind="kind"
			:variant="variant"
			label="Jane Doe"
		/>
		<bo-avatar :kind="kind" :src="avatarUrl" alt="Jane Doe" />
	</fixture-row>
	<fixture-row title="sizes: initials, image, fallback" class="items-center">
		<bo-avatar v-for="size in sizes" :key="`label-${size}`" :size="size" label="BM" />
		<bo-avatar
			v-for="size in sizes"
			:key="`image-${size}`"
			:size="size"
			:src="avatarUrl"
			alt="Jane Doe"
		/>
		<bo-avatar v-for="size in sizes" :key="`fallback-${size}`" :size="size" />
	</fixture-row>
	<fixture-row
		title="content: image, initials, one letter, long label truncated to two, fallback (no src, no label)"
		class="items-center"
	>
		<bo-avatar :src="avatarUrl" alt="Jane Doe" kind="circle" />
		<bo-avatar label="jd" kind="circle" />
		<bo-avatar label="A" kind="circle" />
		<bo-avatar label="Alexandria Montgomery-Smith" kind="circle" />
		<bo-avatar kind="circle" />
		<bo-avatar label="" kind="circle" />
	</fixture-row>
	<fixture-row title="indicator status (top-right)" class="items-center">
		<bo-avatar
			v-for="status in statuses"
			:key="status"
			kind="circle"
			label="JD"
			:indicator-kind="status"
			:aria-label="`Status ${status}`"
		/>
	</fixture-row>
	<fixture-row title="indicator positions and sizes" class="items-center">
		<bo-avatar
			v-for="position in positions"
			:key="position"
			kind="circle"
			:src="avatarUrl"
			alt="Jane Doe"
			indicator-kind="online"
			:indicator-position="position"
		/>
		<bo-avatar
			v-for="size in sizes"
			:key="`indicator-${size}`"
			:size="size"
			label="JD"
			indicator-kind="busy"
		/>
	</fixture-row>
	<fixture-row title="custom colors" class="items-center">
		<bo-avatar label="CC" custom-color="#7c3aed" custom-text-color="#ffffff" />
		<bo-avatar label="CC" kind="outline" custom-color="#7c3aed" />
		<bo-avatar
			label="CC"
			kind="outline-circle"
			custom-color="#0891b2"
			custom-text-color="#0f172a"
		/>
	</fixture-row>
	<fixture-row title="group with a count" class="items-center">
		<bo-avatar-group v-for="size in sizes" :key="`group-${size}`" aria-label="Members">
			<bo-avatar :size="size" :src="avatarUrl" alt="Jane Doe" />
			<bo-avatar :size="size" label="JD" />
			<bo-avatar :size="size" label="BM" variant="primary" />
			<bo-avatar-group-count :size="size">+3</bo-avatar-group-count>
		</bo-avatar-group>
	</fixture-row>
</template>

<script setup lang="ts">
import type {
	BoAvatarIndicatorKind,
	BoAvatarIndicatorPosition,
	BoAvatarKind,
	BoAvatarSize,
	BoAvatarVariant,
} from '@workspace/bamboo-core';
import avatarUrl from '../../src/components/bo-avatar/avatar.png';
import { BoAvatar, BoAvatarGroup, BoAvatarGroupCount } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const kinds: BoAvatarKind[] = [
	'default',
	'flat',
	'circle',
	'outline-flat',
	'outline',
	'outline-circle',
];
const variants: BoAvatarVariant[] = [
	'primary',
	'secondary',
	'destructive',
	'warning',
	'success',
	'dark',
];
const sizes: BoAvatarSize[] = ['xs', 'sm', 'default', 'lg', 'xl'];
const statuses: BoAvatarIndicatorKind[] = ['online', 'offline', 'busy', 'away', 'none'];
const positions: BoAvatarIndicatorPosition[] = [
	'top-left',
	'top-right',
	'bottom-left',
	'bottom-right',
];
</script>
