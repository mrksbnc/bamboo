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


const variantsExample = `<div class="grid w-full max-w-md gap-3">
  <bo-item title="Default" description="No border and no background." />
  <bo-item variant="outline" title="Outline" description="A border around the item." />
  <bo-item variant="muted" title="Muted" description="A muted background." />
</div>`;

const sizesExample = `<div class="grid w-full max-w-md gap-3">
  <bo-item variant="outline" title="Default size" description="16px of padding on every side.">
    <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
  </bo-item>
  <bo-item variant="outline" size="sm" title="Small size" description="12px of padding above and below.">
    <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
  </bo-item>
</div>`;
</script>

# Item

A `bo-item` komponenst egy lista sorához, egy beállításhoz vagy egy értesítéshez használd. Fejléccel és törzzsel rendelkező tartalomblokkhoz a [`bo-card`](./card) komponenst használd.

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

## Változatok {#variants}

A `default` változatnak nincs szegélye és háttere, így az elem beleolvad a tárolójába. Olyan csoportban vagy kártyán használd, amely már rajzol felületet. Az `outline` változat szegélyt, a `muted` változat visszafogott hátteret ad az elemhez.

<ExampleFrame :code="variantsExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-item title="Default" description="No border and no background." />
    <bo-item variant="outline" title="Outline" description="A border around the item." />
    <bo-item variant="muted" title="Muted" description="A muted background." />
  </div>
</ExampleFrame>

## Méretek {#sizes}

A `default` méret belső margója 16 px, a média, a szöveg és a műveletek közötti térköz pedig 16 px. Az `sm` méret függőleges belső margója 12 px, a térköz 10 px, így sűrűbb listát kapsz.

<ExampleFrame :code="sizesExample">
  <div class="grid w-full max-w-md gap-3">
    <bo-item variant="outline" title="Default size" description="16px of padding on every side.">
      <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
    </bo-item>
    <bo-item variant="outline" size="sm" title="Small size" description="12px of padding above and below.">
      <template #actions><bo-button size="sm" kind="outline">Open</bo-button></template>
    </bo-item>
  </div>
</ExampleFrame>

## Média {#media}

Ha egy ikon köré négyzetet szeretnél rajzolni, állítsd be a `media-variant="icon"` attribútumot, ha pedig egy képet négyzetre szeretnél vágni, a `media-variant="image"` attribútumot. Avatarhoz nincs szükség médiaváltozatra.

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

Ha a teljes elemet hivatkozássá szeretnéd tenni, állítsd be a `href` propot. A cím a hivatkozás szövege, ezért a `href` használatához cím szükséges. Az `actions` slotban lévő gombok elkülönülnek a hivatkozástól.

<ExampleFrame :code="linkExample">
  <bo-item class="max-w-md" variant="outline" size="sm" title="Visit the documentation" href="#link">
    <template #actions><bo-icon icon="chevron_right" size="sm" /></template>
  </bo-item>
</ExampleFrame>

## Csoport {#group}

Ha az elemekből listát szeretnél készíteni, foglald őket egy `bo-item-group` elembe.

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

- A `bo-item-group` szerepköre `list`, a benne lévő elemek szerepköre pedig `listitem`. A lista megnevezéséhez állítsd be az `aria-label` attribútumot.
- A cím szövegként jelenik meg, nem címsorként. Ha az oldal szerkezetéhez címsor szükséges, használd a `title` slotot.
- Két elem közötti elválasztón állítsd be a `decorative` propot, hogy a lista csak listaelemeket tartalmazzon.
- Az `actions` slotban lévő gombnak olyan nevet adj, amely azonosítja az elemet, például: „Ada szerkesztése”.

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
