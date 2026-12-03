<template>
	<div class="h-[400px]">
		<bo-alert-dialog
			:open="true"
			title="Share this project?"
			description="Anyone with the link can view the project and make changes."
			confirm-text="Share"
		>
			<template #media><bo-icon icon="share" /></template>
		</bo-alert-dialog>
	</div>
</template>

<script setup lang="ts">
import { BoAlertDialog, BoIcon } from '../../src/index.js';
</script>
