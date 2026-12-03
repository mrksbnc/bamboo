<template>
	<fixture-row title="states" class="items-center">
		<bo-switch v-model="off" aria-label="Off" />
		<bo-switch v-model="on" aria-label="On" />
		<bo-switch v-model="off" disabled aria-label="Disabled off" />
		<bo-switch v-model="on" disabled aria-label="Disabled on" />
		<bo-switch :default-value="true" aria-label="Uncontrolled on" />
	</fixture-row>
	<fixture-row title='one-way :model-value="true" (should render checked)' class="items-center">
		<bo-switch :model-value="true" label="Checked via :model-value" />
	</fixture-row>
	<fixture-row title="with label">
		<bo-switch v-model="off" label="Airplane mode" />
		<bo-switch v-model="on" label="Wi-Fi" />
		<bo-switch v-model="on" label="Required" required />
		<bo-switch v-model="on" label="Disabled" disabled />
	</fixture-row>
	<fixture-row title="size sm" class="items-center">
		<bo-switch v-model="off" size="sm" aria-label="Small off" />
		<bo-switch v-model="on" size="sm" aria-label="Small on" />
		<bo-switch v-model="on" size="sm" label="Small" description="Centred on the first line." />
		<bo-switch v-model="on" size="sm" orientation="vertical" label="Small vertical" />
	</fixture-row>
	<fixture-row title="with label and description">
		<div class="w-80">
			<bo-switch
				v-model="on"
				label="Marketing emails"
				description="Receive emails about new products, features, and more."
			/>
		</div>
		<div class="w-80">
			<bo-switch
				v-model="off"
				label="Security emails"
				description="Receive emails about your account security."
				disabled
			/>
		</div>
	</fixture-row>
	<fixture-row title="slot content">
		<bo-switch v-model="on" aria-label="Sync">
			<span class="text-sm">Sync across devices (slot)</span>
		</bo-switch>
	</fixture-row>
	<fixture-row title="vertical orientation">
		<bo-switch
			v-model="on"
			orientation="vertical"
			label="Vertical"
			description="Label below the control."
		/>
	</fixture-row>
	<fixture-row title="custom colors" class="items-center">
		<bo-switch v-model="on" custom-color="#16a34a" aria-label="Custom string color on" />
		<bo-switch v-model="off" custom-color="#16a34a" aria-label="Custom string color off" />
		<bo-switch
			v-model="on"
			:custom-color="{
				background: '#e5e7eb',
				checkedBackground: '#9333ea',
				checkedThumb: '#fde68a',
			}"
			aria-label="Custom object color on"
		/>
		<bo-switch v-model="off" custom-thumb-color="#ef4444" aria-label="Custom thumb color" />
	</fixture-row>
	<fixture-row title="long label">
		<div class="w-64">
			<bo-switch
				v-model="on"
				label="Allow third-party integrations to read and modify your workspace settings on your behalf"
				description="This label is long enough to wrap onto several lines inside a narrow container."
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoSwitch } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const off = ref(false);
const on = ref(true);
</script>
