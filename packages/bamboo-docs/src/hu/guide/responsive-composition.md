---
title: Reszponzív kompozíció
description: Bamboo-alapelemekből robusztus asztali, táblagépes és mobilos felületek összeállítása.
order: 5
---

# Reszponzív kompozíció

A reszponzív tervezés a tartalomra vonatkozó szabály, nem pedig egy lekicsinyített asztali elrendezés. A komponenseket úgy állítsa össze, hogy a vezérlők tördelődjenek, a sorhosszak kényelmesen olvashatók maradjanak, a másodlagos tartalom pedig a feladatok sorrendjének megváltoztatása nélkül áthelyezhető legyen.

## Alkalmazáskeret-minta {#shell-pattern}

```vue
<template>
	<div class="min-h-screen bg-bo-muted">
		<bo-navbar class="border-b border-bo-border" />
		<div class="mx-auto grid w-full max-w-7xl lg:grid-cols-[16rem_minmax(0,1fr)]">
			<aside class="hidden border-e border-bo-border p-4 lg:block">
				<nav aria-label="Workspace navigation">...</nav>
			</aside>
			<main class="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
				<slot />
			</main>
		</div>
	</div>
</template>
```

A fő oszlopon lévő `min-w-0` fontos. Nélküle a hosszú táblázatok, a kód vagy a felhasználói tartalom a nézetablaknál nagyobb minimális szélességet kényszeríthet ki.

## Műveletsorok {#action-rows}

```html
<div class="flex flex-wrap items-center justify-between gap-3">
	<div class="min-w-0">
		<bo-text class="block truncate" font-size="xl" font-weight="semibold">Project activity</bo-text>
		<bo-text variant="secondary">Recent changes from your team.</bo-text>
	</div>
	<div class="flex flex-wrap gap-2">
		<bo-button kind="outline">Filter</bo-button>
		<bo-button>New activity</bo-button>
	</div>
</div>
```

Ne kényszerítse a műveletsorokat egyetlen sorba. A tördelés jobb megoldás, mint a levágott címkék, a vízszintes oldalgörgetés vagy az akadálymentes nevüket elvesztő, csak ikont tartalmazó helyettesítők.

## Mobilos alternatívák {#mobile-alternatives}

Ha egy asztali oldalsáv vagy táblázat mobilon nem hasznos, biztosítson valódi alternatívát:

- Helyezze át a navigációt egy címkézett kiváltó elemmel nyitható fiókpanelbe.
- Sűrű táblázatos adatokhoz használjon kártya- vagy listanézetet, ha az oszlopok közötti kapcsolatok nem lényegesek.
- Ha a kapcsolatok lényegesek, tartsa a táblázatot egy egyértelműen címkézett, vízszintesen görgethető területen.
- A másodlagos szűrőket helyezze át egy kinyitható területre vagy felugró panelbe, de az aktív szűrők összegzése maradjon látható.

## Teleportált felületek {#teleported-surfaces}

A párbeszédablakok, a fiókpanelek, a felugró panelek és a toast értesítések nézetablakai a dokumentum törzsében is megjelenhetnek. Vizuális pozíciójuk ezért független a helyi rétegzési környezettől (stacking context). Csatolja őket az alkalmazáskeret közelébe, lássa el őket címkével, és kerülje, hogy `overflow-hidden` tárolókon belül levágódjanak.

## Reszponzív ellenőrzőlista {#responsive-review-checklist}

- 320 px: egyetlen szükséges művelet sem vágódik le, és mindegyik elérhető.
- 768 px: a kétoszlopos elrendezésekben elegendő hely jut a címkéknek és a hibaüzeneteknek.
- 1024 px: a navigáció és a tartalom nem verseng egy keskeny olvasási oszlopért.
- 200%-os nagyítás: a tartalom újratördelődik, ahelyett hogy apró, rögzített nézetablakká válna.
- Hosszú fordítások: a címkék, a gombok és a menük érthetők maradnak.
- Billentyűzet: a tördelt vezérlők megőrzik a logikus Tab-sorrendet.
