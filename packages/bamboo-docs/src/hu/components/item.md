---
title: Item
description: Cím, leírás, média és műveletek megjelenítése egyetlen sorban.
category: display
tags:
  - item
  - list
  - row
outline: deep
---

<script setup lang="ts">
import { BoAvatar, BoButton, BoIcon, BoItem, BoItemGroup, BoSeparator } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-item
  variant="outline"
  title="Two-factor authentication"
  description="Confirm each sign-in with your phone."
>
  <template #actions>
    <bo-button size="sm" kind="outline">Enable</bo-button>
  </template>
</bo-item>`;

const mediaExample = `<bo-item
  variant="outline"
  media-variant="icon"
  title="Security alert"
  description="New sign-in from an unknown device."
>
  <template #media><bo-icon icon="shield" /></template>
</bo-item>`;

const linkExample = `<bo-item
  variant="outline"
  size="sm"
  title="Visit the documentation"
  href="#link"
>
  <template #actions>
    <bo-icon icon="chevron_right" size="sm" />
  </template>
</bo-item>`;

const groupExample = `<bo-item-group aria-label="Members">
  <bo-item title="Ada" description="Owner">
    <template #media><bo-avatar label="AD" /></template>
  </bo-item>
  <bo-separator decorative />
  <bo-item title="Grace" description="Editor">
    <template #media><bo-avatar label="GR" /></template>
  </bo-item>
</bo-item-group>`;
</script>

# Item

A `bo-item` komponenst egy lista sorához, egy beállításhoz vagy egy értesítéshez használja. Fejléccel és törzzsel rendelkező tartalomblokkhoz a [`bo-card`](./card) komponenst használja.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-item
    class="max-w-md"
    variant="outline"
    title="Two-factor authentication"
    description="Confirm each sign-in with your phone."
  >
    <template #actions><bo-button size="sm" kind="outline">Enable</bo-button></template>
  </bo-item>
</ExampleFrame>

Látható felülethez állítsa a `variant` propot `outline` vagy `muted` értékre, sűrűbb sorhoz pedig állítsa be a `size="sm"` attribútumot.

## Média {#media}

Ha egy ikon köré négyzetet szeretne rajzolni, állítsa be a `media-variant="icon"` attribútumot, ha pedig egy képet négyzetre szeretne vágni, a `media-variant="image"` attribútumot. Avatarhoz nincs szükség médiaváltozatra.

<ExampleFrame :code="mediaExample">
  <bo-item
    class="max-w-md"
    variant="outline"
    media-variant="icon"
    title="Security alert"
    description="New sign-in from an unknown device."
  >
    <template #media><bo-icon icon="shield" /></template>
  </bo-item>
</ExampleFrame>

## Hivatkozás {#link}

Ha a teljes elemet hivatkozássá szeretné tenni, állítsa be a `href` propot. A cím a hivatkozás szövege, ezért a `href` használatához cím szükséges. Az `actions` slotban lévő gombok elkülönülnek a hivatkozástól.

<ExampleFrame :code="linkExample">
  <bo-item class="max-w-md" variant="outline" size="sm" title="Visit the documentation" href="#link">
    <template #actions><bo-icon icon="chevron_right" size="sm" /></template>
  </bo-item>
</ExampleFrame>

## Csoport {#group}

Ha az elemekből listát szeretne készíteni, foglalja őket egy `bo-item-group` elembe.

<ExampleFrame :code="groupExample">
  <bo-item-group class="max-w-md" aria-label="Members">
    <bo-item title="Ada" description="Owner">
      <template #media><bo-avatar label="AD" /></template>
    </bo-item>
    <bo-separator decorative />
    <bo-item title="Grace" description="Editor">
      <template #media><bo-avatar label="GR" /></template>
    </bo-item>
  </bo-item-group>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A `bo-item-group` szerepköre `list`, a benne lévő elemek szerepköre pedig `listitem`. A lista megnevezéséhez állítsa be az `aria-label` attribútumot.
- A cím szövegként jelenik meg, nem címsorként. Ha az oldal szerkezetéhez címsor szükséges, használja a `title` slotot.
- Két elem közötti elválasztón állítsa be a `decorative` propot, hogy a lista csak listaelemeket tartalmazzon.
- Az `actions` slotban lévő gombnak olyan nevet adjon, amely azonosítja az elemet, például: „Ada szerkesztése”.

## API-referencia {#api-reference}

### `bo-item` propok {#bo-item-props}

| Prop           | Típus                               | Alapértelmezett        | Leírás                                                              |
| -------------- | ----------------------------------- | ---------------------- | ------------------------------------------------------------------- |
| `id`           | `string`                            | Automatikusan generált | Az elem azonosítója.                                                |
| `dataTestId`   | `string`                            | Automatikusan generált | Teszt azonosító attribútum.                                         |
| `title`        | `string`                            | -                      | Az elem címe.                                                       |
| `description`  | `string`                            | -                      | A cím alatti szöveg. Két sor után csonkolva jelenik meg.            |
| `href`         | `string`                            | -                      | Az URL, amelyre az elem hivatkozik. Címet igényel.                  |
| `variant`      | `'default' \| 'outline' \| 'muted'` | `default`              | Az elem felülete.                                                   |
| `size`         | `'default' \| 'sm'`                 | `default`              | Az elem sűrűsége.                                                   |
| `mediaVariant` | `'default' \| 'icon' \| 'image'`    | `default`              | A `media` slot kerete.                                              |
| `role`         | `HTMLAttributes['role']`            | -                      | Az elem szerepköre. Csoportban az alapértelmezett érték `listitem`. |
| `ariaLabel`    | `HTMLAttributes['aria-label']`      | -                      | Az elem akadálymentes neve.                                         |

### `bo-item` slotok {#bo-item-slots}

| Slot      | Leírás                                       |
| --------- | -------------------------------------------- |
| `header`  | A sor fölötti tartalom, teljes szélességben. |
| `media`   | Ikon, avatar vagy kép.                       |
| `title`   | Lecseréli a cím szövegét.                    |
| `default` | Lecseréli a leírást.                         |
| `actions` | Gombok vagy ikonok a sor végén.              |
| `footer`  | A sor alatti tartalom, teljes szélességben.  |

### `bo-item-group` {#bo-item-group}

| Prop / slot  | Típus                          | Alapértelmezett        | Leírás                      |
| ------------ | ------------------------------ | ---------------------- | --------------------------- |
| `id`         | `string`                       | Automatikusan generált | Az elem azonosítója.        |
| `dataTestId` | `string`                       | Automatikusan generált | Teszt azonosító attribútum. |
| `ariaLabel`  | `HTMLAttributes['aria-label']` | -                      | A lista akadálymentes neve. |
| `default`    | slot                           | -                      | Az elemek.                  |
