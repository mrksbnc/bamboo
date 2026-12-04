<template>
	<div
		ref="rootRef"
		:data-testid="dataTestId"
		data-slot="combobox"
		:class="rootClasses"
		@keydown="onKeydown"
		@focusout="onFocusout"
	>
		<button
			:id="id"
			ref="triggerRef"
			type="button"
			role="combobox"
			:data-testid="`${dataTestId}-trigger`"
			data-slot="combobox-trigger"
			:data-state="open ? 'open' : 'closed'"
			:disabled="disabled"
			aria-haspopup="dialog"
			:aria-expanded="open ? 'true' : 'false'"
			:aria-controls="open ? panelId : undefined"
			:aria-label="ariaLabel"
			:aria-labelledby="ariaLabelledBy"
			:aria-describedby="ariaDescribedBy"
			:aria-invalid="isInvalid ? 'true' : undefined"
			:aria-required="required ? 'true' : undefined"
			:class="triggerClasses"
			@click="setOpen(!open)"
		>
			<span :class="textClasses">
				<slot name="value" :options="selectedOptions">{{ selectedText || placeholder }}</slot>
			</span>
			<bo-icon icon="chevron_down" :class="COMBOBOX_MANIFEST.styles.icon" aria-hidden="true" />
		</button>

		<div
			v-if="open"
			:id="panelId"
			ref="panelRef"
			role="dialog"
			:aria-label="searchPlaceholder"
			data-slot="combobox-panel"
			data-state="open"
			:data-side="side"
			:data-align="align"
			:class="COMBOBOX_MANIFEST.styles.panel"
		>
			<bo-command
				:id="`${id}-command`"
				v-model:search="search"
				:filter="filter"
				:should-filter="shouldFilter"
				:aria-label="searchPlaceholder"
			>
				<bo-command-input autofocus :id="`${id}-search`" :placeholder="searchPlaceholder" />
				<bo-command-list :aria-multiselectable="multiple ? 'true' : undefined">
					<bo-command-empty>{{ emptyText }}</bo-command-empty>
					<bo-command-group
						v-for="(group, groupIndex) in groups"
						:id="`${id}-group-${groupIndex}`"
						:key="group.heading ?? ''"
						:heading="group.heading"
					>
						<bo-command-item
							v-for="option in group.options"
							:id="`${id}-option-${options.indexOf(option)}`"
							:key="String(option.value)"
							:value="option.label"
							:keywords="option.keywords"
							:disabled="option.disabled"
							:selected="isSelected(option.value)"
							@select="choose(option.value)"
						>
							<span :class="COMBOBOX_MANIFEST.styles.optionText">
								<slot name="option" :option="option" :selected="isSelected(option.value)">
									<span>{{ option.label }}</span>
									<span
										v-if="option.description"
										:class="COMBOBOX_MANIFEST.styles.optionDescription"
									>
										{{ option.description }}
									</span>
								</slot>
							</span>
							<span :class="COMBOBOX_MANIFEST.styles.optionIndicator">
								<bo-icon v-if="isSelected(option.value)" icon="check" aria-hidden="true" />
							</span>
						</bo-command-item>
					</bo-command-group>
				</bo-command-list>
			</bo-command>
		</div>

		<template v-if="name">
			<input
				v-for="value in selectedValues"
				:key="String(value)"
				type="hidden"
				:name="name"
				:value="value"
				:disabled="disabled"
			/>
		</template>
	</div>
</template>

<script setup lang="ts">
import {
	COMBOBOX_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoComboboxOption,
	type BoComboboxProps,
	type BoComboboxValue,
} from '@workspace/bamboo-core';
import { computed, useTemplateRef, watch } from 'vue';
import BoCommandEmpty from '#/components/bo-command/bo-command-empty.vue';
import BoCommandGroup from '#/components/bo-command/bo-command-group.vue';
import BoCommandInput from '#/components/bo-command/bo-command-input.vue';
import BoCommandItem from '#/components/bo-command/bo-command-item.vue';
import BoCommandList from '#/components/bo-command/bo-command-list.vue';
import BoCommand from '#/components/bo-command/bo-command.vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import { useDismiss } from '#/composables/internal/use-dismiss.js';
import { useFlip } from '#/composables/internal/use-flip.js';

const props = withDefaults(defineProps<Omit<BoComboboxProps, 'modelValue' | 'open' | 'search'>>(), {
	id: () => generateComponentId('combobox'),
	dataTestId: () => generateDataTestId('combobox'),
	multiple: () => COMBOBOX_MANIFEST.defaults.multiple,
	clearable: () => COMBOBOX_MANIFEST.defaults.clearable,
	shouldFilter: () => COMBOBOX_MANIFEST.defaults.shouldFilter,
	placeholder: () => COMBOBOX_MANIFEST.defaults.placeholder,
	searchPlaceholder: () => COMBOBOX_MANIFEST.defaults.searchPlaceholder,
	emptyText: () => COMBOBOX_MANIFEST.defaults.emptyText,
	size: () => COMBOBOX_MANIFEST.defaults.size,
});

const model = defineModel<BoComboboxValue | BoComboboxValue[]>();
const open = defineModel<boolean>('open', { default: false });
const search = defineModel<string>('search', { default: '' });

defineSlots<{
	/** The text of the trigger. */
	value?: (props: { options: BoComboboxOption[] }) => unknown;
	/** The content of an option. */
	option?: (props: { option: BoComboboxOption; selected: boolean }) => unknown;
}>();

const rootRef = useTemplateRef<HTMLElement>('rootRef');
const triggerRef = useTemplateRef<HTMLButtonElement>('triggerRef');
const panelRef = useTemplateRef<HTMLElement>('panelRef');
const { side, align } = useFlip({ open, trigger: triggerRef, content: panelRef });

const panelId = computed(() => `${props.id}-panel`);
const selectedValues = computed<BoComboboxValue[]>(() => {
	if (Array.isArray(model.value)) {
		return model.value;
	}
	return model.value === undefined || model.value === '' ? [] : [model.value];
});
const selectedOptions = computed(() => {
	return props.options.filter((option) => selectedValues.value.includes(option.value));
});
const selectedText = computed(() => selectedOptions.value.map((option) => option.label).join(', '));
const isInvalid = computed(() => Boolean(props.ariaInvalid) && props.ariaInvalid !== 'false');
/** The options by heading, in the order in which the headings first appear. */
const groups = computed(() => {
	const byHeading = new Map<string | undefined, BoComboboxOption[]>();
	for (const option of props.options) {
		const options = byHeading.get(option.group);
		if (options) {
			options.push(option);
		} else {
			byHeading.set(option.group, [option]);
		}
	}
	return Array.from(byHeading, ([heading, options]) => ({ heading, options }));
});
const rootClasses = computed(() => [
	COMBOBOX_MANIFEST.styles.base,
	props.fullWidth && COMBOBOX_MANIFEST.styles.fullWidth,
]);
const triggerClasses = computed(() => [
	COMBOBOX_MANIFEST.styles.trigger,
	COMBOBOX_MANIFEST.styles.size[props.size],
]);
const textClasses = computed(() => [
	COMBOBOX_MANIFEST.styles.triggerText,
	!selectedOptions.value.length && COMBOBOX_MANIFEST.styles.placeholder,
]);

function isSelected(value: BoComboboxValue): boolean {
	return selectedValues.value.includes(value);
}

function setOpen(value: boolean): void {
	if (!value || !props.disabled) {
		open.value = value;
	}
}

function close(): void {
	setOpen(false);
	triggerRef.value?.focus();
}

function choose(value: BoComboboxValue): void {
	if (props.multiple) {
		model.value = isSelected(value)
			? selectedValues.value.filter((selected) => selected !== value)
			: [...selectedValues.value, value];
		return;
	}
	model.value = props.clearable && isSelected(value) ? undefined : value;
	close();
}

function onKeydown(event: KeyboardEvent): void {
	if (open.value) {
		if (event.key === 'Escape') {
			// Keep a surrounding dialog open; only the list closes.
			event.preventDefault();
			event.stopPropagation();
			close();
		}
		return;
	}
	if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
		event.preventDefault();
		setOpen(true);
	}
}

function onFocusout(event: FocusEvent): void {
	const next = event.relatedTarget as Node | null;
	if (open.value && next && !rootRef.value?.contains(next)) {
		setOpen(false);
	}
}

useDismiss({
	open,
	inside: () => [rootRef.value],
	closeOnEscape: false,
	onDismiss: () => setOpen(false),
});

// Every visit starts with the whole list.
watch(open, (isOpen) => {
	if (isOpen) {
		search.value = '';
	}
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/combobox.manifest.css';
</style>
