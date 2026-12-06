<template>
	<BoModal
		v-for="modal in modals"
		:key="modal.id"
		:id="modal.id"
		:data-test-id="modal.id"
		:open="true"
		v-bind="modal.props"
		@close="dismiss(modal.id)"
	>
		<component
			:is="modal.content"
			v-if="modal.content"
			v-bind="modal.contentProps"
			@close="dismiss(modal.id)"
		/>
	</BoModal>
</template>

<script setup lang="ts">
import BoModal from '#/components/bo-modal/bo-modal.vue';
import { useModal } from '#/composables/use-modal.js';

const { modals, dismiss } = useModal();
</script>
