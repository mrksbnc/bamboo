---
title: Színek és témázás
description: Szemantikus színtokenek, sötét mód és tokenfelülírások használata a Bamboo komponensek témázásához.
order: 3
---

# Színek és témázás

A Bamboo komponensek nem használnak nyers palettaszíneket. Szemantikus design tokenek egy kis készletét olvassák, amelyek a `lib.css` által világos és sötét módhoz definiált CSS-változók. Ha minden komponens megjelenését módosítani szeretnéd, ezeket a változókat írd felül. Egyetlen komponens stílusát sem kell módosítanod.

## A tokenek működése {#how-tokens-work}

Minden token egy szerepet ír le, nem egy színt. A `--bo-primary` például a fő művelet színe, a `--bo-muted-foreground` pedig a másodlagos szövegé. A felületként használt tokeneknek van egy hozzájuk tartozó `-foreground` tokenjük a felületen megjelenő szöveghez.

Ha az alkalmazás a Tailwind CSS v4-et használja, a `theme.css` fájlt a Tailwind után importáld. Ez minden tokent egy `bo-` előtagú Tailwind-témaszínre vagy -lekerekítésre képez le, így ugyanezeket a tokeneket a saját markupodban is használhatod:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

```html
<div class="rounded-bo-lg border border-bo-border bg-bo-card p-6 text-bo-card-foreground">
	<p class="text-sm text-bo-muted-foreground">Uses the same tokens as the components.</p>
</div>
```

Tailwind nélkül közvetlenül a változókat használd, például: `background: var(--bo-card)`.

## Színtokenek {#color-tokens}

| Token                                             | Tailwind-szín                                 | Felhasználás                                                             |
| ------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| `--bo-background`, `--bo-foreground`              | `bo-background`, `bo-foreground`              | Az oldal felülete és annak alapértelmezett szövege.                      |
| `--bo-card`, `--bo-card-foreground`               | `bo-card`, `bo-card-foreground`               | Kártyák és más kiemelt felületek.                                        |
| `--bo-popover`, `--bo-popover-foreground`         | `bo-popover`, `bo-popover-foreground`         | Felugró panelek, menük, elemleírások és toast-értesítések.               |
| `--bo-primary`, `--bo-primary-foreground`         | `bo-primary`, `bo-primary-foreground`         | A fő művelet és a kijelölt állapotok. Bamboo-kék.                        |
| `--bo-secondary`, `--bo-secondary-foreground`     | `bo-secondary`, `bo-secondary-foreground`     | Másodlagos műveletek.                                                    |
| `--bo-muted`, `--bo-muted-foreground`             | `bo-muted`, `bo-muted-foreground`             | Visszafogott felületek, leírások és helykitöltő szöveg.                  |
| `--bo-accent`, `--bo-accent-foreground`           | `bo-accent`, `bo-accent-foreground`           | Rámutatási és kiemelt állapotok, például egy menüelemé.                  |
| `--bo-destructive`, `--bo-destructive-foreground` | `bo-destructive`, `bo-destructive-foreground` | Hibák és adatokat eltávolító műveletek.                                  |
| `--bo-success`, `--bo-success-foreground`         | `bo-success`, `bo-success-foreground`         | Befejezett vagy megfelelően működő állapotok.                            |
| `--bo-warning`, `--bo-warning-foreground`         | `bo-warning`, `bo-warning-foreground`         | Olyan állapotok, amelyek figyelmet igényelnek, mielőtt valami meghiúsul. |
| `--bo-border`                                     | `bo-border`                                   | Szegélyek és elválasztók.                                                |
| `--bo-input`                                      | `bo-input`                                    | Az űrlapvezérlők szegélyei.                                              |
| `--bo-ring`                                       | `bo-ring`                                     | Fókuszkeretek.                                                           |
| `--bo-overlay`                                    | `bo-overlay`                                  | A párbeszédablakok, kicsúszó panelek és fiókpanelek mögötti háttérréteg. |
| `--bo-chart-1` to `--bo-chart-5`                  | `bo-chart-1` to `bo-chart-5`                  | A diagram adatsorainak színei, sorrendben.                               |
| `--bo-sidebar`                                    | `bo-sidebar`                                  | Az oldalsáv felülete.                                                    |

Minden foreground token legalább 4,5:1 arányú WCAG-kontrasztot ér el a saját felületén, világos és sötét módban egyaránt. Sötét módban a `--bo-primary`, a `--bo-success` és a `--bo-destructive` világosabb, így az ilyen színű szöveg sötét felületen is olvasható marad. A kitöltött komponensek, például a gombok és a badge-ek, ott a `--bo-primary` színt 80%-os, a másik kettőt 60%-os átlátszatlansággal rajzolják, így a fehér feliratuk megtartja ezt az arányt. Ha felülírsz egy tokent, a párjával alkotott kontrasztarány maradjon legalább 4,5:1.

Az oldalsáv a `--bo-sidebar-foreground`, a `--bo-sidebar-primary`, a `--bo-sidebar-primary-foreground`, a `--bo-sidebar-accent`, a `--bo-sidebar-accent-foreground`, a `--bo-sidebar-border` és a `--bo-sidebar-ring` tokent is olvasd. A Bamboo ezeket nem állítja be: mindegyik arra a tokenre esik vissza, amelynek a nevében nem szerepel a `sidebar`. Csak akkor állítsd be valamelyiket, ha az oldalsávnak el kell térnie az oldal többi részétől.

## Lekerekítés {#radius}

A `--bo-radius` adja meg az alapvető sarokkerekítést. Az alapértelmezett érték `0.625rem` (10 px). A Bamboo ebből négy fokozatot származtat:

| Tailwind-lekerekítés | Érték                          | Alapértelmezett |
| -------------------- | ------------------------------ | --------------- |
| `rounded-bo-sm`      | `calc(var(--bo-radius) - 4px)` | 6 px            |
| `rounded-bo-md`      | `calc(var(--bo-radius) - 2px)` | 8 px            |
| `rounded-bo-lg`      | `var(--bo-radius)`             | 10 px           |
| `rounded-bo-xl`      | `calc(var(--bo-radius) + 4px)` | 14 px           |

Ha minden komponenst szögletessé szeretnél tenni, állítsd be a `--bo-radius: 0.25rem` értéket. Kerekebb sarkokhoz adj meg nagyobb értéket.

## Sötét mód {#dark-mode}

A Bamboo akkor vált sötét értékekre, ha egy szülőelemen, általában a `<html>` elemen, szerepel a `dark` osztály. A `.dark` szabály a `color-scheme: dark` értéket is beállítja, így a natív görgetősávok és űrlapvezérlők is illeszkednek hozzá.

```ts
document.documentElement.classList.toggle('dark', isDark);
```

Ha az operációs rendszer beállítását szeretnéd követni, olvasd ki a `prefers-color-scheme` értékét, és változáskor váltsd az osztályt:

```ts
const query = window.matchMedia('(prefers-color-scheme: dark)');
const apply = () => document.documentElement.classList.toggle('dark', query.matches);
apply();
query.addEventListener('change', apply);
```

## Tokenek felülírása egy márkához {#override-tokens-for-a-brand}

Először a Bamboo-t importáld, majd a változókat egy utána betöltődő stíluslapban írd felül. A világos értékeket a `:root`, a sötét értékeket a `.dark` szabályban írd felül.

```css [app.css]
@import '@mrksbnc/bamboo-vue/lib.css';

:root {
	--bo-primary: oklch(0.55 0.22 300);
	--bo-ring: oklch(0.65 0.2 300);
	--bo-radius: 0.5rem;
}

.dark {
	--bo-primary: oklch(0.65 0.2 300);
	--bo-ring: oklch(0.7 0.16 300);
}
```

Ha egy alkalmazás több témát is használ, a felülírásokat korlátozd egy attribútumra:

```css
[data-theme='forest'] {
	--bo-primary: oklch(0.52 0.15 155);
	--bo-ring: oklch(0.62 0.14 155);
}
```

```html
<div data-theme="forest">
	<bo-button>Save changes</bo-button>
</div>
```

Minden felülírás után ellenőrizd a kontrasztot. Törzsszöveg esetén minden felületi tokennek és a hozzá tartozó `-foreground` tokennek legalább 4,5:1 arányú kontrasztot kell elérnie.

## Egyéni komponensszínek {#custom-component-colors}

A `customColor` proppal rendelkező komponensek bármilyen CSS-színt elfogadnak, változót is. Adatvizualizációhoz, felhasználó által megadott címkékhez vagy egyetlen termékspecifikus kiemelőszínhez használd.

```vue
<bo-text custom-color="var(--bo-primary)">Custom accent</bo-text>
<bo-icon icon="sparkles" custom-color="#c026d3" />
<bo-loading-spinner custom-color="rgb(14 116 144)" aria-label="Loading" />
```

Ne használj egyéni színt olyan állapot jelzésére, amelyhez már létezik változat, például hibához. A változatok követik a témát, és könnyebb őket ellenőrizni.

## Kontraszt és nem színalapú jelzések {#contrast-and-non-color-cues}

- Ne a szín legyen az egyetlen eszköz egy hiba, egy sikeres művelet vagy egy kijelölés jelzésére. Adj hozzá szöveget, ikont vagy szegélyt.
- A fókuszkeretek minden felületen, mindkét témában maradjanak láthatók.
- A letiltott vezérlőket külön teszteld. A csökkentett opacitás miatt a kontraszt elégtelen lehet akkor is, ha az alapszín megfelel.

## Ellenőrzőlista a sötét módhoz {#dark-mode-checklist}

- Teszteld a szöveget, a felületeket, a szegélyeket, a fókuszkereteket, a helykitöltő szövegeket és a súgószövegeket.
- Ne csak a szöveget, hanem a képeket, a diagramokat és az egyéni SVG-színeket is ellenőrizd.
- Ne kódold be fixen a `white` vagy a `black` értéket. Helyettük a `bo-background` és a `bo-foreground` tokent használd.
- Alapértelmezés szerint kövesd a rendszerbeállítást, és tedd lehetővé, hogy a felhasználók kifejezetten kiválaszthassanak egy témát.
