<template>
	<fixture-row title="inline addons: icon, text, button, kbd">
		<div class="grid w-[380px] gap-4">
			<bo-input-group aria-label="Search">
				<bo-input placeholder="Search..." full-width aria-label="Search" />
				<bo-input-group-addon><bo-icon icon="search" /></bo-input-group-addon>
				<bo-input-group-addon align="inline-end">12 results</bo-input-group-addon>
			</bo-input-group>
			<bo-input-group aria-label="Website">
				<bo-input-group-addon>https://</bo-input-group-addon>
				<bo-input placeholder="example.com" full-width aria-label="Website" />
				<bo-input-group-addon align="inline-end">
					<bo-button size="xs" kind="ghost" variant="secondary">Copy</bo-button>
				</bo-input-group-addon>
			</bo-input-group>
			<bo-input-group aria-label="Find">
				<bo-input placeholder="Find" full-width aria-label="Find" />
				<bo-input-group-addon align="inline-end"><bo-kbd>⌘K</bo-kbd></bo-input-group-addon>
			</bo-input-group>
		</div>
	</fixture-row>
	<fixture-row title="invalid, disabled">
		<div class="grid w-[380px] gap-4">
			<bo-input-group aria-label="Price">
				<bo-input-group-addon>$</bo-input-group-addon>
				<bo-input model-value="-4" state="invalid" full-width aria-label="Price" />
				<bo-input-group-addon align="inline-end">USD</bo-input-group-addon>
			</bo-input-group>
			<bo-input-group aria-label="Price, disabled">
				<bo-input-group-addon>$</bo-input-group-addon>
				<bo-input model-value="12" disabled full-width aria-label="Price, disabled" />
				<bo-input-group-addon align="inline-end">USD</bo-input-group-addon>
			</bo-input-group>
		</div>
	</fixture-row>
	<fixture-row title="block addons with an input and a textarea">
		<div class="grid w-[380px] gap-4">
			<bo-input-group aria-label="Name">
				<bo-input placeholder="Ada Lovelace" full-width aria-label="Name" />
				<bo-input-group-addon align="block-start">Full name</bo-input-group-addon>
			</bo-input-group>
			<bo-input-group aria-label="Message">
				<bo-textarea placeholder="Write a message" aria-label="Message" />
				<bo-input-group-addon align="block-end">
					<span>120 characters left</span>
					<bo-button class="ms-auto" size="xs">Send</bo-button>
				</bo-input-group-addon>
			</bo-input-group>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import {
	BoButton,
	BoIcon,
	BoInput,
	BoInputGroup,
	BoInputGroupAddon,
	BoKbd,
	BoTextarea,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';
</script>
