---
title: Tesztelés és minőség
description: A működést, az akadálymentességet, a dokumentációt és a kiadások minőségét védő ellenőrzések futtatása.
order: 6
---

# Tesztelés és minőség

Helyben és a CI-ban ugyanazokat az ellenőrzéseket futtassa. A sikeres egységteszt-futtatás szükséges, de nem elégséges: a könyvtár változásaihoz típusellenőrzés, éles build, a dokumentáció renderelése, lint, helyesírás-ellenőrzés, formázás és akadálymentességi felülvizsgálat is szükséges.

## Helyi ellenőrzési sorrend {#local-verification-sequence}

```bash
pnpm install
pnpm fmt:check
pnpm type-check
pnpm test
pnpm lint:spell
pnpm docs:build
pnpm build
pnpm size
```

A `pnpm size` a `packages/bamboo-vue/dist` mappában lévő fájlokat méri, ezért előbb buildelje a csomagot. Emellett néhány példaimportot is bundle-be csomagol, például egy komponenst a `slim` belépési pontból, hogy ellenőrizze: az alkalmazások csak az általuk importált kódot kapják meg. A korlátok a `packages/bamboo-vue/.size-limit.json` fájlban találhatók. Ha egy változtatásnak több helyre van szüksége, ugyanabban a pull requestben emelje meg a korlátot, és indokolja meg a változtatást.

A komponensek tényleges megjelenésének ellenőrzéséhez futtassa a képernyőkép-teszteket. Ezekhez Docker szükséges:

```bash
pnpm --filter @mrksbnc/bamboo-vue test:visual
```

Fejlesztés közben futtassa a célzott csomagszintű ellenőrzéseket:

```bash
pnpm --filter @mrksbnc/bamboo-vue type-check
pnpm --filter @mrksbnc/bamboo-vue exec vitest run src/components/bo-input/bo-input.test.ts
pnpm --filter @workspace/bamboo-docs build
```

## Mit védenek az egyes ellenőrzések {#what-each-check-protects}

| Ellenőrzés    | Mit véd                                                                  |
| ------------- | ------------------------------------------------------------------------ |
| `fmt:check`   | Stabil formázás és áttekinthető diffek                                   |
| `type-check`  | A nyilvános propok, események, composable-ök és sablonok szerződései     |
| `test`        | A komponensek működése, az SSR, a hidratálás és a composable-ök állapota |
| `lint:spell`  | A dokumentáció és az API-elnevezések minősége                            |
| `docs:build`  | Az útvonalak feloldása, a példák, a frontmatter és az SSR-renderelés     |
| `build`       | A csomag bundle-je, a CSS generálása és a deklarációs fájlok kimenete    |
| `size`        | A bundle- és CSS-méretkeretek                                            |
| `test:visual` | Minden komponens megjelenése világos és sötét módban                     |

## Komponensek tesztmátrixa {#component-test-matrix}

Új vagy módosított komponens esetén a tesztek fedjék le a következőket:

- Az alapértelmezett renderelést és a generált azonosítókat.
- A vezérelt és a nem vezérelt állapotot, ha mindkettő támogatott.
- A billentyűzetes működést és a fókusz mozgását.
- A letiltott, a csak olvasható, az érvénytelen, a betöltési és az üres állapotot.
- Az akadálymentes neveket és kapcsolatokat.
- A slotokat és a fontos elrendezési változatokat.
- Az SSR-renderelést, ha a komponens böngésző API-kat, Teleportot, időzítőket vagy globális eseményfigyelőket használ.

## Dokumentáció felülvizsgálata {#documentation-review}

Minden komponensoldalnak választ kell adnia a következő kérdésekre:

1. Milyen problémát old meg a komponens?
2. Mi a legkisebb hasznos példa?
3. Melyek a lényeges változatok és állapotok?
4. Hogyan működik billentyűzettel és képernyőolvasóval?
5. Milyen propok, események, slotok és elérhető metódusok állnak rendelkezésre?
6. Mit nem szabad vele csinálni?

A példák valódi címkéket, akadálymentes neveket és reszponzív burkoló elemeket használjanak, a tartalom pedig legyen elég hosszú ahhoz, hogy a túlcsordulási viselkedés is látható legyen.

## Auditmegjegyzések {#audit-notes}

A tesztekben megjelenő figyelmeztetések átvizsgálandó megállapítások, nem automatikus hibák. A hiányzó providerre vonatkozó figyelmeztetés általában azt jelenti, hogy egy viewport-tesztnek telepítenie kell a saját állapot-providerét. A hiányzó kötelező propra vonatkozó figyelmeztetés általában azt jelenti, hogy egy SSR-fixture-nek a legkisebb érvényes propokat kell használnia. A csak böngészőben előforduló figyelmeztetéseket különítse el a komponensek valódi regresszióitól.
