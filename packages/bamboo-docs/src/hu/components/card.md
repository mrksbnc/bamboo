---
title: Card
description: Kapcsolódó tartalmak csoportosítása szegélyezett felületen.
category: layout
tags:
  - card
  - layout
  - content
outline: deep
---

<script setup lang="ts">
import { BoButton, BoCard } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-card title="Project settings" description="Manage access and notifications.">
  <p>Choose which updates you receive.</p>
  <template #footer>
    <bo-button size="sm">Save changes</bo-button>
  </template>
</bo-card>`;

const headerlessExample = `<bo-card>
  <p class="font-medium">A headerless card</p>
  <p>Use the body slot when a generated title is not needed.</p>
</bo-card>`;

const mediaOnlyExample = `<bo-card class="h-64">
  <template #media>
    <div class="h-64 bg-gradient-to-br from-blue-500 to-violet-600" />
  </template>
</bo-card>`;

const headerExample = `<bo-card>
  <template #header>
    <div class="flex items-center justify-between gap-4">
      <div>
        <p class="font-semibold">Custom header</p>
        <p class="text-sm text-bo-muted-foreground">Header content is fully controlled.</p>
      </div>
      <bo-button size="sm" kind="outline">Edit</bo-button>
    </div>
  </template>
  <p>Custom header content can contain actions or other layout.</p>
</bo-card>`;

const footerExample = `<bo-card title="Invite team">
  <p>Send an invitation to a teammate.</p>
  <template #footer>
    <bo-button kind="outline" size="sm">Cancel</bo-button>
    <bo-button size="sm">Send invite</bo-button>
  </template>
</bo-card>`;

const actionExample = `<bo-card title="Sign in" description="Enter your email address.">
  <template #action>
    <bo-button kind="link" size="sm">Sign up</bo-button>
  </template>
  <p>The form goes here.</p>
</bo-card>`;

const contentExample = `<bo-card class="max-w-sm" title="Mountain retreat" description="Three nights in the Alps.">
  <template #media>
    <div class="h-40 bg-linear-to-br from-blue-500 to-violet-600" />
  </template>
  <p>Check-in starts at 3 PM.</p>
</bo-card>`;
</script>

# Card

A `bo-card` komponenst kapcsolódó tartalmak, metaadatok, médiaelemek vagy műveletek önálló blokkjához használja. A komponens biztosítja a felületet és az elrendezést; a slotjai segítségével eldöntheti, mennyi struktúrát használ.

## Alapvető használat {#basic-usage}

A `title` és a `description` megadásával létrejön a szabványos fejléc. Az alapértelmezett slot lesz a törzs, a `footer` pedig alá helyez tartalmat.

<ExampleFrame :code="basicExample">
  <bo-card title="Project settings" description="Manage access and notifications.">
    <p>Choose which updates you receive.</p>
    <template #footer>
      <bo-button size="sm">Save changes</bo-button>
    </template>
  </bo-card>
</ExampleFrame>

## Fejléc nélküli kártya {#headerless-card}

Ha a tartalom önmagában is megállja a helyét, hagyja el a `title` és a `description` propot is. A fejléc csak akkor jelenik meg, ha e propok egyike vagy a `header` slot meg van adva.

<ExampleFrame :code="headerlessExample">
  <bo-card>
    <p class="font-medium">A headerless card</p>
    <p>Use the body slot when a generated title is not needed.</p>
  </bo-card>
</ExampleFrame>

## Csak médiát tartalmazó, felül kitöltött kártya {#media-only-top-filling-card}

A `media` slot a törzs előtt jelenik meg, és a kártya felületéhez igazodva van levágva. Ha a médiának ki kell töltenie a felső területet, adjon meg explicit magasságot a kártyának és a médiatartalomnak. Ha az alapértelmezett slot üres, a komponens nem renderel üres burkoló elemet a törzs számára.

<ExampleFrame :code="mediaOnlyExample">
  <bo-card class="h-64">
    <template #media>
      <div class="h-64 bg-gradient-to-br from-blue-500 to-violet-600" />
    </template>
  </bo-card>
</ExampleFrame>

## Média tartalommal {#media-with-content}

Előnézetekhez, összefoglalókhoz és más vizuális kártyákhoz a médiát generált fejléccel és törzstartalommal együtt használja.

<ExampleFrame :code="contentExample">
  <bo-card class="max-w-sm" title="Mountain retreat" description="Three nights in the Alps.">
    <template #media>
      <div class="h-40 bg-linear-to-br from-blue-500 to-violet-600" />
    </template>
    <p>Check-in starts at 3 PM.</p>
  </bo-card>
</ExampleFrame>

## Fejlécművelet {#header-action}

A fejléc felső sarkában, a cím és a leírás mellett elhelyezett vezérlőhöz használja az `action` slotot.

<ExampleFrame :code="actionExample">
  <bo-card title="Sign in" description="Enter your email address.">
    <template #action>
      <bo-button kind="link" size="sm">Sign up</bo-button>
    </template>
    <p>The form goes here.</p>
  </bo-card>
</ExampleFrame>

## Fejléc slot {#header-slot}

A `header` slot együttesen felváltja a generált címet és leírást. Akkor használja, ha a fejlécnek műveletekre, egyéni hierarchiára vagy eltérő elrendezésre van szüksége.

<ExampleFrame :code="headerExample">
  <bo-card>
    <template #header>
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="font-semibold">Custom header</p>
          <p class="text-sm text-bo-muted-foreground">Header content is fully controlled.</p>
        </div>
        <bo-button size="sm" kind="outline">Edit</bo-button>
      </div>
    </template>
    <p>Custom header content can contain actions or other layout.</p>
  </bo-card>
</ExampleFrame>

## Lábléc {#footer}

A `footer` slot csak akkor jelenik meg, ha meg van adva. Tartsa együtt az összetartozó műveleteket, és a gombváltozatokkal jelezze a prioritásukat.

<ExampleFrame :code="footerExample">
  <bo-card title="Invite team">
    <p>Send an invitation to a teammate.</p>
    <template #footer>
      <bo-button kind="outline" size="sm">Cancel</bo-button>
      <bo-button size="sm">Send invite</bo-button>
    </template>
  </bo-card>
</ExampleFrame>

## Egyéni tartalom {#custom-content}

Az alapértelmezett slot tetszőleges tartalmat elfogad. A kártyák nem írnak elő adatmodellt vagy interakciós mintát a törzs számára.

## Használati irányelvek {#usage-guidance}

- Ha a kártyának látható címsorra van szüksége, használjon tömör címet; összetettebb címsorokhoz használja a `header` slotot.
- Az alapértelmezett slot egyetlen összefüggő témára vagy feladatra összpontosítson.
- A kártya széléig érő tartalomhoz használja a `media`, a törzs alatti műveletekhez a `footer` slotot.
- Ne használjon kártyát egy oldalszakasz helyettesítésére, ha a tartalomnak nincs értelmes határa.

## Akadálymentesség {#accessibility}

- A kártyának alapértelmezés szerint nincs szerepköre. Ha a kártya olyan szakasz, amelyre a felhasználók navigálnak, állítsa be a `role="region"` és az `aria-label` attribútumot.
- A cím szövegként jelenik meg, nem címsorként. Ha az oldal vázlatában címsorra van szükség, használja a fejléc slotot.

## API-referencia {#api-reference}

### Propok {#props}

| Prop          | Típus                          | Alapértelmezett        | Leírás                                     |
| ------------- | ------------------------------ | ---------------------- | ------------------------------------------ |
| `id`          | `string`                       | Automatikusan generált | A kártya azonosítója.                      |
| `dataTestId`  | `string`                       | Automatikusan generált | A teszt azonosító attribútum.              |
| `title`       | `string`                       | -                      | A generált fejlécben megjelenő cím.        |
| `description` | `string`                       | -                      | A generált fejléc kiegészítő szövege.      |
| `role`        | `HTMLAttributes['role']`       | -                      | A gyökérelem akadálymentességi szerepköre. |
| `ariaLabel`   | `HTMLAttributes['aria-label']` | -                      | A kártya akadálymentes neve.               |

### Slotok {#slots}

| Név       | Leírás                                                                 |
| --------- | ---------------------------------------------------------------------- |
| `header`  | Felváltja a címből és leírásból generált fejlécet.                     |
| `action`  | Vezérlő a fejléc felső sarkában.                                       |
| `media`   | A törzs fölött megjelenő tartalom.                                     |
| `default` | A kártya törzsének tartalma.                                           |
| `footer`  | A törzs alatt megjelenő tartalom, általában műveletek vagy metaadatok. |
