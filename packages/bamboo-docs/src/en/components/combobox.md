---
title: Combobox
description: Choose one or several options from a searchable list.
category: form
tags:
  - combobox
  - autocomplete
  - select
  - search
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCombobox, BoField } from '@mrksbnc/bamboo-vue';

const framework = ref<string>();
const picked = ref(['nuxt', 'astro']);
const zone = ref('cet');

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'svelte', label: 'SvelteKit' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' },
];

const zones = [
  { value: 'cet', label: 'Budapest', description: 'UTC+1', group: 'Europe', keywords: ['Hungary'] },
  { value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
  { value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
];

const basicExample = `<bo-combobox
  v-model="framework"
  :options="[
    { value: 'next', label: 'Next.js' },
    { value: 'svelte', label: 'SvelteKit' },
    { value: 'nuxt', label: 'Nuxt' },
    { value: 'astro', label: 'Astro' },
  ]"
  clearable
  aria-label="Framework"
  placeholder="Select framework..."
  search-placeholder="Search framework..."
/>`;

const multipleExample = `<bo-combobox
  v-model="picked"
  :options="frameworks"
  multiple
  aria-label="Frameworks"
/>`;

const groupExample = `<bo-field v-slot="field" label="Time zone">
  <bo-combobox
    v-bind="field"
    v-model="zone"
    :options="[
      {
        value: 'cet',
        label: 'Budapest',
        description: 'UTC+1',
        group: 'Europe',
        keywords: ['Hungary'],
      },
      { value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
      { value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
    ]"
    full-width
  />
</bo-field>`;
</script>

# Combobox

Use `bo-combobox` for a choice from a list that is long enough to search. For a short list, use [`bo-select`](./select). For actions, use [`bo-command`](./command).

## Basic usage

Set `clearable` to let people remove their choice.

<ExampleFrame :code="basicExample">
  <bo-combobox
    v-model="framework"
    :options="frameworks"
    clearable
    aria-label="Framework"
    placeholder="Select framework..."
    search-placeholder="Search framework..."
  />
</ExampleFrame>

## Several values

With `multiple`, the value is a list and the panel stays open after each choice.

<ExampleFrame :code="multipleExample">
  <bo-combobox v-model="picked" :options="frameworks" multiple aria-label="Frameworks" />
</ExampleFrame>

## Groups in a field

Options with the same `group` are listed under one heading. Put the combobox in a [`bo-field`](./field) to add a label, a description or an error.

<ExampleFrame :code="groupExample">
  <bo-field v-slot="field" class="max-w-xs" label="Time zone">
    <bo-combobox v-bind="field" v-model="zone" :options="zones" full-width />
  </bo-field>
</ExampleFrame>

## Search on a server

Set `:should-filter="false"`, bind `v-model:search`, and replace `options` with the result of each request.

## Accessibility

- The trigger has the `combobox` role and opens a panel with a search field and a list. Focus moves to the search field, and returns to the trigger when the panel closes.
- Arrow Up and Arrow Down open the panel and move between options, Enter chooses an option, and Escape closes the panel.
- Give the trigger a name with a label or with `aria-label`.

## API reference

### Props

| Prop                | Type                                       | Default               | Description                                            |
| ------------------- | ------------------------------------------ | --------------------- | ------------------------------------------------------ |
| `v-model`           | `string \| number \| (string \| number)[]` | `undefined`           | Selected value, or the list of values with `multiple`. |
| `v-model:open`      | `boolean`                                  | `false`               | Open state.                                            |
| `v-model:search`    | `string`                                   | `''`                  | Search text. It's cleared when the panel opens.        |
| `options`           | `BoComboboxOption[]`                       | Required              | Options to choose from.                                |
| `multiple`          | `boolean`                                  | `false`               | Allows several values.                                 |
| `clearable`         | `boolean`                                  | `false`               | Removes the choice if it's chosen again.               |
| `filter`            | `BoCommandFilter`                          | Every word            | Decides which options match.                           |
| `shouldFilter`      | `boolean`                                  | `true`                | Hides the options that don't match.                    |
| `placeholder`       | `string`                                   | `'Select an option'`  | Trigger text while nothing is selected.                |
| `searchPlaceholder` | `string`                                   | `'Search'`            | Placeholder and accessible name of the search field.   |
| `emptyText`         | `string`                                   | `'No results found.'` | Text if no option matches.                             |
| `size`              | `'sm' \| 'default' \| 'lg'`                | `'default'`           | Trigger height.                                        |
| `fullWidth`         | `boolean`                                  | `false`               | Fills the width of the container.                      |
| `disabled`          | `boolean`                                  | `false`               | Prevents focus and opening.                            |
| `required`          | `boolean`                                  | `false`               | Sets `aria-required`.                                  |
| `name`              | `string`                                   | `undefined`           | Name of the hidden inputs that submit the value.       |
| `ariaLabel`         | `string`                                   | `undefined`           | Accessible name of the trigger.                        |
| `ariaLabelledBy`    | `string`                                   | `undefined`           | Ids of the elements that label the trigger.            |
| `ariaDescribedBy`   | `string`                                   | `undefined`           | Ids of the elements that describe the trigger.         |
| `ariaInvalid`       | `boolean \| 'true' \| 'false'`             | `undefined`           | Invalid state.                                         |
| `id`                | `string`                                   | Autogenerated         | Id of the trigger.                                     |
| `dataTestId`        | `string`                                   | Autogenerated         | Test id attribute.                                     |

### Option

| Property      | Type               | Description                                      |
| ------------- | ------------------ | ------------------------------------------------ |
| `value`       | `string \| number` | Value of the option. It must be unique.          |
| `label`       | `string`           | Visible text.                                    |
| `description` | `string`           | Supporting text below the label.                 |
| `keywords`    | `string[]`         | Extra words that the search finds the option by. |
| `group`       | `string`           | Heading that the option is listed under.         |
| `disabled`    | `boolean`          | Prevents choosing the option.                    |

### Slots

| Slot     | Description                                             |
| -------- | ------------------------------------------------------- |
| `value`  | Text of the trigger. Receives the selected `options`.   |
| `option` | Content of an option. Receives `option` and `selected`. |
