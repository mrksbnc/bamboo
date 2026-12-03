<template>
	<fixture-row title="sizes" class="items-center">
		<bo-label v-for="size in sizes" :key="size" :size="size">Label {{ size }}</bo-label>
	</fixture-row>
	<fixture-row title="required, disabled, required and disabled" class="items-center">
		<bo-label required>Email</bo-label>
		<bo-label disabled>Disabled</bo-label>
		<bo-label required disabled>Required and disabled</bo-label>
	</fixture-row>
	<fixture-row title="associated with controls">
		<div class="flex w-64 flex-col gap-2">
			<bo-label for="label-fixture-input" required>Email address</bo-label>
			<bo-input id="label-fixture-input" placeholder="you@example.com" />
		</div>
		<div class="flex items-center gap-2">
			<bo-checkbox id="label-fixture-checkbox" :model-value="true" aria-label="Accept terms" />
			<bo-label for="label-fixture-checkbox">Accept terms and conditions</bo-label>
		</div>
	</fixture-row>
	<fixture-row title="with icon">
		<bo-label>
			<bo-icon icon="lock" size="sm" aria-hidden="true" />
			Password
		</bo-label>
	</fixture-row>
	<fixture-row title="long text">
		<div class="w-64">
			<bo-label required>
				The full legal name of the organisation as it appears on the registration documents
			</bo-label>
		</div>
	</fixture-row>
	<fixture-row title="empty">
		<bo-label />
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoLabelSize } from '@workspace/bamboo-core';
import { BoCheckbox, BoIcon, BoInput, BoLabel } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const sizes: BoLabelSize[] = ['sm', 'default', 'lg'];
</script>
