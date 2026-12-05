---
title: Icon
description: SVG-ikon megjelenítése a Bamboo ikonkészletéből.
category: display
tags:
  - icon
  - svg
  - image
outline: deep
---

<script setup lang="ts">
import { BoIcon, BoInput } from '@mrksbnc/bamboo-vue';
import { BO_ICON_REGISTRY } from '@workspace/bamboo-core';
import { ref, computed } from 'vue';

const iconNames = Object.keys(BO_ICON_REGISTRY);

const searchString = ref('');

const filteredIconNames = computed(() => {
  return iconNames.filter((icon) => icon.toLowerCase().includes(searchString.value.toLowerCase()));
});

const basicExample = `<div class="flex gap-4">
  <bo-icon icon="home" />
  <bo-icon icon="search" />
  <bo-icon icon="bell" />
</div>`;

const variantsExample = `<div class="flex gap-4 items-center" style="padding: 0.5rem;">
  <bo-icon icon="home" variant="primary" />
  <bo-icon icon="home" variant="secondary" />
  <bo-icon icon="home" variant="success" />
  <bo-icon icon="home" variant="warning" />
  <bo-icon icon="home" variant="destructive" />
  <span class="bg-neutral-600 rounded-md py-1.5 px-1 justify-center items-center flex" >
    <bo-icon icon="home" variant="white" />
  </span>
  <span class="bg-neutral-300 rounded-md py-1.5 px-1 justify-center items-center flex" >
    <bo-icon icon="home" variant="black" />
  </span>
</div>`;

const sizesExample = `<div class="flex items-center gap-4">
  <bo-icon icon="home" size="xs" />
  <bo-icon icon="home" size="sm" />
  <bo-icon icon="home" size="default" />
  <bo-icon icon="home" size="lg" />
  <bo-icon icon="home" size="xl" />
  <bo-icon icon="home" :size="100" />
</div>`;

const cursorExample = `<div class="flex gap-4">
  <bo-icon icon="home" cursor="cursor-auto" />
  <bo-icon icon="home" cursor="cursor-pointer" />
  <bo-icon icon="home" cursor="cursor-not-allowed" />
</div>`;

const accessibilityExample = `<div class="flex gap-4">
  <bo-icon icon="alert_triangle" variant="warning" aria-label="Warning" />
  <bo-icon icon="info" title="More information" />
</div>`;

const customColorsExample = `<div class="flex gap-4">
  <bo-icon icon="home" custom-color="violet" />
  <bo-icon icon="home" custom-color="#ff0000" />
  <bo-icon icon="home" custom-color="oklch(79.5% 0.184 86.047)" />
  <bo-icon icon="home" custom-color="rgba(255, 0, 0, 0.5)" />
</div>`;
</script>

# Icon

A `bo-icon` komponenssel SVG-ikont jeleníthetsz meg a Bamboo ikonkészletéből. Alapértelmezés szerint az ikon a szülőelem szövegszínét veszi át, és rejtve marad a kisegítő technológiák elől.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <div class="flex gap-4">
    <bo-icon icon="home" />
    <bo-icon icon="search" />
    <bo-icon icon="bell" />
  </div>
</ExampleFrame>

## Változatok {#variants}

Az ikon színét a `variant` proppal állíthatod be. Az elérhető értékek: `current`, `inherit`, `primary`, `secondary`, `success`, `warning`, `destructive`, `white` és `black`.

<ExampleFrame :code="variantsExample">
  <div class="flex gap-4 items-center" style="padding: 0.5rem;">
    <bo-icon icon="home" variant="primary" />
    <bo-icon icon="home" variant="secondary" />
    <bo-icon icon="home" variant="success" />
    <bo-icon icon="home" variant="warning" />
    <bo-icon icon="home" variant="destructive" />
    <span class="bg-neutral-600 rounded-md py-1.5 px-1 justify-center items-center flex" >
      <bo-icon icon="home" variant="white" />
    </span>
    <span class="bg-neutral-300 rounded-md py-1.5 px-1 justify-center items-center flex" >
      <bo-icon icon="home" variant="black" />
    </span>

</div>
</ExampleFrame>

## Méretek {#sizes}

Az ikon méretét a `size` proppal állíthatod be. Add meg az `xs`, `sm`, `default`, `lg` és `xl` értékek egyikét, vagy egy képpontszámot.

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-4">
    <bo-icon icon="home" size="xs" />
    <bo-icon icon="home" size="sm" />
    <bo-icon icon="home" size="default" />
    <bo-icon icon="home" size="lg" />
    <bo-icon icon="home" size="xl" />
    <bo-icon icon="home" :size="100" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

Az ikonok alapértelmezés szerint dekoratívak, ezért a Bamboo elrejti őket a kisegítő technológiák elől. Ha egy ikon olyan információt közvetít, amelyet a környező szöveg nem, állítsd be az `ariaLabel` propot. A Bamboo ekkor `img` szerepkört ad az ikonnak, és a címkét használja akadálymentes névként.

Ha beállítod a `title` propot, a böngésző elemleírásként jeleníti meg. Ha az `ariaLabel` propot nem állítod be mellé, a cím lesz az akadálymentes név. Ha egy címmel rendelkező ikont rejtve szeretnél tartani a kisegítő technológiák elől, állítsd a `decorative` propot `true` értékre.

<ExampleFrame :code="accessibilityExample">
  <div class="flex gap-4">
    <bo-icon icon="alert_triangle" variant="warning" aria-label="Warning" />
    <bo-icon icon="info" title="More information" />
  </div>
</ExampleFrame>

## Kurzor {#cursor}

Az ikon fölött megjelenő kurzort a `cursor` proppal állíthatod be. Az érték egy Tailwind kurzorosztály, például `cursor-pointer`. Ha nem állítod be, az ikon a szülőelem kurzorát használja.

<ExampleFrame :code="cursorExample">
  <div class="flex gap-4">
    <bo-icon icon="home" cursor="cursor-auto" />
    <bo-icon icon="home" cursor="cursor-pointer" />
    <bo-icon icon="home" cursor="cursor-not-allowed" />
  </div>
</ExampleFrame>

## Egyéni színek {#custom-colors}

Olyan színhez, amely nem tartozik a változatok közé, használd a `customColor` propot. Megadhatsz színnevet, hexadecimális értéket, `rgb()`, `rgba()` vagy `oklch()` értéket, illetve CSS-változót.

<ExampleFrame :code="customColorsExample">
  <div class="flex gap-4">
    <bo-icon icon="home" custom-color="violet" />
    <bo-icon icon="home" custom-color="#ff0000" />
    <bo-icon icon="home" custom-color="oklch(79.5% 0.184 86.047)" />
    <bo-icon icon="home" custom-color="rgba(255, 0, 0, 0.5)" />
  </div>
</ExampleFrame>

## Ikon regisztrálása {#register-an-icon}

A `registerIcons` függvénnyel lecserélhetsz egy ikont, vagy elérhetővé tehetsz egy ikont, amikor a [`slim` belépési pontból](/hu/guide/getting-started#ship-only-the-icons-you-use) importál. Az ikon mindenhol megváltozik, ahol egy komponens megjeleníti.

```ts
import { registerIcons } from '@mrksbnc/bamboo-vue';

registerIcons({
	check:
		'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor"><path d="M4 12l5 5L20 6" /></svg>',
});
```

A komponensek a forrást HTML-ként jelenítik meg, ezért csak megbízható SVG-t regisztrálj.

## API-referencia {#api-reference}

### Propok {#props}

| Prop          | Típus                    | Alapértelmezett        | Leírás                                                                                                                                                |
| ------------- | ------------------------ | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`          | `string`                 | Automatikusan generált | Az elem azonosítója.                                                                                                                                  |
| `dataTestId`  | `string`                 | Automatikusan generált | Az elem `data-testid` attribútuma.                                                                                                                    |
| `icon`        | `Icon`                   | -                      | Kötelező. A megjelenítendő ikon neve.                                                                                                                 |
| `size`        | `BoIconSize`             | `default`              | Az ikon mérete méretnévként vagy képpontszámként.                                                                                                     |
| `variant`     | `BoIconVariant`          | `current`              | Az ikon színe.                                                                                                                                        |
| `customColor` | `string`                 | -                      | CSS-szín, amely felülírja a `variant` értékét.                                                                                                        |
| `cursor`      | `BoCursor`               | -                      | Az ikon fölött megjelenő kurzor. Ha nem állítod be, az ikon a szülőelem kurzorát használja.                                                           |
| `title`       | `string`                 | -                      | Az ikon elemleírásának szövege. Ha az `ariaLabel` nincs beállítva, a cím egyben az akadálymentes név is.                                              |
| `ariaLabel`   | `string`                 | -                      | Az ikon akadálymentes neve. Ha beállítod, az ikon nem dekoratív.                                                                                      |
| `role`        | `HTMLAttributes['role']` | `img`                  | A nem dekoratív ikon szerepköre.                                                                                                                      |
| `decorative`  | `boolean`                | -                      | Ha `true`, elrejti az ikont a kisegítő technológiák elől. Az alapértelmezett érték `true`, kivéve, ha beállítod a `title` vagy az `ariaLabel` propot. |

## Elérhető ikonok {#available-icons}

A Bamboo ikonkészlete a következő ikonokat tartalmazza:

<div class="vp-raw flex flex-col gap-4">
  <div class="flex pb-3 border-b border-bo-border">
    <bo-input v-model="searchString" class="max-w-xs" placeholder="Ikonok keresése" aria-label="Ikonok keresése" />
  </div>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2">
    <div v-for="icon in filteredIconNames" :key="icon" class="flex flex-col gap-2 items-center border border-bo-border rounded-md px-4 pt-4">
      <bo-icon :icon="icon" size="xl"/>
      <p class="font-semibold text-xs cursor-default">{{ icon }}</p>
    </div>
  </div>
</div>
