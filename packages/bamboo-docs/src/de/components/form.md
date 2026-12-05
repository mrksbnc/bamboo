---
title: Form
description: Bauen Sie native Formulare mit gemeinsamer Meldungslogik für Felder auf.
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

Verwenden Sie `bo-form` als Formularelement und `bo-form-field`, um eine Beschriftung, ein Steuerelement, eine Beschreibung und einen Fehler in dieser Reihenfolge zu gruppieren.

## Verwendung {#usage}

`bo-form-field` übergibt `id`, `ariaDescribedBy` und `ariaInvalid` an seinen Standard-Slot. Binden Sie diese Werte an das Steuerelement, damit die Beschriftung darauf verweist und Screenreader seine Beschreibung und seinen Fehler ankündigen. Bamboo-Steuerelemente, die mehrere Eingabefelder rendern, etwa `bo-input-otp`, setzen `id` auf das erste Eingabefeld, sodass die Beschriftung weiterhin darauf verweist.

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

## Fehlerzustand {#error-state}

Wenn Sie `error` setzen, zeigt das Feld die Meldung unter dem Steuerelement, färbt die Beschriftung in der Destructive-Farbe und übergibt `ariaInvalid: 'true'` an den Slot. Bamboo-Steuerelemente, die diesen Wert erhalten, rendern den Rahmen für ungültige Werte.

<ExampleFrame :code="errorExample">
  <div class="w-full max-w-md">
    <bo-form-field v-slot="{ id, ariaDescribedBy, ariaInvalid }" label="Password" error="Use at least 8 characters." required>
      <bo-input :id="id" :aria-described-by="ariaDescribedBy" :aria-invalid="ariaInvalid" type="password" required />
    </bo-form-field>
  </div>
</ExampleFrame>

## API {#api}

### Props und Events von `BoForm` {#boform-props-and-events}

| Name                | Art                          | Standardwert        | Beschreibung                                                                    |
| ------------------- | ---------------------------- | ------------------- | ------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`                     | Automatisch erzeugt | Die ID und die Test-ID des Formulars.                                           |
| `ariaLabel`         | `string`                     | -                   | Der zugängliche Name des Formulars.                                             |
| `novalidate`        | `boolean`                    | `false`             | Bei `true` überspringt der Browser beim Absenden seine integrierte Validierung. |
| `submit`            | `(event: SubmitEvent)` Event | -                   | Das Formular wurde abgesendet.                                                  |
| `reset`             | `(event: Event)` Event       | -                   | Das Formular wurde zurückgesetzt.                                               |
| `default`           | Slot                         | -                   | Die Felder und Aktionen.                                                        |

### Props und Slot von `BoFormField` {#boformfield-props-and-slot}

| Name                | Art         | Standardwert                           | Beschreibung                                                                                                                |
| ------------------- | ----------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`    | Automatisch erzeugt                    | Die ID und die Test-ID des Felds. Die ID des Steuerelements lautet `<id>-control`.                                          |
| `label`             | `string`    | -                                      | Die sichtbare Beschriftung.                                                                                                 |
| `description`       | `string`    | -                                      | Der ergänzende Text unter dem Steuerelement.                                                                                |
| `error`             | `string`    | -                                      | Die Fehlermeldung unter dem Steuerelement. Wenn Sie sie setzen, wird die Beschriftung in der Destructive-Farbe dargestellt. |
| `required`          | `boolean`   | `false`                                | Bei `true` zeigt die Beschriftung eine Pflichtfeldmarkierung.                                                               |
| `disabled`          | `boolean`   | `false`                                | Bei `true` ist jedes Steuerelement im Feld deaktiviert, und die Beschriftung wird abgeblendet.                              |
| `default`           | Scoped Slot | `{ id, ariaDescribedBy, ariaInvalid }` | Das Steuerelement. Binden Sie die Slot-Werte daran.                                                                         |
