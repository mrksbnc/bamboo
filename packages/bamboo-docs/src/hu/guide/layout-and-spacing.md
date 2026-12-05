---
title: Elrendezés és térközök
description: Kiszámítható, reszponzív elrendezések készítése belső margókkal, hézagokkal, szélességekkel és túlcsordulási szabályokkal.
order: 2
---

# Elrendezés és térközök

A Bamboo komponensek gondoskodnak a saját belső térközeikről, az alkalmazás elrendezése azonban a komponensen kívülre tartozik. Néhány oldalszintű alapelemet használjon következetesen: egy középre igazított tárolót, olvasható tartalomszélességet, egységes térközritmust és explicit reszponzív töréspontokat.

## A térközritmus {#the-spacing-rhythm}

A Tailwind alapértelmezett térközskálája `0.25rem` lépésközökre épül:

| Utility lépés |       Rem | Pixel 16 px-es alapnál | Jellemző használat                                         |
| ------------- | --------: | ---------------------: | ---------------------------------------------------------- |
| `1`           | `0.25rem` |                  `4px` | Ikon és címke közötti hézag, kompakt jelvény belső margója |
| `2`           |  `0.5rem` |                  `8px` | Soron belüli vezérlők, mezők segédszövegének térköze       |
| `3`           | `0.75rem` |                 `12px` | Gombcsoportok, kompakt kártyák                             |
| `4`           |    `1rem` |                 `16px` | Mezők és kártyák alapértelmezett belső margója             |
| `6`           |  `1.5rem` |                 `24px` | Szakaszok elválasztása, modális ablak belső margója        |
| `8`           |    `2rem` |                 `32px` | Oldalszakaszok elválasztása                                |
| `12`          |    `3rem` |                 `48px` | Hero szakasz és nagyobb elrendezési törések                |

Testvérelemek közötti távolsághoz lehetőleg a `gap`, a tároló belső levegősségéhez a `p-*` osztályt használja. Kerülje a minden gyermekelemen alkalmazott kiegyenlítő margókat; ezek megnehezítik a reszponzív változtatások és a slottartalom átlátását.

## Oldaltároló {#a-page-container}

```vue
<template>
	<main class="min-h-screen bg-bo-muted px-4 py-8 sm:px-6 lg:px-8">
		<div class="mx-auto grid w-full max-w-7xl gap-8">
			<header class="grid max-w-3xl gap-2">
				<bo-text font-size="3xl" font-weight="semibold">Account settings</bo-text>
				<bo-text variant="secondary">Manage identity, notifications, and security.</bo-text>
			</header>
			<section class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
				<bo-card>Primary settings</bo-card>
				<aside class="grid content-start gap-4">Helpful information</aside>
			</section>
		</div>
	</main>
</template>
```

A `minmax(0, ...)` sávok megakadályozzák, hogy a hosszú tartalom a tárolójánál szélesebbre kényszerítse a rácsot. A `w-full max-w-*` rugalmasan tartja az elrendezést, miközben korlátozza az olvasási és interakciós szélességet.

## Belső margó és érintési célterületek {#padding-and-touch-targets}

A belső margó célja, hogy kényelmesen használható célterületet hozzon létre, ne csupán eltávolítsa a szöveget a szegélytől. Ha megoldható, az interaktív vezérlők legalább `44px` magasak vagy szélesek legyenek, és ne csökkentse egy gomb kattintható területét csak azért, hogy elférjen egy sűrű sorban.

```html
<div class="grid gap-4 rounded-lg border border-bo-border p-4 sm:p-6">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<bo-text font-weight="semibold">Notifications</bo-text>
		<bo-button size="sm">Manage</bo-button>
	</div>
	<div class="grid gap-3 sm:grid-cols-2">
		<bo-input label="Email" />
		<bo-input label="Phone" />
	</div>
</div>
```

Ha egy kártyának nagyobb képernyőn több helyre van szüksége, használja a `p-4 sm:p-6` osztályokat. Ha a vízszintes és a függőleges ritmus más-más célt szolgál, használja egymástól függetlenül a `px-*` és a `py-*` osztályokat.

## Űrlap-elrendezések {#form-layouts}

Az űrlapok általában egy oszlopban olvashatók a legjobban. Független mezőket csak akkor helyezzen oszlopokba, ha a címkéknek és a hibaüzeneteknek továbbra is van helyük a tördeléshez.

```html
<form class="grid w-full max-w-2xl gap-4">
	<bo-input label="Project name" />
	<div class="grid gap-4 sm:grid-cols-2">
		<bo-input label="Start date" />
		<bo-input label="End date" />
	</div>
	<bo-textarea label="Description" class="min-h-32" />
	<div class="flex flex-wrap justify-end gap-2 pt-2">
		<bo-button kind="ghost">Cancel</bo-button>
		<bo-button type="submit">Create project</bo-button>
	</div>
</form>
```

Ne helyezzen két mezőt egy sorba, ha az egyik mező hibaállapota a másiknál magasabbá teheti a sort. Az elrendezésnek akkor is érthetőnek kell maradnia, ha a hibák, a fordítások és a nagyítás megváltoztatják a magasságát.

## Reszponzív szabályok {#responsive-rules}

- Kezdjen egy oszloppal, és csak akkor adjon hozzá oszlopokat az `sm`, `md` vagy `lg` töréspontnál, ha a tartalom ezt lehetővé teszi.
- A bővülő vagy fordításra kerülő műveletsorokhoz lehetőleg a `flex-wrap` osztályt használja.
- A hosszú szöveget tartalmazó grid- és flex-gyermekelemeken használja a `min-w-0` osztályt.
- A vízszintes görgetést a legkisebb értelmes területre korlátozza, például egy adattáblára, ne az egész oldalra.
- A rögzített fedőrétegeket `w-[calc(100%-2rem)]` típusú korlátozásokkal és biztonságos szélső belső margóval tartsa a nézetablakon belül.

## Túlcsordulás és csonkolás {#overflow-and-truncation}

A csonkolás másodlagos címkéknél megfelelő, a kötelező utasításoknál vagy a destruktív műveletek neveinél soha.

```html
<div class="flex min-w-0 items-center gap-2">
	<bo-icon icon="file" aria-hidden="true" />
	<bo-text class="min-w-0 truncate" aria-label="Quarterly report final version.pdf">
		Quarterly report final version.pdf
	</bo-text>
</div>
```

Ha a teljes érték fontos, tegye elérhetővé elemleírásban, akadálymentes címkében, részletes nézetben vagy másolási művelettel. A lényeges információk megjelenítése ne csak a rámutatáson múljon.

## Jobbról balra írt szöveg {#right-to-left-text}

A Bamboo komponensek tükröződnek, ha egy szülőelem – általában a `<html>` elem – beállítja a `dir="rtl"` attribútumot. A belső margók, a margók és a lekerekített sarkok logikai tulajdonságokat használnak, így követik a szövegirányt. Az irányjelző ikonok, például a morzsamenü, az almenü, a körhinta vagy a lapozó nyilai, abba az irányba fordulnak, amerre a tartalom halad.

Néhány érték szándékosan megtartja a fizikai oldalát:

- A `BoText` komponens `text-align` beállításának `left` és `right` értéke. A szövegirány követéséhez használja a `start` vagy az `end` értéket.
- Az oldalpanel (sheet), a fiókpanel vagy az oldalsáv `left` és `right` oldala.
- A figyelmeztetések és a toast értesítések tárolóinak `left` és `right` pozíciója.
- A felugró panel vagy az elemleírás `left` és `right` elhelyezése. A felső és az alsó oldalon alkalmazott `start` és `end` igazításuk viszont követi a szövegirányt.

Saját elrendezéseiben a fizikai változatok helyett lehetőleg logikai utility osztályokat használjon, például `ms-*`, `pe-*`, `start-*`, `text-start` és `rounded-s-*`.

## Elrendezés-ellenőrzőlista {#layout-audit-checklist}

- Használható marad az elrendezés `320px` szélességben?
- Megnövelhető a szöveg 200%-kal anélkül, hogy vezérlők vágódnának le vagy műveletek tűnnének el?
- Tördelődnek a címkék, a hibák és a segédszövegek anélkül, hogy megváltoztatnák a szomszédos mezők jelentését?
- Címkézettek és billentyűzettel elérhetők a görgethető területek?
- A rögzített fedőrétegek a nézetablak biztonságos szélein belül maradnak?
- Elég nagyok az interaktív célterületek anélkül, hogy egy apró ikonra hagyatkoznának?
- Helyesen olvasható marad az elrendezés, ha a gyökérelemen `dir="rtl"` van beállítva?
