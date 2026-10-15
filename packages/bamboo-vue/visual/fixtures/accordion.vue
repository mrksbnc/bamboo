<template>
	<fixture-row title="single, default-value (one open)">
		<div class="w-[480px]">
			<bo-accordion default-value="one" collapsible>
				<bo-accordion-item value="one">
					<template #trigger>What is Bamboo?</template>
					<template #content>A manifest-driven Vue component library.</template>
				</bo-accordion-item>
				<bo-accordion-item value="two">
					<template #trigger>Is it themeable?</template>
					<template #content>Yes. Bamboo uses CSS tokens for theming.</template>
				</bo-accordion-item>
				<bo-accordion-item value="three">
					<template #trigger>Can I nest content?</template>
					<template #content>Any content can be placed inside the content slot.</template>
				</bo-accordion-item>
			</bo-accordion>
		</div>
	</fixture-row>
	<fixture-row title="all closed (no value)">
		<div class="w-[480px]">
			<bo-accordion>
				<bo-accordion-item value="one">
					<template #trigger>Notification settings</template>
					<template #content>Manage email and push notifications.</template>
				</bo-accordion-item>
				<bo-accordion-item value="two">
					<template #trigger>Privacy and security</template>
					<template #content>Review account privacy and security settings.</template>
				</bo-accordion-item>
			</bo-accordion>
		</div>
	</fixture-row>
	<fixture-row title="multiple, v-model (two open)">
		<div class="w-[480px]">
			<bo-accordion v-model="openItems" multiple>
				<bo-accordion-item value="one">
					<template #trigger>Notification settings</template>
					<template #content>Manage email and push notifications.</template>
				</bo-accordion-item>
				<bo-accordion-item value="two">
					<template #trigger>Privacy and security</template>
					<template #content>Review account privacy and security settings.</template>
				</bo-accordion-item>
				<bo-accordion-item value="three">
					<template #trigger>Billing</template>
					<template #content>Manage billing details and invoices.</template>
				</bo-accordion-item>
			</bo-accordion>
		</div>
	</fixture-row>
	<fixture-row title="disabled item and disabled accordion">
		<div class="w-[440px]">
			<bo-accordion default-value="one">
				<bo-accordion-item value="one">
					<template #trigger>Available section</template>
					<template #content>This section remains interactive.</template>
				</bo-accordion-item>
				<bo-accordion-item value="two" disabled>
					<template #trigger>Disabled section</template>
					<template #content>This section cannot be opened.</template>
				</bo-accordion-item>
			</bo-accordion>
		</div>
		<div class="w-[440px]">
			<bo-accordion default-value="one" disabled>
				<bo-accordion-item value="one">
					<template #trigger>Open but disabled</template>
					<template #content>The whole accordion is disabled.</template>
				</bo-accordion-item>
				<bo-accordion-item value="two">
					<template #trigger>Closed and disabled</template>
					<template #content>Hidden content.</template>
				</bo-accordion-item>
			</bo-accordion>
		</div>
	</fixture-row>
	<fixture-row title="default slot trigger, custom trigger markup, long text">
		<div class="w-[480px]">
			<bo-accordion :default-value="['two', 'three']" multiple>
				<bo-accordion-item value="one">
					Default slot as trigger
					<template #content>Content supplied through the content slot.</template>
				</bo-accordion-item>
				<bo-accordion-item value="two">
					<template #trigger>
						<span class="font-semibold">Plans</span>
						<span class="ms-auto rounded bg-neutral-600 px-1.5 py-0.5 text-xs text-white">Pro</span>
					</template>
					<template #content>Any markup can be placed in the content slot.</template>
				</bo-accordion-item>
				<bo-accordion-item value="three">
					<template #trigger>
						A very long trigger label that keeps going to show how the accordion header wraps when
						the text does not fit on one line
					</template>
					<template #content>
						A long body paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
						eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
						quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
					</template>
				</bo-accordion-item>
				<bo-accordion-item value="four">
					<template #trigger>Empty content</template>
					<template #content></template>
				</bo-accordion-item>
			</bo-accordion>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoAccordion, BoAccordionItem } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const openItems = ref<string[]>(['one', 'two']);
</script>
