---
title: Form
description: Natív űrlapok összeállítása közös mezőüzenetekkel.
category: form
tags: [form, validation]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoForm, BoFormField, BoInput, BoInputOtp } from '@mrksbnc/bamboo-vue';

const email = ref('');
const code = ref('');
const submitted = ref(false);
const example = `<div class="grid w-full max-w-md gap-3">
  <bo-form @submit.prevent="submitted = true">
    <bo-form-field
      v-slot="{ id, ariaDescribedBy, ariaInvalid }"
      label="Email"
      description="Use your work address."
      required
    >
      <bo-input
        :id="id"
        v-model="email"
        :aria-described-by="ariaDescribedBy"
        :aria-invalid="ariaInvalid"
        type="email"
        required
      />
    </bo-form-field>
    <bo-form-field v-slot="{ id, ariaDescribedBy, ariaInvalid }" label="Verification code">
      <bo-input-otp
        :id="id"
        v-model="code"
        :aria-described-by="ariaDescribedBy"
        :aria-invalid="ariaInvalid"
      />
    </bo-form-field>
    <div>
      <bo-button type="submit">Save</bo-button>
    </div>
  </bo-form>
  <span class="text-sm text-bo-muted-foreground">{{ submitted ? 'Saved' : 'Not submitted' }}</span>
</div>`;
const errorExample = `<div class="w-full max-w-md">
  <bo-form-field
    v-slot="{ id, ariaDescribedBy, ariaInvalid }"
    label="Password"
    error="Use at least 8 characters."
    required
  >
    <bo-input
      :id="id"
      :aria-described-by="ariaDescribedBy"
      :aria-invalid="ariaInvalid"
      type="password"
      required
    />
  </bo-form-field>
</div>`;
</script>

# Form

Használja a `bo-form` komponenst űrlapelemként, a `bo-form-field` komponenst pedig egy címke, egy vezérlő, egy leírás és egy hibaüzenet csoportosítására, ebben a sorrendben.

## Használat {#usage}

A `bo-form-field` az `id`, az `ariaDescribedBy` és az `ariaInvalid` értéket adja át az alapértelmezett slotjának. Kösse ezeket a vezérlőhöz, hogy a címke rá mutasson, a képernyőolvasók pedig bejelentsék a leírását és a hibaüzenetét. A több beviteli mezőt renderelő Bamboo-vezérlők, például a `bo-input-otp`, az `id` értéket az első beviteli mezőre teszik, így a címke továbbra is arra mutat.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-md gap-3">
    <bo-form @submit.prevent="submitted = true">
      <bo-form-field v-slot="{ id, ariaDescribedBy, ariaInvalid }" label="Email" description="Use your work address." required>
        <bo-input :id="id" v-model="email" :aria-described-by="ariaDescribedBy" :aria-invalid="ariaInvalid" type="email" required />
      </bo-form-field>
      <bo-form-field v-slot="{ id, ariaDescribedBy, ariaInvalid }" label="Verification code">
        <bo-input-otp :id="id" v-model="code" :aria-described-by="ariaDescribedBy" :aria-invalid="ariaInvalid" />
      </bo-form-field>
      <div>
        <bo-button type="submit">Save</bo-button>
      </div>
    </bo-form>
    <span class="text-sm text-bo-muted-foreground">{{ submitted ? 'Saved' : 'Not submitted' }}</span>
  </div>
</ExampleFrame>

## Hibaállapot {#error-state}

Ha beállítja az `error` propot, a mező a vezérlő alatt megjeleníti az üzenetet, a címkét destruktív színűre váltja, és az `ariaInvalid: 'true'` értéket adja át a slotnak. Az ezt megkapó Bamboo-vezérlők az érvénytelen állapot szegélyével jelennek meg.

<ExampleFrame :code="errorExample">
  <div class="w-full max-w-md">
    <bo-form-field v-slot="{ id, ariaDescribedBy, ariaInvalid }" label="Password" error="Use at least 8 characters." required>
      <bo-input :id="id" :aria-described-by="ariaDescribedBy" :aria-invalid="ariaInvalid" type="password" required />
    </bo-form-field>
  </div>
</ExampleFrame>

## API {#api}

### `BoForm` propok és események {#boform-props-and-events}

| Név                 | Fajta                          | Alapértelmezett        | Leírás                                                             |
| ------------------- | ------------------------------ | ---------------------- | ------------------------------------------------------------------ |
| `id` / `dataTestId` | `string`                       | Automatikusan generált | Az űrlap azonosítója és teszt azonosítója.                         |
| `ariaLabel`         | `string`                       | -                      | Az űrlap akadálymentes neve.                                       |
| `novalidate`        | `boolean`                      | `false`                | Ha `true`, a böngésző beküldéskor kihagyja a beépített validálást. |
| `submit`            | `(event: SubmitEvent)` esemény | -                      | Az űrlapot beküldték.                                              |
| `reset`             | `(event: Event)` esemény       | -                      | Az űrlapot alaphelyzetbe állították.                               |
| `default`           | slot                           | -                      | A mezők és a műveletek.                                            |

### `BoFormField` propok és slot {#boformfield-props-and-slot}

| Név                 | Fajta       | Alapértelmezett                        | Leírás                                                                          |
| ------------------- | ----------- | -------------------------------------- | ------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`    | Automatikusan generált                 | A mező azonosítója és teszt azonosítója. A vezérlő azonosítója `<id>-control`.  |
| `label`             | `string`    | -                                      | A látható címke.                                                                |
| `description`       | `string`    | -                                      | A vezérlő alatti kiegészítő szöveg.                                             |
| `error`             | `string`    | -                                      | A vezérlő alatti hibaüzenet. Ha beállítja, a címke destruktív színűre vált.     |
| `required`          | `boolean`   | `false`                                | Ha `true`, a címke a kötelező mező jelölőjét jeleníti meg.                      |
| `disabled`          | `boolean`   | `false`                                | Ha `true`, a mező minden vezérlője letiltott, és a címke halványan jelenik meg. |
| `default`           | scoped slot | `{ id, ariaDescribedBy, ariaInvalid }` | A vezérlő. Kösse hozzá a slot értékeit.                                         |
