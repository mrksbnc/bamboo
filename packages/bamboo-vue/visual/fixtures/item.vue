<template>
	<fixture-row title="variants">
		<div v-for="variant in variants" :key="variant" class="w-[380px]">
			<bo-item
				:variant="variant"
				title="Two-factor authentication"
				description="Confirm each sign-in with your phone."
			>
				<template #actions><bo-button size="sm" kind="outline">Enable</bo-button></template>
			</bo-item>
		</div>
	</fixture-row>
	<fixture-row title="sizes">
		<div class="w-[380px]">
			<bo-item variant="outline" title="Default size" description="16px of padding." />
		</div>
		<div class="w-[380px]">
			<bo-item variant="outline" size="sm" title="Small size" description="12px above and below." />
		</div>
	</fixture-row>
	<fixture-row title="media: icon, image, default, without description">
		<div class="w-[380px]">
			<bo-item
				variant="outline"
				media-variant="icon"
				title="Security alert"
				description="New sign-in from an unknown device."
			>
				<template #media><bo-icon icon="shield" /></template>
			</bo-item>
		</div>
		<div class="w-[380px]">
			<bo-item
				variant="outline"
				media-variant="image"
				title="Mountain retreat"
				description="Three nights, two guests."
			>
				<template #media><img :src="avatarUrl" alt="" /></template>
			</bo-item>
		</div>
		<div class="w-[380px]">
			<bo-item variant="outline" size="sm" title="Verified profile" href="#profile">
				<template #media><bo-icon icon="check" size="sm" /></template>
				<template #actions><bo-icon icon="chevron_right" size="sm" /></template>
			</bo-item>
		</div>
	</fixture-row>
	<fixture-row title="header, footer, long text">
		<div class="w-[380px]">
			<bo-item
				variant="muted"
				title="A title that is long enough to wrap onto a second line of the item"
				description="A description that is longer than two lines is cut off after the second line, so that every item of a list keeps the same height. This part isn't visible."
			>
				<template #header><span>Release notes</span><span>2.0</span></template>
				<template #footer><span>12 comments</span><span>Today</span></template>
			</bo-item>
		</div>
	</fixture-row>
	<fixture-row title="group">
		<div class="w-[380px]">
			<bo-item-group aria-label="Members">
				<bo-item title="Ada" description="Owner">
					<template #media><bo-avatar label="AD" /></template>
				</bo-item>
				<bo-separator decorative />
				<bo-item title="Grace" description="Editor">
					<template #media><bo-avatar label="GR" /></template>
				</bo-item>
			</bo-item-group>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import avatarUrl from '../../src/components/bo-avatar/avatar.png';
import { BoAvatar, BoButton, BoIcon, BoItem, BoItemGroup, BoSeparator } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants = ['default', 'outline', 'muted'] as const;
</script>
