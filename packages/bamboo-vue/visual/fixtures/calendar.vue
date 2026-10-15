<template>
	<fixture-row title="selected date (12 March 2026), today is 18 March 2026; no selection">
		<bo-calendar v-model="selected" />
		<bo-calendar v-model="empty" />
	</fixture-row>
	<fixture-row title="min/max dates (10-25 March) and disabled dates (16, 17, 19)">
		<bo-calendar v-model="ranged" :min-date="minDate" :max-date="maxDate" />
		<bo-calendar v-model="withDisabled" :disabled-dates="disabledDates" />
	</fixture-row>
	<fixture-row title="disabled calendar; locale de-DE">
		<bo-calendar v-model="disabledModel" disabled />
		<bo-calendar v-model="localized" locale="de-DE" />
	</fixture-row>
	<fixture-row title="selected date on the first and last day of the month, locale ja-JP">
		<bo-calendar v-model="firstDay" />
		<bo-calendar v-model="lastDay" locale="ja-JP" />
	</fixture-row>
	<fixture-row title="model in another month opens on that month (4 July 2025, 29 February 2028)">
		<bo-calendar v-model="otherMonth" />
		<bo-calendar v-model="leapDay" />
	</fixture-row>
	<fixture-row title="no model, today outside min/max opens on the min month (January 2027)">
		<bo-calendar v-model="futureOnly" :min-date="futureMin" :max-date="futureMax" />
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoCalendar } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const selected = ref<Date | undefined>(new Date(2026, 2, 12));
const empty = ref<Date | undefined>(undefined);
const ranged = ref<Date | undefined>(new Date(2026, 2, 20));
const withDisabled = ref<Date | undefined>(new Date(2026, 2, 12));
const disabledModel = ref<Date | undefined>(new Date(2026, 2, 12));
const localized = ref<Date | undefined>(new Date(2026, 2, 12));
const firstDay = ref<Date | undefined>(new Date(2026, 2, 1));
const lastDay = ref<Date | undefined>(new Date(2026, 2, 31));
const otherMonth = ref<Date | undefined>(new Date(2025, 6, 4));
const leapDay = ref<Date | undefined>(new Date(2028, 1, 29));
const futureOnly = ref<Date | undefined>(undefined);
const futureMin = new Date(2027, 0, 11);
const futureMax = new Date(2027, 1, 20);

const minDate = new Date(2026, 2, 10);
const maxDate = new Date(2026, 2, 25);
const disabledDates = [new Date(2026, 2, 16), new Date(2026, 2, 17), new Date(2026, 2, 19)];
</script>
