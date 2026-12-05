<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useTemplateRef } from 'vue';
import { useLocale } from '#/theme/messages/index.js';

const props = withDefaults(
	defineProps<{
		code: string;
		align?: 'center' | 'start' | 'end';
		lang?: string;
	}>(),
	{
		align: 'center',
		lang: 'vue',
	},
);

const { messages } = useLocale();
const labels = computed(() => messages.value.example);

// Shorter examples fit in the folded height, so they're always shown in full.
const FOLDED_LINES = 5;

const isExpanded = ref(false);
const isCopied = ref(false);
const viewButton = useTemplateRef<HTMLButtonElement>('viewButton');
const hideButton = useTemplateRef<HTMLButtonElement>('hideButton');
const codeId = `example-code-${useId()}`;
let copiedTimer: ReturnType<typeof setTimeout> | undefined;

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#039;');
}

function highlightTag(value: string): string {
	const tagMatch = value.match(/^<(\/)?([A-Za-z][\w.-]*)/);
	if (!tagMatch) return escapeHtml(value);

	const closing = tagMatch[1] ? '/' : '';
	const tagName = tagMatch[2];
	const ending = value.endsWith('/>') ? '/>' : '>';
	const attributes = value.slice(tagMatch[0].length, value.length - ending.length);
	const attributePattern = /([^\s=/>]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s>]+)?/g;
	let html = `&lt;${closing}<span class="example-code-tag">${escapeHtml(tagName)}</span>`;
	let cursor = 0;

	for (const attribute of attributes.matchAll(attributePattern)) {
		const fullMatch = attribute[0];
		const index = attribute.index ?? 0;
		const name = attribute[1];
		const equals = attribute[2];
		const rawValue = attribute[3];

		html += escapeHtml(attributes.slice(cursor, index));
		html += `<span class="example-code-attribute">${escapeHtml(name)}</span>`;
		if (equals && rawValue) {
			html += escapeHtml(equals);
			html += `<span class="example-code-string">${escapeHtml(rawValue)}</span>`;
		}
		cursor = index + fullMatch.length;
	}

	html += escapeHtml(attributes.slice(cursor));
	return `${html}${escapeHtml(ending)}`;
}

function highlightLine(value: string): string {
	const parts = value.split(/(<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>)/g);
	return parts
		.map((part) => {
			if (part.startsWith('<!--')) {
				return `<span class="example-code-comment">${escapeHtml(part)}</span>`;
			}
			if (part.startsWith('<')) return highlightTag(part);
			const text = escapeHtml(part);
			return text.replace(/(\{\{.*?\}\})/g, '<span class="example-code-expression">$1</span>');
		})
		.join('');
}

function highlightCode(code: string): string {
	const lines = code.trim().split(/\r?\n/);
	return `<pre class="example-code"><code>${lines
		.map((line) => `<span class="line example-code-line">${highlightLine(line) || ' '}</span>`)
		.join('')}</code></pre>`;
}

const isFoldable = computed(() => props.code.trim().split(/\r?\n/).length > FOLDED_LINES);
const isCodeVisible = computed(() => isExpanded.value || !isFoldable.value);
const highlightedCode = computed(() => highlightCode(props.code));

async function copyCode(): Promise<void> {
	if (typeof navigator === 'undefined' || !navigator.clipboard) return;

	try {
		await navigator.clipboard.writeText(props.code.trim());
		isCopied.value = true;
		clearTimeout(copiedTimer);
		copiedTimer = setTimeout(() => {
			isCopied.value = false;
		}, 1500);
	} catch {
		isCopied.value = false;
	}
}

/** Each button replaces the other one, so the focus moves along. */
async function setExpanded(value: boolean): Promise<void> {
	isExpanded.value = value;
	await nextTick();
	(value ? hideButton : viewButton).value?.focus({ preventScroll: true });
}

onBeforeUnmount(() => {
	clearTimeout(copiedTimer);
});
</script>

<template>
	<div class="example-frame" data-slot="component-preview" data-not-typeset>
		<div class="example-frame-preview vp-raw" data-slot="preview" :data-align="align">
			<slot />
		</div>
		<div class="example-frame-code" data-slot="code" :data-expanded="isCodeVisible">
			<div v-if="isCodeVisible" class="example-frame-toolbar">
				<button
					type="button"
					class="example-frame-copy-button"
					:aria-label="isCopied ? labels.copiedLabel : labels.copyLabel"
					@click="copyCode"
				>
					{{ isCopied ? labels.copied : labels.copy }}
				</button>
				<button
					v-if="isFoldable"
					ref="hideButton"
					type="button"
					class="example-frame-copy-button"
					:aria-controls="codeId"
					aria-expanded="true"
					@click="setExpanded(false)"
				>
					{{ labels.hideCode }}
				</button>
			</div>
			<div
				:id="codeId"
				:data-lang="lang"
				class="example-frame-code-highlight"
				role="region"
				:aria-label="labels.codeLabel"
				:tabindex="isCodeVisible ? 0 : -1"
				v-html="highlightedCode"
			></div>
			<div v-if="!isCodeVisible" class="example-frame-code-fade">
				<button
					ref="viewButton"
					type="button"
					class="example-frame-code-button"
					:aria-controls="codeId"
					aria-expanded="false"
					@click="setExpanded(true)"
				>
					{{ labels.viewCode }}
				</button>
			</div>
		</div>
	</div>
</template>
