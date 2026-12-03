<template>
	<fixture-row title="variants (title and description)" class="flex-col">
		<div v-for="variant in variants" :key="variant" class="w-96">
			<bo-toast
				v-model:open="open[variant]"
				:variant="variant"
				:title="`${variant} toast`"
				description="Your changes were saved on March 18, 2026."
				:duration="0"
			/>
		</div>
	</fixture-row>
	<fixture-row title="title only, description only">
		<div class="w-96">
			<bo-toast v-model:open="titleOnly" title="Event created" :duration="0" />
		</div>
		<div class="w-96">
			<bo-toast
				v-model:open="descriptionOnly"
				description="Only a description, no title."
				:duration="0"
			/>
		</div>
	</fixture-row>
	<fixture-row title="not closable">
		<div class="w-96">
			<bo-toast
				v-model:open="notClosable"
				variant="success"
				title="Upload complete"
				description="3 files were uploaded."
				:closable="false"
				:duration="0"
			/>
		</div>
	</fixture-row>
	<fixture-row title="custom slot content">
		<div class="w-96">
			<bo-toast v-model:open="slotted" variant="primary" :duration="0">
				<span class="font-medium">Scheduled: Catch up</span>
				<span>Wednesday, March 18, 2026 at 5:57 PM</span>
			</bo-toast>
		</div>
	</fixture-row>
	<fixture-row title="long text">
		<div class="w-96">
			<bo-toast
				v-model:open="longOpen"
				variant="warning"
				title="Your subscription renews soon and the payment method on file will be charged automatically"
				description="We could not verify the card ending in 4242. Update your billing details before the renewal date to avoid an interruption of service for every member of your workspace."
				:duration="0"
			/>
		</div>
	</fixture-row>
	<fixture-row title="closed (renders nothing)">
		<div class="w-96 min-h-4 border border-dashed border-neutral-300 dark:border-neutral-700">
			<bo-toast v-model:open="closed" title="Hidden" :duration="0" />
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoToastVariant } from '@workspace/bamboo-core';
import { reactive, ref } from 'vue';
import { BoToast } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const variants: BoToastVariant[] = ['default', 'primary', 'success', 'warning', 'destructive'];
const open = reactive<Record<BoToastVariant, boolean>>({
	default: true,
	primary: true,
	success: true,
	warning: true,
	destructive: true,
});
const titleOnly = ref(true);
const descriptionOnly = ref(true);
const notClosable = ref(true);
const slotted = ref(true);
const longOpen = ref(true);
const closed = ref(false);
</script>
