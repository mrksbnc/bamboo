---
title: Checkbox
description: Kétállapotú űrlapvezérlő bejelölt, nem bejelölt és határozatlan állapottal.
category: form
tags: [checkbox, form, input, validation]
---

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { BoCheckbox } from '@mrksbnc/bamboo-vue';

const accepted = ref(false);
const items = reactive([
	{ label: 'Inbox', checked: true },
	{ label: 'Drafts', checked: false },
]);
const allChecked = computed(() => items.every((item) => item.checked));
const someChecked = computed(() => !allChecked.value && items.some((item) => item.checked));

function checkAll(value: boolean): void {
	items.forEach((item) => {
		item.checked = value;
	});
}

const basicExample = `<bo-checkbox v-model="accepted" label="Accept the terms" />`;

const indeterminateExample = `<bo-checkbox
  :model-value="allChecked"
  :indeterminate="someChecked"
  label="Select all"
  @update:model-value="checkAll"
/>
<bo-checkbox v-for="item in items" :key="item.label" v-model="item.checked" :label="item.label" />`;

const statesExample = `<bo-checkbox label="Accept the terms" required />
<bo-checkbox label="Subscribe" hint="We send at most one email a week." />
<bo-checkbox label="Accept the terms" required error="You must accept the terms." />
<bo-checkbox label="Disabled" disabled />`;

const sizesExample = `<bo-checkbox size="sm" :model-value="true" label="Small" />
<bo-checkbox :model-value="true" label="Default" />
<bo-checkbox size="lg" :model-value="true" label="Large" />`;
</script>

# Checkbox

A `bo-checkbox` egy natív jelölőnégyzet-beviteli mezőt foglal magába címkével, súgószöveggel, kötelezőségi jelöléssel és határozatlan állapottal.

## Használat {#usage}

A bejelölt állapotot a `v-model` direktívával kötheti. A modell alapértelmezett értéke `false`.

<ExampleFrame :code="basicExample">
  <bo-checkbox v-model="accepted" label="Accept the terms" />
</ExampleFrame>

## Határozatlan állapot {#indeterminate-state}

Ha beállítja az `indeterminate` propot, a jelölőnégyzet mínuszjelet jelenít meg, a natív beviteli mező pedig vegyes állapotot jelez a kisegítő technológiák felé. A vegyes állapot elsőbbséget élvez a bejelölt állapottal szemben, és a modell változásakor is szinkronban marad. Egy kattintás törli, és kibocsátja az `update:indeterminate` eseményt, így a `v-model:indeterminate` direktívával is kötheti.

Gyakori felhasználási mód egy olyan jelölőnégyzet, amely a lista összes elemét kijelöli:

<ExampleFrame :code="indeterminateExample">
  <div class="grid gap-3">
    <bo-checkbox
      :model-value="allChecked"
      :indeterminate="someChecked"
      label="Select all"
      @update:model-value="checkAll"
    />
    <bo-checkbox v-for="item in items" :key="item.label" v-model="item.checked" :label="item.label" />
  </div>
</ExampleFrame>

## Érvényesítés és állapotok {#validation-and-states}

Ha beállítja a `required` propot, a natív beviteli mező kötelező lesz, és a címke piros csillagot jelenít meg. Ha beállítja az `error` propot, a négyzet destruktív szegélyt kap, a beviteli mező `aria-invalid="true"` attribútumot kap, és az üzenet a `hint` helyére kerül. Ha beállítja a `disabled` propot, a négyzet és a címke halványabban jelenik meg.

<ExampleFrame :code="statesExample">
  <div class="grid gap-4">
    <bo-checkbox label="Accept the terms" required />
    <bo-checkbox label="Subscribe" hint="We send at most one email a week." />
    <bo-checkbox label="Accept the terms" required error="You must accept the terms." />
    <bo-checkbox label="Disabled" disabled />
  </div>
</ExampleFrame>

## Méretek {#sizes}

A négyzet alapértelmezés szerint 1 rem méretű. 0,875 rem mérethez állítsa a `size` propot `sm` értékre, 1,25 rem mérethez pedig `lg` értékre.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-checkbox size="sm" :model-value="true" label="Small" />
    <bo-checkbox :model-value="true" label="Default" />
    <bo-checkbox size="lg" :model-value="true" label="Large" />
  </div>
</ExampleFrame>

Ha a `label` nem elegendő, helyezze a saját címketartalmát az alapértelmezett slotba.

## Akadálymentesség {#accessibility}

- A vezérlő egy `label` elemen belüli natív jelölőnégyzet, így a címkére kattintva is átváltható.
- Ha nincs látható címke, állítsa be az `aria-label` attribútumot. A Bamboo csak a beviteli mezőre helyezi.
- A súgószöveg vagy a hibaüzenet az `aria-describedby` attribútumon keresztül kapcsolódik a beviteli mezőhöz, az `ariaDescribedBy` propban átadott azonosítókkal együtt.
- A kötelezőségi jelölés rejtve marad a kisegítő technológiák elől, mert a natív `required` attribútum már bejelenti.

## API-referencia {#api-reference}

### Propok {#props}

| Prop              | Típus                       | Alapértelmezett        | Leírás                                                                                                       |
| ----------------- | --------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| `id`              | `string`                    | Automatikusan generált | A natív beviteli mező azonosítója.                                                                           |
| `dataTestId`      | `string`                    | Automatikusan generált | A natív beviteli mező teszt azonosítója.                                                                     |
| `modelValue`      | `boolean`                   | `false`                | A bejelölt állapot. A `v-model` direktívával kösse hozzá.                                                    |
| `indeterminate`   | `boolean`                   | `false`                | Ha `true`, a jelölőnégyzet vegyes állapotot jelenít meg. A `v-model:indeterminate` direktívával kösse hozzá. |
| `label`           | `string`                    | -                      | A látható címke szövege.                                                                                     |
| `size`            | `'sm' \| 'default' \| 'lg'` | `'default'`            | A négyzet mérete.                                                                                            |
| `required`        | `boolean`                   | `false`                | Ha `true`, a jelölőnégyzet kötelező, és a címke kötelezőségi jelölést jelenít meg.                           |
| `hint`            | `string`                    | -                      | A jelölőnégyzet alatti súgószöveg. Rejtve marad, amíg az `error` be van állítva.                             |
| `error`           | `string`                    | -                      | A jelölőnégyzet alatti hibaüzenet. Ha be van állítva, a jelölőnégyzet érvénytelenként van megjelölve.        |
| `disabled`        | `boolean`                   | `false`                | Ha `true`, a jelölőnégyzet nem kerülhet fókuszba, és nem módosítható.                                        |
| `name`            | `string`                    | -                      | A név, amelyet a jelölőnégyzet az űrlapjával együtt elküld.                                                  |
| `value`           | `string`                    | -                      | Az érték, amelyet a jelölőnégyzet bejelölt állapotban az űrlapjával együtt elküld.                           |
| `role`            | `string`                    | -                      | A natív beviteli mező ARIA-szerepköre.                                                                       |
| `ariaLabel`       | `string`                    | -                      | A jelölőnégyzet akadálymentes neve. Akkor használja, ha nincs látható címke.                                 |
| `ariaDescribedBy` | `string`                    | -                      | A jelölőnégyzetet leíró további elemek azonosítói.                                                           |
| `ariaInvalid`     | `boolean \| string`         | -                      | Hibaüzenet nélkül érvénytelenként jelöli meg a jelölőnégyzetet.                                              |

### Események {#events}

| Esemény                | Adat      | Leírás                                                                                       |
| ---------------------- | --------- | -------------------------------------------------------------------------------------------- |
| `update:modelValue`    | `boolean` | A jelölőnégyzet a bejelölt állapot megváltozásakor bocsátja ki.                              |
| `update:indeterminate` | `boolean` | A jelölőnégyzet `false` értékkel bocsátja ki, amikor egy kattintás törli a vegyes állapotot. |

### Slotok {#slots}

| Név       | Leírás                                                         |
| --------- | -------------------------------------------------------------- |
| `default` | A négyzet melletti, a `label` alatt megjelenő egyéni tartalom. |
