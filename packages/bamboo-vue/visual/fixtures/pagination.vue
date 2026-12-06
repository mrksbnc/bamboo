<template>
	<fixture-row title="few pages (no ellipsis), first page selected">
		<bo-pagination v-model:page="pageA" :total="50" />
	</fixture-row>
	<fixture-row title="middle page, ellipsis on both sides">
		<bo-pagination v-model:page="pageB" :total="200" />
	</fixture-row>
	<fixture-row title="last page selected (next disabled), ellipsis at the start">
		<bo-pagination v-model:page="pageC" :total="200" />
	</fixture-row>
	<fixture-row title="sibling count 2, page size 5">
		<bo-pagination v-model:page="pageD" :total="200" :page-size="5" :sibling-count="2" />
	</fixture-row>
	<fixture-row title="narrow container: the first pages stay in reach">
		<div class="w-72 overflow-x-auto">
			<bo-pagination v-model:page="pageF" :total="240" :page-size="10" :sibling-count="2" />
		</div>
	</fixture-row>
	<fixture-row title="disabled">
		<bo-pagination v-model:page="pageE" :total="200" disabled />
	</fixture-row>
	<fixture-row title="empty (total 0 renders a single page)">
		<bo-pagination :total="0" aria-label="Empty results" />
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoPagination } from '#/index.js';
import FixtureRow from '#visual/fixture-row.vue';

const pageA = ref(1);
const pageB = ref(10);
const pageC = ref(20);
const pageD = ref(20);
const pageE = ref(4);
const pageF = ref(1);
</script>
