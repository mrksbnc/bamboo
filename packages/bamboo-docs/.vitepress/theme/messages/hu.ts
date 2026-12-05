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
		eyebrow: 'Komponenskönyvtár Vue 3-hoz',
		title: ['Építsen felületeket.', 'Tartsa kézben az irányítást.'],
		lead: 'Típusos, manifesztalapú komponensek Vue-hoz. Minden szín és lekerekítés egy tokenből származik, így a megjelenést a komponensek stílusainak átírása nélkül módosíthatja.',
		getStarted: 'Első lépések',
		viewOnGitHub: 'Megtekintés a GitHubon',
		exampleTitle: 'Komponensek összeállítása a sablonban',
		exampleDescription: 'Az előnézet a mellette lévő kód, a kiadott stílusokkal renderelve.',
		themingTitle: 'A téma módosítása CSS-változókkal',
		themingDescription:
			'Írjon felül egy tokent egyszer, és minden komponens, amely használja, követi. Nincs szükség konfigurációs fájlra vagy buildlépésre.',
		sectionsLabel: 'A dokumentáció részei',
		sections: [
			{
				title: 'Komponensek',
				description:
					'Űrlapok, overlayek, navigáció, visszajelzés és adatmegjelenítés. Minden oldalon élő példák, kód és API-referencia található.',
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
					'Mit intéznek el Ön helyett a komponensek, és mit kell az alkalmazásnak még biztosítania.',
				link: 'guide/accessibility',
				linkText: 'Az akadálymentességi útmutató elolvasása',
			},
		],
		license: 'Az MIT-licenc alatt jelent meg.',
	},
};
