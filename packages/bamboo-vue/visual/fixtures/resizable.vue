<template>
	<fixture-row title="horizontal, two panels (50 / 50)">
		<div class="h-48 w-[640px] rounded-lg border border-neutral-200 dark:border-neutral-800">
			<bo-resizable>
				<bo-resizable-panel><div :class="cell">One</div></bo-resizable-panel>
				<bo-resizable-handle />
				<bo-resizable-panel><div :class="cell">Two</div></bo-resizable-panel>
			</bo-resizable>
		</div>
	</fixture-row>
	<fixture-row title="vertical, default sizes 25 / 75">
		<div class="h-64 w-80 rounded-lg border border-neutral-200 dark:border-neutral-800">
			<bo-resizable direction="vertical">
				<bo-resizable-panel :default-size="25"><div :class="cell">Header</div></bo-resizable-panel>
				<bo-resizable-handle />
				<bo-resizable-panel :default-size="75"><div :class="cell">Content</div></bo-resizable-panel>
			</bo-resizable>
		</div>
	</fixture-row>
	<fixture-row title="nested groups, three panels, min size">
		<div class="h-72 w-[640px] rounded-lg border border-neutral-200 dark:border-neutral-800">
			<bo-resizable>
				<bo-resizable-panel :default-size="30" :min-size="20"
					><div :class="cell">Sidebar</div></bo-resizable-panel
				>
				<bo-resizable-handle />
				<bo-resizable-panel :default-size="70">
					<bo-resizable direction="vertical">
						<bo-resizable-panel :default-size="60"
							><div :class="cell">Editor</div></bo-resizable-panel
						>
						<bo-resizable-handle />
						<bo-resizable-panel :default-size="40"
							><div :class="cell">Terminal</div></bo-resizable-panel
						>
					</bo-resizable>
				</bo-resizable-panel>
			</bo-resizable>
		</div>
	</fixture-row>
	<fixture-row title="three horizontal panels 20 / 50 / 30, long content">
		<div class="h-40 w-[640px] rounded-lg border border-neutral-200 dark:border-neutral-800">
			<bo-resizable>
				<bo-resizable-panel :default-size="20"><div :class="cell">Nav</div></bo-resizable-panel>
				<bo-resizable-handle />
				<bo-resizable-panel :default-size="50">
					<div :class="cell">
						A long paragraph inside a panel wraps within the panel width and should not push the
						neighbouring panels out of the group.
					</div>
				</bo-resizable-panel>
				<bo-resizable-handle />
				<bo-resizable-panel :default-size="30"
					><div :class="cell">Inspector</div></bo-resizable-panel
				>
			</bo-resizable>
		</div>
	</fixture-row>
	<fixture-row title="grip, horizontal and vertical">
		<div class="h-40 w-80 rounded-lg border border-neutral-200 dark:border-neutral-800">
			<bo-resizable>
				<bo-resizable-panel><div :class="cell">One</div></bo-resizable-panel>
				<bo-resizable-handle with-handle />
				<bo-resizable-panel><div :class="cell">Two</div></bo-resizable-panel>
			</bo-resizable>
		</div>
		<div class="h-40 w-80 rounded-lg border border-neutral-200 dark:border-neutral-800">
			<bo-resizable direction="vertical">
				<bo-resizable-panel><div :class="cell">One</div></bo-resizable-panel>
				<bo-resizable-handle with-handle />
				<bo-resizable-panel><div :class="cell">Two</div></bo-resizable-panel>
			</bo-resizable>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import { BoResizable, BoResizableHandle, BoResizablePanel } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const cell = 'flex h-full items-center justify-center p-6 text-sm font-medium';
</script>
