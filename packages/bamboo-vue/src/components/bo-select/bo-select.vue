<template>
	<div
		ref="rootRef"
		:data-testid="dataTestId"
		:class="baseClasses"
		@keydown="onKeydown"
		@focusout="onFocusout"
	>
		<div v-if="label || description" :class="SELECT_MANIFEST.styles.labels.container">
			<label v-if="label" :id="labelId" :for="id" :class="SELECT_MANIFEST.styles.labels.label"
				>{{ label
				}}<span v-if="required" :class="SELECT_MANIFEST.styles.labels.required" aria-hidden="true"
					>*</span
				></label
			>
			<span
				v-if="description"
				:id="descriptionId"
				:class="SELECT_MANIFEST.styles.labels.description"
			>
				{{ description }}
			</span>
		</div>

		<div :class="SELECT_MANIFEST.styles.control">
			<button
				:id="id"
				ref="triggerRef"
				type="button"
				:data-testid="`${dataTestId}-trigger`"
				:role="role"
				:disabled="disabled"
				:aria-label="ariaLabel"
				:aria-labelledby="ariaLabelledBy"
				:aria-describedby="describedBy"
				:aria-expanded="open ? 'true' : 'false'"
				:aria-controls="menuId"
				:aria-activedescendant="open ? highlightedId : undefined"
				:aria-invalid="isInvalid ? 'true' : undefined"
				:aria-required="required ? 'true' : undefined"
				aria-haspopup="listbox"
				:data-state="open ? 'open' : 'closed'"
				:data-placeholder="selectedLabel === undefined ? '' : undefined"
				:class="triggerClasses"
				@click="toggle"
			>
				<span :class="SELECT_MANIFEST.styles.triggerContent">
					<span v-if="selectedLabel !== undefined" :class="SELECT_MANIFEST.styles.value">
						{{ selectedLabel }}
					</span>
					<span v-else :class="SELECT_MANIFEST.styles.placeholder">{{ placeholder }}</span>
					<span
						v-for="(sizerLabel, index) in sizerLabels"
						:key="index"
						:class="SELECT_MANIFEST.styles.sizer"
						aria-hidden="true"
					>
						{{ sizerLabel }}
					</span>
				</span>
				<bo-icon :class="SELECT_MANIFEST.styles.icon" icon="chevron_down" aria-hidden="true" />
			</button>

			<div
				v-show="open"
				ref="menuRef"
				:id="menuId"
				role="listbox"
				:aria-label="ariaLabel"
				:aria-labelledby="listboxLabelledBy"
				:data-state="open ? 'open' : 'closed'"
				:data-side="side"
				:class="SELECT_MANIFEST.styles.menu"
				@mousedown.prevent
			>
				<template v-if="options?.length">
					<bo-select-option
						v-for="(option, index) in options"
						:id="optionId(index)"
						:key="String(option.value)"
						:data-test-id="`${dataTestId}-option-${index}`"
						:value="option.value"
						:label="option.label"
						:description="option.description"
						:disabled="option.disabled"
					/>
				</template>
				<slot v-else />
				<span v-if="!options?.length && !$slots['default']" :class="SELECT_MANIFEST.styles.empty">
					No options
				</span>
			</div>
		</div>

		<input v-if="name" type="hidden" :name="name" :value="model ?? ''" />

		<div v-if="error || hint" :class="SELECT_MANIFEST.styles.helpers.container">
			<span v-if="error" :id="helperTextId" :class="SELECT_MANIFEST.styles.helpers.error">
				{{ error }}
			</span>
			<span v-else :id="helperTextId" :class="SELECT_MANIFEST.styles.helpers.hint">
				{{ hint }}
			</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	SELECT_MANIFEST,
	generateComponentId,
	generateDataTestId,
	mergeTwClasses,
	type BoSelectProps,
} from '@workspace/bamboo-core';
import {
	computed,
	nextTick,
	provide,
	ref,
	shallowReactive,
	useTemplateRef,
	watch,
	type Ref,
} from 'vue';
import { BoIcon } from '#/components/bo-icon/index.js';
import BoSelectOption from '#/components/bo-select/bo-select-option.vue';
import { selectContextKey, type SelectOptionRecord } from '#/components/bo-select/keys.js';
import { useDismiss } from '#/composables/internal/use-dismiss.js';
import { useFlip } from '#/composables/internal/use-flip.js';

const props = withDefaults(defineProps<Omit<BoSelectProps, 'modelValue' | 'open'>>(), {
	id: () => generateComponentId('select'),
	dataTestId: () => generateDataTestId('select'),
	placeholder: () => SELECT_MANIFEST.defaults.placeholder,
	size: () => SELECT_MANIFEST.defaults.size,
	role: () => SELECT_MANIFEST.defaults.role,
});

const model = defineModel<string | number>();
/** If `true`, the list is open. Bind it with `v-model:open`. */
const open = defineModel<boolean>('open', { default: false });

const rootRef = useTemplateRef<HTMLElement>('rootRef');
const triggerRef = useTemplateRef<HTMLButtonElement>('triggerRef');
const menuRef = useTemplateRef<HTMLElement>('menuRef');
const { side } = useFlip({ open, trigger: triggerRef, content: menuRef });
const highlightedId = ref<string>();
const registered = shallowReactive(new Map<string, Readonly<Ref<SelectOptionRecord>>>());

const labelId = computed(() => `${props.id}-label`);
const descriptionId = computed(() => `${props.id}-description`);
const menuId = computed(() => `${props.id}-menu`);
const helperTextId = computed(() => `${props.id}-helper`);
const isInvalid = computed<boolean>(() => {
	const ariaInvalid = props.ariaInvalid;
	return Boolean(props.error) || (Boolean(ariaInvalid) && ariaInvalid !== 'false');
});
const describedBy = computed(() => {
	const ids = [
		props.ariaDescribedBy,
		props.description ? descriptionId.value : undefined,
		props.error || props.hint ? helperTextId.value : undefined,
	];
	return ids.filter(Boolean).join(' ') || undefined;
});
const listboxLabelledBy = computed(() => {
	return props.ariaLabelledBy || (props.label ? labelId.value : undefined);
});
/**
 * The label of the selected option. Options from the `options` prop are read directly, so
 * that server rendering shows them; slot options are read from the registry.
 */
const selectedLabel = computed<string | undefined>(() => {
	const fromProps = props.options?.find((option) => option.value === model.value);
	if (fromProps) {
		return fromProps.label;
	}
	for (const option of registered.values()) {
		if (option.value.value === model.value) {
			return option.value.label;
		}
	}
	return undefined;
});
/** Every label the trigger can show. The trigger takes the width of the longest one. */
const sizerLabels = computed<string[]>(() => [
	props.placeholder,
	...(props.options?.map((option) => option.label) ?? []),
	...Array.from(registered.values(), (option) => option.value.label),
]);
const baseClasses = computed(() =>
	mergeTwClasses(
		SELECT_MANIFEST.styles.base,
		props.fullWidth ? SELECT_MANIFEST.styles.width.full : SELECT_MANIFEST.styles.width.default,
	),
);
const triggerClasses = computed(() => [
	SELECT_MANIFEST.styles.trigger,
	SELECT_MANIFEST.styles.triggerSize[props.size || SELECT_MANIFEST.defaults.size],
]);

function optionId(index: number): string {
	return `${props.id}-option-${index}`;
}

function isSelected(value: string | number): boolean {
	return model.value === value;
}

/** The option elements in DOM order, so that slot and prop options navigate the same way. */
function enabledOptions(): HTMLElement[] {
	return Array.from(
		menuRef.value?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ??
			[],
	);
}

function highlight(id: string | undefined): void {
	highlightedId.value = id;
	if (id) {
		const options = menuRef.value?.querySelectorAll<HTMLElement>('[role="option"]') ?? [];
		const element = Array.from(options).find((option) => option.id === id);
		element?.scrollIntoView?.({ block: 'nearest' });
	}
}

function selectOption(value: string | number, disabled = false): void {
	if (props.disabled || disabled) {
		return;
	}
	model.value = value;
	open.value = false;
	triggerRef.value?.focus();
}

function setOpen(value: boolean): void {
	if (props.disabled && value) {
		return;
	}
	open.value = value;
}

function toggle(): void {
	setOpen(!open.value);
}

function moveHighlight(direction: 1 | -1): void {
	const items = enabledOptions();
	if (!items.length) {
		return;
	}
	const current = items.findIndex((item) => item.id === highlightedId.value);
	const next =
		current < 0
			? direction === 1
				? 0
				: items.length - 1
			: (current + direction + items.length) % items.length;
	highlight(items[next]?.id);
}

function highlightEdge(edge: 'first' | 'last'): void {
	const items = enabledOptions();
	highlight((edge === 'first' ? items[0] : items.at(-1))?.id);
}

function onKeydown(event: KeyboardEvent): void {
	if (props.disabled) {
		return;
	}
	if (!open.value) {
		if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
			event.preventDefault();
			setOpen(true);
		}
		return;
	}
	switch (event.key) {
		case 'Escape':
			// Keep a surrounding dialog open; only the list closes.
			event.preventDefault();
			event.stopPropagation();
			setOpen(false);
			break;
		case 'Tab':
			setOpen(false);
			break;
		case 'ArrowDown':
			event.preventDefault();
			moveHighlight(1);
			break;
		case 'ArrowUp':
			event.preventDefault();
			moveHighlight(-1);
			break;
		case 'Home':
			event.preventDefault();
			highlightEdge('first');
			break;
		case 'End':
			event.preventDefault();
			highlightEdge('last');
			break;
		case 'Enter':
		case ' ': {
			event.preventDefault();
			const element = enabledOptions().find((item) => item.id === highlightedId.value);
			element?.click();
			break;
		}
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

// Point at the selected option, or at the first one, whenever the list opens.
watch(
	open,
	async (isOpen) => {
		if (!isOpen) {
			highlightedId.value = undefined;
			return;
		}
		await nextTick();
		const items = enabledOptions();
		const selected = items.find((item) => item.getAttribute('aria-selected') === 'true');
		highlight((selected ?? items[0])?.id);
	},
	{ immediate: true },
);

provide(selectContextKey, {
	select: selectOption,
	isSelected,
	isDisabled: computed(() => !!props.disabled),
	highlightedId,
	highlight,
	register: (option) => {
		const key = option.value.id;
		registered.set(key, option);
		return () => {
			if (registered.get(key) === option) {
				registered.delete(key);
			}
		};
	},
	close: () => setOpen(false),
});
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/select.manifest.css';
</style>
