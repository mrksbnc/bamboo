<template>
	<section class="flex flex-col gap-3">
		<h2 class="m-0 text-xs font-medium uppercase tracking-wide text-neutral-500">{{ title }}</h2>
		<div :class="['flex flex-wrap items-start gap-4', $attrs.class]">
			<slot />
		</div>
	</section>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false });
defineProps<{ title: string }>();
</script>
