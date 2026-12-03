<template>
	<fixture-row title="vertical: label, description, error, error list, required, disabled">
		<div class="w-[380px]">
			<bo-field-group>
				<bo-field
					v-slot="field"
					label="Display name"
					description="Other members see this name."
					required
				>
					<bo-input v-bind="field" full-width placeholder="Ada Lovelace" />
				</bo-field>
				<bo-field v-slot="field" label="Email" error="Enter a valid email address.">
					<bo-input v-bind="field" full-width model-value="ada@" />
				</bo-field>
				<bo-field v-slot="field" label="Password" :error="passwordErrors">
					<bo-input v-bind="field" full-width type="password" model-value="abc" />
				</bo-field>
				<bo-field v-slot="field" label="Workspace" description="Set by your admin." disabled>
					<bo-input v-bind="field" full-width model-value="acme" />
				</bo-field>
			</bo-field-group>
		</div>
	</fixture-row>
	<fixture-row title="horizontal: control at the end, control at the start, with and without text">
		<div class="w-[380px]">
			<bo-field-group>
				<bo-field
					v-slot="field"
					orientation="horizontal"
					label="Weekly digest"
					description="One email each Monday."
				>
					<bo-switch v-bind="field" />
				</bo-field>
				<bo-field v-slot="field" orientation="horizontal" label="Product news">
					<bo-switch v-bind="field" :model-value="true" />
				</bo-field>
				<bo-field
					v-slot="field"
					orientation="horizontal"
					control-position="start"
					label="Accept the terms"
					error="Accept the terms to continue."
				>
					<bo-checkbox v-bind="field" />
				</bo-field>
			</bo-field-group>
		</div>
	</fixture-row>
	<fixture-row title="responsive: narrow and wide group">
		<div class="w-[300px]">
			<bo-field-group>
				<bo-field v-slot="field" orientation="responsive" label="Name" description="Full name.">
					<bo-input v-bind="field" full-width />
				</bo-field>
			</bo-field-group>
		</div>
		<div class="w-[560px]">
			<bo-field-group>
				<bo-field v-slot="field" orientation="responsive" label="Name" description="Full name.">
					<bo-input v-bind="field" />
				</bo-field>
			</bo-field-group>
		</div>
	</fixture-row>
	<fixture-row title="field set, legend variants, separator, disabled">
		<div class="w-[380px]">
			<bo-field-set legend="Delivery address" description="Where the order goes.">
				<bo-field-group>
					<bo-field v-slot="field" label="Street">
						<bo-input v-bind="field" full-width />
					</bo-field>
					<bo-field-separator label="Or pick up" />
					<bo-field v-slot="field" label="Store">
						<bo-input v-bind="field" full-width />
					</bo-field>
					<bo-field-separator />
				</bo-field-group>
			</bo-field-set>
		</div>
		<div class="w-[300px]">
			<bo-field-set legend="Columns" legend-variant="label" disabled>
				<bo-field
					v-slot="field"
					orientation="horizontal"
					control-position="start"
					label="Status"
					disabled
				>
					<bo-checkbox v-bind="field" />
				</bo-field>
			</bo-field-set>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import {
	BoCheckbox,
	BoField,
	BoFieldGroup,
	BoFieldSeparator,
	BoFieldSet,
	BoInput,
	BoSwitch,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const passwordErrors = ['Use at least 8 characters.', 'Use at least one number.'];
</script>
