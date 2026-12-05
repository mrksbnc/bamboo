import type { ThemeMessages } from '#/theme/messages/types.js';

export const hu: ThemeMessages = {
	example: {
		copy: 'Másolás',
		copied: 'Másolva',
		copyLabel: 'Kód másolása',
		copiedLabel: 'Kód másolva',
		viewCode: 'Kód megjelenítése',
		hideCode: 'Kód elrejtése',
		codeLabel: 'Példakód',
	},
	landing: {
		eyebrow: 'Vue 3 komponenskönyvtár',
		title: ['Felületépítés', 'egyszerűen.'],
		lead: 'Típusos, manifesztalapú komponensek Vue-hoz. Minden szín és lekerekítés egy tokenből származik, így a megjelenést úgy módosíthatod, hogy a komponensek stílusait nem kell átírnod.',
		getStarted: 'Első lépések',
		viewOnGitHub: 'Megnyitás a GitHubon',
		exampleTitle: 'Komponensek összeállítása a sablonban',
		exampleDescription: 'Az előnézet a mellette lévő kódot mutatja, a kiadott stílusokkal.',
		themingTitle: 'A téma módosítása CSS-változókkal',
		themingDescription:
			'Írj felül egyszer egy tokent, és minden komponens, amely használja, átveszi az új értéket. Nincs szükséged konfigurációs fájlra vagy buildlépésre.',
		sectionsLabel: 'A dokumentáció részei',
		sections: [
			{
				title: 'Komponensek',
				description:
					'Űrlapok, fedőrétegek, navigáció, visszajelzés és adatmegjelenítés. Minden oldalon élő példákat, kódot és API-referenciát találsz.',
				link: 'components/index',
				linkText: 'A komponensek böngészése',
			},
			{
				title: 'Témázás',
				description:
					'Szemantikus tokenek a színhez és a lekerekítéshez, minden színhez egy világos és egy sötét értékkel.',
				link: 'guide/color-and-theming',
				linkText: 'A témázási útmutató elolvasása',
			},
			{
				title: 'Akadálymentesség',
				description:
					'Mit végeznek el helyetted a komponensek, és mit kell még az alkalmazásodnak biztosítania.',
				link: 'guide/accessibility',
				linkText: 'Az akadálymentességi útmutató elolvasása',
			},
		],
		license: 'MIT-licenc alatt kiadva.',
	},
};
