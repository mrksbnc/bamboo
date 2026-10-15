<template>
	<fixture-row title="unchecked, checked, indeterminate" class="items-center">
		<bo-checkbox v-model="unchecked" label="Unchecked" />
		<bo-checkbox v-model="checked" label="Checked" />
		<bo-checkbox v-model="unchecked2" indeterminate label="Indeterminate" />
		<bo-checkbox v-model="checked2" indeterminate label="Indeterminate and checked" />
	</fixture-row>
	<fixture-row title="sizes (unchecked, checked)" class="items-center">
		<template v-for="size in sizes" :key="size">
			<bo-checkbox :size="size" :label="`Size ${size}`" />
			<bo-checkbox :size="size" :model-value="true" :label="`Size ${size} checked`" />
		</template>
	</fixture-row>
	<fixture-row title="disabled" class="items-center">
		<bo-checkbox disabled label="Disabled" />
		<bo-checkbox disabled :model-value="true" label="Disabled checked" />
		<bo-checkbox disabled indeterminate label="Disabled indeterminate" />
	</fixture-row>
	<fixture-row title="required, hint, error (invalid)" class="items-start">
		<bo-checkbox required label="Accept the terms" />
		<bo-checkbox label="Subscribe" hint="We send at most one email a week." />
		<bo-checkbox required label="Accept the terms" error="You must accept the terms." />
		<bo-checkbox
			:model-value="true"
			label="Checked with error"
			error="This option conflicts with another."
		/>
	</fixture-row>
	<fixture-row title="no label (aria-label), default slot, label plus slot" class="items-center">
		<bo-checkbox aria-label="Select row" />
		<bo-checkbox :model-value="true" aria-label="Select all rows" />
		<bo-checkbox>
			<span>Slot label with <strong>markup</strong></span>
		</bo-checkbox>
		<bo-checkbox label="Label">
			<span class="text-xs text-neutral-500">and extra slot content</span>
		</bo-checkbox>
	</fixture-row>
	<fixture-row title="select all (indeterminate follows the model)" class="items-start">
		<div class="flex flex-col gap-3">
			<bo-checkbox
				:model-value="allSelected"
				:indeterminate="someSelected"
				label="Select all"
				@update:model-value="selectAll"
			/>
			<div class="flex flex-col gap-3 ps-7">
				<bo-checkbox
					v-for="item in items"
					:key="item.label"
					v-model="item.checked"
					:label="item.label"
				/>
			</div>
		</div>
	</fixture-row>
	<fixture-row title="long label wrapping">
		<div class="w-80">
			<bo-checkbox
				:model-value="true"
				label="I agree to the terms of service, the privacy policy and the data processing agreement, including the transfer of data to sub-processors"
				hint="A long hint text that also needs to wrap inside the narrow container without overflowing."
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoCheckboxSize } from '@workspace/bamboo-core';
import { computed, reactive, ref } from 'vue';
import { BoCheckbox } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const unchecked = ref(false);
const checked = ref(true);
const unchecked2 = ref(false);
const checked2 = ref(true);

const items = reactive([
	{ label: 'Inbox', checked: true },
	{ label: 'Drafts', checked: false },
	{ label: 'Archive', checked: true },
]);
const allSelected = computed(() => items.every((item) => item.checked));
const someSelected = computed(() => !allSelected.value && items.some((item) => item.checked));

function selectAll(value: boolean): void {
	items.forEach((item) => {
		item.checked = value;
	});
}

const sizes: BoCheckboxSize[] = ['sm', 'default', 'lg'];
</script>
