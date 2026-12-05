---
title: Akadálymentesség
description: Útmutató a billentyűzetkezeléshez, a fókuszhoz, az elnevezéshez, az űrlapokhoz, a mozgáshoz és az élő régiókhoz a Bamboo-felületeken.
order: 4
---

# Akadálymentesség

A Bamboo-komponensek akadálymentes alapértelmezéseket biztosítanak, de egyetlen komponens sem tudja kikövetkeztetni az alkalmazás tartalmának jelentését. A végső akadálymentességi szerződés a nevektől, a címkéktől, a kapcsolatoktól, a fókuszsorrendtől és a komponensek összeállításának módjától függ.

## A minimális követelmények {#the-minimum-bar}

- Minden interaktív vezérlőnek van látható címkéje vagy explicit akadálymentes neve.
- Minden űrlapmező a natív vezérlőkapcsolaton keresztül teszi elérhetővé a leírását és a hibaüzenetét.
- Minden párbeszédablaknak, fiókpanelnek, menünek, füllistának és összetett widgetnek van beszédes címkéje.
- Minden billentyűzetes útvonalon látható fókuszjelző van, és nincs billentyűzetcsapda.
- Az állapotváltozások bejelentése nem veszi el a fókuszt.
- Soha nem a szín az egyetlen állapotjelzés.
- A mozgás figyelembe veszi a `prefers-reduced-motion` beállítást.

## Nevek és leírások {#names-and-descriptions}

Akadálymentes névként lehetőleg látható tartalmat használjon. Az `ariaLabel` propot csak a kizárólag ikont tartalmazó vezérlőkhöz használja, vagy akkor, ha a látható szöveg nem elegendő névként.

```vue
<bo-button prefix-icon="download" aria-label="Download report" />
<bo-input
	label="Workspace name"
	description="Use a name your team will recognize."
	v-model="workspaceName"
/>
```

Ne adjon meg olyan `aria-label` értéket, amely ellentmond a látható szövegnek. Ha egy vezérlőnek a komponensen kívül van látható címkéje, kapcsolja össze őket az `ariaLabelledBy` proppal vagy natív `for`/`id` kapcsolattal.

## Űrlaphibák {#form-errors}

A validálás után hagyja meg az értéket a mezőben, azonosítsa a hibás mezőt, és jelentse be a hibát a leíráskapcsolaton keresztül.

```vue
<bo-input
	id="password"
	v-model="password"
	label="Password"
	type="password"
	autocomplete="current-password"
	:error="passwordError"
	aria-describedby="password-requirements"
/>
<p id="password-requirements" class="text-sm text-bo-muted-foreground">
  Use at least 12 characters.
</p>
```

Az `aria-invalid` attribútumot csak akkor használja, ha az érték éppen érvénytelen. Ne jelöljön érvénytelennek egy érintetlen mezőt pusztán azért, mert üres, ha a felhasználó még meg sem kísérelte végrehajtani a műveletet.

## Billentyűzetes viselkedés {#keyboard-behavior}

| Minta                           | Elvárt billentyűzetes viselkedés                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------------------- |
| Gomb, kapcsológomb, kapcsoló    | Az `Enter` és a `Space` aktivál; a fókusz kiszámítható marad                                       |
| Menü és legördülő menü          | A nyílbillentyűk az elemek között mozognak; az `Escape` bezár; az `Enter` kiválaszt                |
| Fülek                           | A nyílbillentyűk a fülek között mozognak; a `Home`/`End` az első/utolsó fülre ugrik, ha támogatott |
| Párbeszédablak és fiókpanel     | Az `Escape` bezárja, ha engedélyezett; a fókusz a felületre kerül, és bezáráskor visszatér         |
| Csúszka                         | A nyílbillentyűk módosítják az értéket; a `Home`/`End` a határértékekre ugrik, ha támogatott       |
| Harmonika és összecsukható elem | Az `Enter`/`Space` átváltja a kiváltó elem állapotát                                               |
| Görgethető terület              | Akadálymentes neve van, és fókuszba kerülhet, ha billentyűzetes görgetésre van szükség             |

Egyéni alkalmazásvezérlőkhöz lehetőség szerint natív elemeket használjon. Ha egy komponens saját billentyűzetmodellel rendelkezik, ne foglalja olyan másik elembe, amely ugyanazokat a billentyűket elfogja.

## Fókuszkezelés {#focus-management}

A fókusznak jeleznie kell a felhasználónak, hol történik a következő művelet.

- Tartsa meg az alapértelmezett fókuszkeretet, kivéve, ha a helyettesítője legalább annyira jól látható.
- Ne távolítsa el a körvonalakat az `outline-none` osztállyal helyettesítő fókuszstílus nélkül.
- Egy modális ablak, fiókpanel, menü vagy felugró panel bezárása után vigye vissza a fókuszt a kiváltó elemre.
- Ha egy művelet után új tartalom jelenik meg, jelentse be, vagy csak akkor helyezze át rá a fókuszt, ha a felhasználónak azonnal cselekednie kell.
- A `bo-visually-hidden` komponenst kiegészítő, képernyőolvasóknak szóló szöveghez használja, ne kötelező vizuális utasításokhoz.

## Párbeszédablakok, fiókpanelek, menük és felugró panelek {#dialogs-drawers-menus-and-popovers}

Adjon nevet minden átfedő elemnek. A látható cím előnyösebb; ennek hiányában adja meg az `ariaLabel` vagy az `ariaLabelledBy` propot. A destruktív műveleteket tegye egyértelművé, és ne hagyatkozzon kizárólag a színre.

```vue
<bo-dialog
	v-model:open="open"
	title="Delete project"
	description="This permanently removes the project and its data."
>
  <template #footer>
    <bo-button kind="ghost" @click="open = false">Cancel</bo-button>
    <bo-button variant="destructive" @click="removeProject">Delete project</bo-button>
  </template>
</bo-dialog>
```

A menük műveleteket tartalmaznak. Ha a tartalom magyarázó jellegű vagy űrlapszerű, a menüszemantika erőltetése helyett használjon párbeszédablakot, felugró panelt vagy fiókpanelt.

## Élő régiók és állapot {#live-regions-and-status}

Olyan eredményhez, amely nem a következő szükséges művelet, használjon toast értesítést vagy figyelmeztetést. Ha a felhasználónak a folytatás előtt javítania kell valamit, használjon soron belüli hibaüzenetet vagy párbeszédablakot.

```vue
<bo-alert variant="success" title="Profile saved">
  Your changes are now visible to your team.
</bo-alert>
```

Az állapotüzenetek legyenek tömörek. Kerülje a másodpercenként sokszor változó folyamatállapot ismételt bejelentését. Hosszú műveleteknél tegye elérhetővé a folyamat értékét és egy állandó címkét.

## Képek, ikonok és diagramok {#images-icons-and-charts}

- A dekoratív ikonok az `aria-hidden="true"` attribútumot vagy a komponens dekoratív beállítását használják.
- Az információt hordozó ikonoknak látható címkére vagy akadálymentes névre van szükségük.
- A képekhez hasznos alternatív szöveg szükséges, kivéve, ha a mellettük lévő szöveg már ugyanazt az információt nyújtja.
- A diagramokhoz tömör akadálymentes címke és a fontos értékek közeli szöveges összefoglalása szükséges.
- A lényeges jelentést ne kizárólag egy SVG-szín vagy egy vizuális jelmagyarázat hordozza.

## Mozgás és csökkentett mozgás {#motion-and-reduced-motion}

A Bamboo CSS-belépési pontja csökkenti az animációk és az átmenetek időtartamát azoknál a felhasználóknál, akik csökkentett mozgást kérnek. Az alkalmazás kódjának is kerülnie kell az olyan mozgást, amely a szükséges információt kizárólag mozgással közvetíti.

```css
@media (prefers-reduced-motion: reduce) {
	.app-transition {
		transition: none;
	}
}
```

## Akadálymentességi ellenőrzés munkafolyamata {#accessibility-audit-workflow}

1. Futtassa a teljes tesztkészletet és a típusellenőrzést.
2. Futtasson automatizált szabályokat, például az axe-et, a jellemző állapotokon, ne csak a kezdőoldalon.
3. Navigáljon az oldalon kizárólag billentyűzettel.
4. Teszteljen 200%-os nagyítással és keskeny nézetablakkal.
5. Tesztelje a világos és a sötét témát, a csökkentett mozgást, és ha elérhető, egy képernyőolvasóval is.
6. Ellenőrizze a dinamikus állapotokat: validálás, betöltés, üres, letiltott, nyitott, kibontott, kijelölt és hibás állapot.

Az automatizált ellenőrzések felismerik a szerkezeti problémákat, de azt nem ellenőrzik, hogy a címkék, az utasítások és a fókusz mozgása érthető-e egy ember számára.

## Komponensellenőrzési térkép {#component-audit-map}

| Szempont                                  | Ellenőrizendő komponensek                                   |
| ----------------------------------------- | ----------------------------------------------------------- |
| Nevek és leírások                         | Input, textarea, select, tags input, slider, progress       |
| Billentyűzettel kezelt összetett vezérlők | Tabs, menu, dropdown, context menu, accordion, toggle group |
| Fókuszcsapdák és a fókusz visszaadása     | Dialog, modal, drawer, popover, hover card                  |
| Állapot és bejelentések                   | Alert, toast, betöltésjelzők, skeleton                      |
| Adatok értelmezése                        | Table, chart, avatar, icon                                  |
