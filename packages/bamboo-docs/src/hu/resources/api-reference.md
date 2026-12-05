---
title: API-referencia
description: A Bamboo exportjai, közös composable-jei és típuskonvenciói.
order: 1
---

# API-referencia

A Bamboo nyilvános Vue belépési pontja komponenseket, alkalmazásbővítményeket (plugin) és composable-öket exportál. A propok, események, slotok és példák hiteles forrásai továbbra is az egyes komponensoldalak; ez az oldal azt mutatja be, hogyan illeszkednek egymáshoz az egyes részek.

## Csomagexportok {#package-exports}

```ts
import { BambooVue, BoButton, BoInput, BoToastViewport, useToast } from '@mrksbnc/bamboo-vue';
```

A csomag a komponensgyűjtő modulján (barrel) keresztül a komponensek típusait is exportálja. A komponenst és a nyilvános típusait lehetőleg ugyanabból a csomagból importálja, ahelyett hogy közvetlenül `src` útvonalakra hivatkozna.

## Komponensek {#components}

Minden exportált komponens neve `Bo` előtagot kap. Az összetett komponensek a részeiket külön teszik elérhetővé:

```ts
import {
	BoAccordion,
	BoAccordionItem,
	BoButtonGroup,
	BoButtonGroupItem,
	BoTabs,
	BoTabsContent,
	BoTabsList,
	BoTabsTrigger,
} from '@mrksbnc/bamboo-vue';
```

Az interakciós szerződést a [Komponensek](../components/) oldalról elérhető komponensoldalak ismertetik. Az összetett komponensek gyermekelemei maradjanak a szülőjükön belül, hogy a billentyűzetes működés és az ARIA-állapot összehangolható legyen.

## Alkalmazásbővítmény {#application-plugin}

A `BambooVue` globálisan regisztrálja az exportált komponenseket, és közös állapotot biztosít a toast értesítésekhez, a fiókpanelekhez és a modális ablakokhoz.

```ts
import { BambooVue } from '@mrksbnc/bamboo-vue';

app.use(BambooVue);
```

A globális regisztráció kényelmes egy termék alkalmazáskeretében. A közvetlen importok egy könyvtárban vagy egy funkciócsomagban könnyebben nyomon követhetők.

## Composable-ök {#composables}

| Composable         | Mire használható                                              | Közös állapot                                                  |
| ------------------ | ------------------------------------------------------------- | -------------------------------------------------------------- |
| `useToast`         | Sorba állított visszajelző értesítések                        | `createToastState` a pluginon keresztül vagy tartalék állapot  |
| `useModal`         | Imperatív modális üzenetek                                    | `createModalState` a pluginon keresztül vagy tartalék állapot  |
| `useDrawer`        | Imperatív fiókpanel-üzenetek                                  | `createDrawerState` a pluginon keresztül vagy tartalék állapot |
| `useAlert`         | Az alkalmazásban elhelyezett figyelmeztető üzenetek           | Helyi vagy közös figyelmeztetésállapot                         |
| `useForm`          | Űrlapszintű értékek, validáció és beküldési állapot           | Űrlappéldány                                                   |
| `useFormField`     | Mezőszintű leírások és hibák                                  | Űrlapmező-példány                                              |
| `useFileSelection` | A fájlbeviteli mező és a dropzone kijelölésének normalizálása | Kijelöléspéldány                                               |

A `create*State` függvények akkor hasznosak, ha egy alkalmazás több Vue-alkalmazásból áll, vagy ha tesztekben elkülönített állapottárolót kell biztosítania.

## Azonosító és akadálymentességi propok {#identity-and-accessibility-props}

Az érdemi DOM-azonosítót renderelő komponensek fogadják az `id` és a `dataTestId` propot. Ha nincs megadva explicit azonosító, a komponensek stabil példányazonosítót generálnak. Adjon meg explicit azonosítót, ha egy másik elemnek hivatkoznia kell rá, például egy egyéni címkének vagy leírásnak.

A gyakori akadálymentességi propok Vue-barát, camelCase nevet használnak:

```vue
<bo-input
	id="billing-email"
	aria-label="Billing email"
	aria-describedby="billing-email-help"
	autocomplete="email"
/>
```

A renderelt attribútumok a natív kebab-case nevüket használják. Az elnevezési és kapcsolati szabályokról az [Akadálymentesség](../guide/accessibility) oldalon olvashat.

## CSS belépési pont {#css-entry-point}

```ts
import '@mrksbnc/bamboo-vue/lib.css';
```

A stíluslap tartalmazza a komponensek stílusait, a világos és sötét módhoz tartozó `--bo-*` design tokeneket, valamint a csökkentett mozgásra vonatkozó szabályokat. Egyszer importálja, az alkalmazás belépési pontjában.

Ha az alkalmazás Tailwind CSS v4-et használ, a Tailwind után importálja a `@mrksbnc/bamboo-vue/theme.css` fájlt is, hogy a tokeneket utility osztályként, például `bg-bo-primary` formában használhassa. További információ: [Színek és témázás](../guide/color-and-theming).

## Alapcsomag {#core-package}

A `@workspace/bamboo-core` egy belső workspace-csomag, amelyet a Bamboo Vue-implementációja használ. Definíciókat és manifeszteket tartalmaz, nem pedig egy második, alkalmazások számára készült komponens-API-t. Ha komponenssel járul hozzá a projekthez, egyszerre frissítse a definícióját, a manifesztjét, a Vue-implementációját, a tesztjeit és a dokumentációját.

## Verziókezelési elvárások {#versioning-expectations}

A propok és események változásait kezelje API-változásként. Új támogatott viselkedéshez adjon hozzá dokumentációs példát, az ellenőrizhető viselkedéshez regressziós tesztet, a felhasználók számára látható változáshoz pedig kiadási megjegyzést. A helyi ellenőrzési sorrendet a [Tesztelés és minőség](../guide/testing-and-quality) oldal ismerteti.
