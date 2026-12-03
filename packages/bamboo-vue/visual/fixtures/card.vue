<template>
	<fixture-row title="title, description, body and footer">
		<div class="w-[380px]">
			<bo-card title="Project settings" description="Manage access and notifications.">
				<p class="m-0">Choose which updates you receive.</p>
				<template #footer>
					<bo-button size="sm">Save changes</bo-button>
				</template>
			</bo-card>
		</div>
		<div class="w-[380px]">
			<bo-card title="Invite team">
				<p class="m-0">Send an invitation to a teammate.</p>
				<template #footer>
					<bo-button kind="outline" size="sm">Cancel</bo-button>
					<bo-button size="sm">Send invite</bo-button>
				</template>
			</bo-card>
		</div>
	</fixture-row>
	<fixture-row title="headerless body only, custom header slot">
		<div class="w-[380px]">
			<bo-card>
				<p class="m-0 font-medium">A headerless card</p>
				<p class="m-0">Use the body slot when a generated title is not needed.</p>
			</bo-card>
		</div>
		<div class="w-[380px]">
			<bo-card>
				<template #header>
					<div class="flex items-center justify-between gap-4">
						<div>
							<p class="m-0 font-semibold">Custom header</p>
							<p class="m-0 text-sm text-neutral-500">Header content is fully controlled.</p>
						</div>
						<bo-button size="sm" kind="outline">Edit</bo-button>
					</div>
				</template>
				<p class="m-0">Custom header content can contain actions or other layout.</p>
			</bo-card>
		</div>
	</fixture-row>
	<fixture-row title="media slot: with header and body, media only">
		<div class="w-[380px]">
			<bo-card title="Mountain retreat" description="Booked for 18-21 March 2026.">
				<template #media>
					<img :src="avatarUrl" alt="" class="block h-40 w-full object-cover" />
				</template>
				<p class="m-0 pt-6">Three nights, two guests.</p>
				<template #footer>
					<bo-button size="sm" kind="outline">Details</bo-button>
				</template>
			</bo-card>
		</div>
		<div class="w-[380px]">
			<bo-card>
				<template #media>
					<div class="h-40 bg-gradient-to-br from-blue-500 to-violet-600" />
				</template>
			</bo-card>
		</div>
	</fixture-row>
	<fixture-row title="title only, description only, footer only, empty">
		<div class="w-[220px]">
			<bo-card title="Title only" />
		</div>
		<div class="w-[220px]">
			<bo-card description="Description only." />
		</div>
		<div class="w-[220px]">
			<bo-card>
				<template #footer>
					<bo-button size="sm">Footer only</bo-button>
				</template>
			</bo-card>
		</div>
		<div class="w-[220px]">
			<bo-card aria-label="Empty card" />
		</div>
	</fixture-row>
	<fixture-row title="long text">
		<div class="w-[380px]">
			<bo-card
				title="A very long card title that keeps going to show how the title wraps across lines"
				description="A long description. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
			>
				<p class="m-0">
					Body text. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat.
					Averylongunbrokenwordthatcannotwrapanywhereatallinsidethecard.
				</p>
			</bo-card>
		</div>
		<div class="w-[380px]">
			<bo-card title="Usage">
				<div class="grid gap-3">
					<p class="m-0">Monthly usage is shown here.</p>
					<div class="h-2 rounded-full bg-neutral-200">
						<div class="h-2 w-3/4 rounded-full bg-blue-600" />
					</div>
				</div>
			</bo-card>
		</div>
	</fixture-row>
	<fixture-row title="header action">
		<div class="w-[380px]">
			<bo-card title="Sign in" description="Enter your email address to sign in to your account.">
				<template #action><bo-button kind="link" size="sm">Sign up</bo-button></template>
				<p class="m-0">The form goes here.</p>
			</bo-card>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import avatarUrl from '../../src/components/bo-avatar/avatar.png';
import { BoButton, BoCard } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
