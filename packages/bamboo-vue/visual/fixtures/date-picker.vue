<template>
	<fixture-row
		title="date picker: placeholder, selected (12 March 2026), disabled"
		class="items-center"
	>
		<bo-date-picker v-model="empty" placeholder="Select date" />
		<bo-date-picker v-model="selected" />
		<bo-date-picker disabled placeholder="Unavailable" />
		<bo-date-picker v-model="disabledSelected" disabled />
	</fixture-row>
	<fixture-row
		title="date picker: locales de-DE and ja-JP, default placeholder, long placeholder"
		class="items-center"
	>
		<bo-date-picker v-model="german" locale="de-DE" />
		<bo-date-picker v-model="japanese" locale="ja-JP" />
		<bo-date-picker />
		<bo-date-picker placeholder="Pick the date on which the contract should start" />
	</fixture-row>
	<fixture-row
		title="date range picker: placeholder, selected range (9-20 March 2026), start only, disabled"
		class="items-center"
	>
		<bo-date-range-picker v-model="emptyRange" placeholder="Select range" />
		<bo-date-range-picker v-model="range" />
		<bo-date-range-picker v-model="startOnly" />
		<bo-date-range-picker v-model="range" disabled />
	</fixture-row>
	<fixture-row title="range calendar (inline): start 9 and end 20 March 2026">
		<bo-range-calendar v-model="inlineRange" />
	</fixture-row>
	<fixture-row title="range calendar (inline): min 5 and max 25 March 2026, no selection">
		<bo-range-calendar v-model="inlineEmpty" :min-date="minDate" :max-date="maxDate" />
	</fixture-row>
	<fixture-row
		title="range calendar (inline): range across months (25 March - 8 April), start only (9 March)"
	>
		<bo-range-calendar v-model="acrossMonths" />
		<bo-range-calendar v-model="inlineStartOnly" />
	</fixture-row>
	<fixture-row
		title="range calendar (inline): model in another year opens on its month (June 2027)"
	>
		<bo-range-calendar v-model="otherYear" />
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BoDatePicker, BoDateRangePicker, BoRangeCalendar } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

interface DateRange {
	start?: Date;
	end?: Date;
}

const empty = ref<Date | undefined>(undefined);
const selected = ref<Date | undefined>(new Date(2026, 2, 12));
const disabledSelected = ref<Date | undefined>(new Date(2026, 2, 12));
const german = ref<Date | undefined>(new Date(2026, 2, 12));
const japanese = ref<Date | undefined>(new Date(2026, 2, 12));

const emptyRange = ref<DateRange>({});
const range = ref<DateRange>({ start: new Date(2026, 2, 9), end: new Date(2026, 2, 20) });
const startOnly = ref<DateRange>({ start: new Date(2026, 2, 9) });
const inlineRange = ref<DateRange>({ start: new Date(2026, 2, 9), end: new Date(2026, 2, 20) });
const inlineEmpty = ref<DateRange>({});
const acrossMonths = ref<DateRange>({ start: new Date(2026, 2, 25), end: new Date(2026, 3, 8) });
const inlineStartOnly = ref<DateRange>({ start: new Date(2026, 2, 9) });
const otherYear = ref<DateRange>({ start: new Date(2027, 5, 14), end: new Date(2027, 5, 18) });

const minDate = new Date(2026, 2, 5);
const maxDate = new Date(2026, 2, 25);
</script>
