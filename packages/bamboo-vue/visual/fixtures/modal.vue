<template>
	<fixture-row title="closed (renders nothing but its trigger)" class="items-center">
		<bo-button kind="outline" @click="open = true">Open modal</bo-button>
		<bo-modal :open="open" title="Project settings" @close="open = false">
			Update the name and visibility of this project.
		</bo-modal>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoModal } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(false);
</script>
