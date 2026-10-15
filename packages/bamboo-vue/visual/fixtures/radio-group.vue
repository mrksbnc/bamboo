<template>
	<fixture-row title="vertical (default), one selected">
		<bo-radio-group v-model="plan" aria-label="Plan">
			<bo-radio-group-item value="free" label="Free" />
			<bo-radio-group-item value="pro" label="Pro" />
			<bo-radio-group-item value="team" label="Team" />
		</bo-radio-group>
	</fixture-row>
	<fixture-row title="horizontal">
		<bo-radio-group v-model="density" orientation="horizontal" aria-label="Density">
			<bo-radio-group-item value="default" label="Default" />
			<bo-radio-group-item value="comfortable" label="Comfortable" />
			<bo-radio-group-item value="compact" label="Compact" />
		</bo-radio-group>
	</fixture-row>
	<fixture-row title="nothing selected (empty)">
		<bo-radio-group v-model="none" aria-label="Empty selection" required>
			<bo-radio-group-item value="a" label="Option A" />
			<bo-radio-group-item value="b" label="Option B" />
		</bo-radio-group>
	</fixture-row>
	<fixture-row title="with descriptions">
		<div class="w-96">
			<bo-radio-group v-model="plan" aria-label="Plan with descriptions">
				<bo-radio-group-item
					value="free"
					label="Free"
					description="For individuals getting started."
				/>
				<bo-radio-group-item
					value="pro"
					label="Pro"
					description="Unlimited projects and priority support."
				/>
				<bo-radio-group-item
					value="team"
					label="Team"
					description="Everything in Pro plus shared workspaces, role-based permissions, audit logs and single sign-on for your whole organisation."
				/>
			</bo-radio-group>
		</div>
	</fixture-row>
	<fixture-row title="disabled item, disabled group">
		<bo-radio-group v-model="plan" aria-label="Disabled item">
			<bo-radio-group-item value="free" label="Free" />
			<bo-radio-group-item value="pro" label="Pro (selected)" />
			<bo-radio-group-item value="team" label="Team (disabled)" disabled />
		</bo-radio-group>
		<bo-radio-group v-model="plan" aria-label="Disabled group" disabled>
			<bo-radio-group-item value="free" label="Free" />
			<bo-radio-group-item value="pro" label="Pro (selected)" />
		</bo-radio-group>
	</fixture-row>
	<fixture-row title="slot content, no label">
		<bo-radio-group v-model="numeric" aria-label="Slot content">
			<bo-radio-group-item :value="1"><strong>Custom</strong> slot content</bo-radio-group-item>
			<bo-radio-group-item :value="2" aria-label="Unlabelled option" />
		</bo-radio-group>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoRadioGroup, BoRadioGroupItem } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const plan = ref<string | number>('pro');
const density = ref<string | number>('comfortable');
const none = ref<string | number | undefined>(undefined);
const numeric = ref<string | number>(2);
</script>
