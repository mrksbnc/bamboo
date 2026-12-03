<template>
	<fixture-row title="open: size sm, header slot, no close button, no footer">
		<bo-modal
			:open="open"
			size="sm"
			:show-close="false"
			aria-label="Upload complete"
			@close="open = false"
		>
			<template #header>
				<bo-icon icon="check_circle" variant="success" />
				<strong>Upload complete</strong>
			</template>
			Three files were uploaded to the shared folder.
		</bo-modal>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoModal } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const open = ref(true);
</script>
