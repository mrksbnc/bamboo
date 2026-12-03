<script setup lang="ts">
import { BoButton, BoCard, BoInput, BoSwitch } from '@mrksbnc/bamboo-vue';
import { withBase } from 'vitepress';
import { ref } from 'vue';

const email = ref('');
const weeklyDigest = ref(true);

const sections = [
	{
		title: 'Components',
		description:
			'Forms, overlays, navigation, feedback, and data display. Each page has live examples, code, and an API reference.',
		link: '/en/components/index',
		linkText: 'Browse the components',
	},
	{
		title: 'Theming',
		description:
			'Semantic tokens for color and radius, with a light and a dark value for every color.',
		link: '/en/guide/color-and-theming',
		linkText: 'Read the theming guide',
	},
	{
		title: 'Accessibility',
		description:
			'What the components handle for you, and what your application still has to provide.',
		link: '/en/guide/accessibility',
		linkText: 'Read the accessibility guide',
	},
];
</script>

<template>
	<main class="landing">
		<section class="landing-hero">
			<p class="landing-eyebrow">Vue 3 component library</p>

			<h1 class="landing-title">
				<span>Build interfaces.</span>
				<span>Keep control.</span>
			</h1>

			<p class="landing-lead">
				Typed, manifest-driven components for Vue. Every color and radius comes from a token, so you
				can change the look without rewriting component styles.
			</p>

			<div class="landing-actions">
				<a
					class="landing-button landing-button-primary"
					:href="withBase('/en/guide/getting-started')"
				>
					Get started
				</a>
				<a class="landing-button" href="https://github.com/mrksbnc/bamboo">View on GitHub</a>
			</div>

			<div class="landing-install vp-doc">
				<slot name="install" />
				<p class="landing-install-note">
					Bamboo is published to GitHub Packages. Before you install,
					<a :href="withBase('/en/guide/getting-started')">set up the registry</a>.
				</p>
			</div>
		</section>

		<section class="landing-section" aria-labelledby="landing-example-title">
			<div class="landing-section-heading">
				<h2 id="landing-example-title">Compose components in your template</h2>
				<p>The preview is the code next to it, rendered with the published styles.</p>
			</div>

			<div class="landing-example">
				<div class="landing-preview vp-raw">
					<div class="landing-preview-content">
						<bo-card title="Notifications" description="Choose where updates go.">
							<div class="grid gap-5">
								<bo-input
									v-model="email"
									full-width
									type="email"
									label="Email"
									placeholder="you@example.com"
								/>
								<bo-switch v-model="weeklyDigest" label="Weekly digest" />
							</div>

							<template #footer>
								<bo-button>Save changes</bo-button>
								<bo-button kind="outline" variant="secondary">Cancel</bo-button>
							</template>
						</bo-card>
					</div>
				</div>
				<div class="landing-code vp-doc">
					<slot name="example" />
				</div>
			</div>
		</section>

		<section class="landing-section" aria-labelledby="landing-theming-title">
			<div class="landing-theming">
				<div class="landing-section-heading">
					<h2 id="landing-theming-title">Change the theme with CSS variables</h2>
					<p>
						Override a token once and every component that uses it follows. You don't need a
						configuration file or a build step.
					</p>
				</div>
				<div class="landing-code vp-doc">
					<slot name="theming" />
				</div>
			</div>
		</section>

		<section class="landing-index" aria-label="Documentation sections">
			<article v-for="(section, index) in sections" :key="section.link" class="landing-index-item">
				<p class="landing-index-number" aria-hidden="true">
					{{ String(index + 1).padStart(2, '0') }}
				</p>
				<h2>{{ section.title }}</h2>
				<p class="landing-index-description">{{ section.description }}</p>
				<a :href="withBase(section.link)">
					{{ section.linkText }}
					<span aria-hidden="true">→</span>
				</a>
			</article>
		</section>

		<footer class="landing-footer">
			<p>Released under the MIT License.</p>
			<a href="https://github.com/mrksbnc/bamboo">GitHub</a>
		</footer>
	</main>
</template>

<style scoped>
.landing {
	--landing-width: min(100% - 2 * var(--site-gutter), 68rem);

	display: flex;
	min-height: calc(100dvh - var(--vp-nav-height));
	flex-direction: column;
	background: var(--site-bg);
	color: var(--site-fg);
}

.landing p {
	margin: 0;
}

.landing a:focus-visible {
	border-radius: calc(var(--site-radius) - 0.125rem);
	outline: 2px solid var(--site-focus);
	outline-offset: 2px;
}

.landing-hero {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: clamp(4rem, 12vh, 8rem) var(--site-gutter) 5rem;
	text-align: center;
}

.landing .landing-eyebrow {
	margin-bottom: 1.25rem;
	color: var(--site-subtle);
	font-family: var(--site-mono);
	font-size: 0.6875rem;
	letter-spacing: 0.12em;
	text-transform: uppercase;
}

.landing-title {
	margin: 0;
	font-family: var(--site-serif);
	font-size: clamp(2.5rem, 7vw, 4.75rem);
	font-weight: 400;
	letter-spacing: -0.025em;
	line-height: 1.04;
	text-wrap: balance;
}

.landing-title span {
	display: block;
}

.landing .landing-lead {
	max-width: 34rem;
	margin-top: 1.5rem;
	color: var(--site-muted);
	font-size: 1.0625rem;
	line-height: 1.65;
	text-wrap: pretty;
}

.landing-actions {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 0.75rem;
	margin-top: 2.5rem;
}

.landing-button {
	display: inline-flex;
	height: 2.75rem;
	align-items: center;
	padding: 0 1.25rem;
	border: 1px solid var(--site-line-strong);
	border-radius: var(--site-radius);
	color: var(--site-fg);
	font-size: 0.875rem;
	font-weight: 500;
	text-decoration: none;
	transition:
		background-color var(--site-transition),
		border-color var(--site-transition);
}

.landing-button:hover {
	border-color: var(--site-fg);
}

.landing a.landing-button:focus-visible {
	border-radius: var(--site-radius);
}

.landing-button-primary {
	border-color: var(--site-fg);
	background: var(--site-fg);
	color: var(--site-bg);
}

.landing-button-primary:hover {
	border-color: transparent;
	background: color-mix(in srgb, var(--site-fg) 85%, var(--site-bg));
}

.landing-install {
	width: min(100%, 32rem);
	margin-top: 2rem;
	text-align: start;
}

.landing .landing-install-note {
	margin-top: 0.75rem;
	color: var(--site-muted);
	font-size: 0.8125rem;
	text-align: center;
}

.landing-section {
	width: var(--landing-width);
	margin: 0 auto;
	padding: 4rem 0;
	border-top: 1px solid var(--site-line);
}

.landing-section-heading h2 {
	margin: 0;
	font-family: var(--site-serif);
	font-size: clamp(1.75rem, 3.5vw, 2.25rem);
	font-weight: 400;
	letter-spacing: -0.02em;
	line-height: 1.15;
	text-wrap: balance;
}

.landing-section-heading p {
	max-width: 34rem;
	margin-top: 0.75rem;
	color: var(--site-muted);
	line-height: 1.6;
}

.landing-example {
	display: grid;
	margin-top: 2rem;
	overflow: hidden;
	border: 1px solid var(--site-line);
	border-radius: var(--site-radius);
	grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
}

.landing-preview {
	display: grid;
	padding: 2rem;
	background: var(--bo-background);
	color: var(--bo-foreground);
	place-items: center;
}

.landing-preview-content {
	width: min(100%, 24rem);
}

.landing-example .landing-code {
	min-width: 0;
	border-inline-start: 1px solid var(--site-line);
	background: var(--site-code-bg);
}

.landing-example .landing-code :deep(div[class*='language-']) {
	border: 0;
	border-radius: 0;
}

.landing-theming {
	display: grid;
	align-items: center;
	gap: 2rem 4rem;
	grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
}

.landing-theming .landing-code {
	min-width: 0;
}

.landing-index {
	display: grid;
	width: var(--landing-width);
	margin: 0 auto;
	border-top: 1px solid var(--site-line);
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
}

.landing-index-item {
	padding: 2.5rem 2rem 3rem 0;
}

.landing .landing-index-number {
	color: var(--site-subtle);
	font-family: var(--site-mono);
	font-size: 0.75rem;
}

.landing-index-item h2 {
	margin: 1rem 0 0.75rem;
	font-family: var(--site-serif);
	font-size: 1.5rem;
	font-weight: 400;
	letter-spacing: -0.015em;
	line-height: 1.2;
}

.landing-index-description {
	color: var(--site-muted);
	line-height: 1.6;
}

.landing-index-item a {
	display: inline-block;
	margin-top: 1.25rem;
	color: var(--site-fg);
	font-size: 0.875rem;
	text-underline-offset: 0.25em;
}

.landing-index-item a:hover {
	text-decoration: underline;
}

.landing-footer {
	display: flex;
	width: var(--landing-width);
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 0.5rem 1.5rem;
	margin: auto auto 0;
	padding: 1.5rem 0 2rem;
	border-top: 1px solid var(--site-line);
	color: var(--site-subtle);
	font-size: 0.8125rem;
}

.landing-footer a:hover {
	color: var(--site-fg);
	text-decoration: underline;
	text-underline-offset: 0.25em;
}

@media (max-width: 767px) {
	.landing-example,
	.landing-theming {
		grid-template-columns: minmax(0, 1fr);
	}

	.landing-preview {
		padding: 1.5rem 1.25rem;
	}

	.landing-example .landing-code {
		border-block-start: 1px solid var(--site-line);
		border-inline-start: 0;
	}
}
</style>
