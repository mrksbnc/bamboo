<template>
	<nav
		ref="rootRef"
		:id="id"
		:data-testid="dataTestId"
		role="menubar"
		:aria-label="ariaLabel"
		aria-orientation="horizontal"
		:data-placement="placement"
		:data-state="activeId ? 'open' : 'closed'"
		:class="[MENUBAR_MANIFEST.styles.base, MENUBAR_MANIFEST.styles.placement[placement]]"
		@keydown="onKeydown"
	>
		<div :class="MENUBAR_MANIFEST.styles.start">
			<slot name="start"><slot name="left" /></slot>
		</div>
		<div :class="MENUBAR_MANIFEST.styles.main">
			<slot name="main"><slot /></slot>
		</div>
		<div :class="MENUBAR_MANIFEST.styles.end">
			<slot name="end"><slot name="right" /></slot>
		</div>
	</nav>
</template>

<script setup lang="ts">
import type { BoMenubarProps } from '@workspace/bamboo-core';
import { MENUBAR_MANIFEST } from '@workspace/bamboo-core';
import { generateComponentId, generateDataTestId } from '@workspace/bamboo-core';
import {
	computed,
	nextTick,
	onMounted,
	onUnmounted,
	provide,
	ref,
	shallowRef,
	useTemplateRef,
} from 'vue';
import { getMenuItems } from '../../composables/internal/menu';
import { menubarContextKey, type MenubarTriggerRegistration } from './keys';

const props = withDefaults(defineProps<BoMenubarProps>(), {
	id: () => generateComponentId('menubar'),
	dataTestId: () => generateDataTestId('menubar'),
	ariaLabel: 'Menu bar',
	placement: () => MENUBAR_MANIFEST.defaults.placement,
});

const registrations = shallowRef(new Map<string, MenubarTriggerRegistration>());
const rootRef = useTemplateRef<HTMLElement>('rootRef');
const activeId = computed<string | null>(() => {
	for (const trigger of registrations.value.values()) {
		if (trigger.open.value) {
			return trigger.id;
		}
	}
	return null;
});
const placement = computed(() => props.placement ?? MENUBAR_MANIFEST.defaults.placement);

function register(trigger: MenubarTriggerRegistration): void {
	registrations.value.set(trigger.id, trigger);
	registrations.value = new Map(registrations.value);
}

function unregister(id: string): void {
	registrations.value.delete(id);
	registrations.value = new Map(registrations.value);
}

function openTrigger(id: string, shouldOpen: boolean): void {
	for (const trigger of registrations.value.values()) {
		trigger.open.value = shouldOpen && trigger.id === id;
	}
}

function closeAll(): void {
	for (const trigger of registrations.value.values()) trigger.open.value = false;
}

function closeAndFocusTrigger(): void {
	const trigger = registrations.value.get(activeId.value ?? '')?.element.value;
	closeAll();
	trigger?.focus();
}

/** The triggers that can open a menu, in document order. */
function enabledTriggers(): HTMLElement[] {
	return [...(rootRef.value?.querySelectorAll<HTMLElement>('[data-menubar-trigger]') ?? [])].filter(
		(trigger) => !trigger.hasAttribute('disabled'),
	);
}

const requestedTabStop = ref<string | null>(null);
const tabStopId = computed<string | null>(() => {
	const enabled = [...registrations.value.values()].filter((trigger) => !trigger.disabled());
	const requested = enabled.find((trigger) => trigger.id === requestedTabStop.value);
	return (requested ?? enabled[0])?.id ?? null;
});

function setTabStop(id: string): void {
	requestedTabStop.value = id;
}

function openNext(step: 1 | -1): void {
	const triggers = enabledTriggers();
	const current = triggers.findIndex((trigger) => trigger.id === activeId.value);
	const next = triggers[(current + step + triggers.length) % triggers.length];
	if (!next) {
		return;
	}
	openTrigger(next.id, true);
	setTabStop(next.id);
	void nextTick(() => {
		const menu = document.getElementById(next.getAttribute('aria-controls') ?? '');
		(getMenuItems(menu)[0] ?? next).focus();
	});
}

provide(menubarContextKey, {
	activeId,
	register,
	unregister,
	openTrigger,
	closeAll,
	closeAndFocusTrigger,
	tabStopId,
	setTabStop,
	openNext,
});

function onKeydown(event: KeyboardEvent): void {
	const target = event.target as HTMLElement | null;
	if (event.key === 'Escape') {
		if (!activeId.value) {
			return;
		}
		event.preventDefault();
		closeAndFocusTrigger();
		return;
	}

	if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
		return;
	}
	if (!target?.matches('[data-menubar-trigger]')) {
		return;
	}
	const triggers = enabledTriggers();
	if (!triggers.length) {
		return;
	}
	event.preventDefault();
	const current = triggers.indexOf(target);
	const next =
		event.key === 'Home'
			? 0
			: event.key === 'End'
				? triggers.length - 1
				: (current + (event.key === 'ArrowRight' ? 1 : -1) + triggers.length) % triggers.length;
	const wasOpen = activeId.value !== null;
	closeAll();
	triggers[next]?.focus();
	if (wasOpen && triggers[next]) {
		openTrigger(triggers[next].id, true);
	}
}

function onPointerdown(event: PointerEvent): void {
	if (activeId.value && !rootRef.value?.contains(event.target as Node)) {
		closeAll();
	}
}

onMounted(() => document.addEventListener('pointerdown', onPointerdown));
onUnmounted(() => document.removeEventListener('pointerdown', onPointerdown));
</script>

<style>
@reference '../../lib.css';
@import '@workspace/bamboo-core/manifests/menubar.manifest.css';
@import '@workspace/bamboo-core/manifests/shared.css';
</style>
