---
title: Modal
description: Semleges fedőrétegablak a saját tartalmadhoz, amelyet sablonból vagy kódból nyithatsz meg.
category: overlay
tags:
  - modal
  - overlay
  - a11y
outline: deep
---

<script setup lang="ts">
import { defineComponent, h, ref } from 'vue';
import { BoButton, BoIcon, BoInput, BoModal, BoModalViewport, useModal } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const sizedOpen = ref(false);
const selectedSize = ref<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default');
const headerOpen = ref(false);
const formOpen = ref(false);
const projectName = ref('Bamboo');
const longOpen = ref(false);
const behaviorOpen = ref(false);

const RenameProject = defineComponent({
	props: { name: { type: String, default: '' } },
	emits: ['close'],
	setup(props, { emit }) {
		const value = ref(props.name);
		return () =>
			h('div', { class: 'flex flex-col gap-4' }, [
				h(BoInput, {
					label: 'Project name',
					modelValue: value.value,
					'onUpdate:modelValue': (next: string) => (value.value = next),
				}),
				h('div', { class: 'flex justify-end gap-2' }, [
					h(BoButton, { size: 'sm', kind: 'outline', onClick: () => emit('close') }, () => 'Cancel'),
					h(BoButton, { size: 'sm', onClick: () => emit('close') }, () => 'Save'),
				]),
			]);
	},
});

const { show, clear } = useModal();

function openRename(): void {
	show({ title: 'Rename project', size: 'sm', content: RenameProject, contentProps: { name: 'Bamboo' } });
}

const basicExample = `<bo-button size="sm" @click="open = true">Open modal</bo-button>
<bo-modal v-model:open="open" title="Project settings">
  <p>Update the name and visibility of this project.</p>
</bo-modal>`;

const sizesExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
  <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
  <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
  <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
</div>
<bo-modal v-model:open="sizedOpen" :size="selectedSize" title="Modal size">
  <p>The panel width follows the selected button.</p>
</bo-modal>`;

const headerExample = `<bo-button size="sm" kind="outline" @click="headerOpen = true">Show upload result</bo-button>
<bo-modal v-model:open="headerOpen" size="sm" aria-label="Upload complete">
  <template #header>
    <bo-icon icon="check_circle" variant="success" />
    <strong>Upload complete</strong>
  </template>
  <p>Three files were uploaded to the shared folder.</p>
</bo-modal>`;

const formExample = `<bo-button size="sm" @click="formOpen = true">Edit project</bo-button>
<bo-modal v-model:open="formOpen" title="Edit project">
  <bo-input v-model="projectName" label="Project name" />
  <template #footer>
    <bo-button size="sm" kind="outline" @click="formOpen = false">Cancel</bo-button>
    <bo-button size="sm" @click="formOpen = false">Save changes</bo-button>
  </template>
</bo-modal>`;

const longExample = `<bo-button size="sm" kind="outline" @click="longOpen = true">Read the terms</bo-button>
<bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
  <p v-for="section in 20" :key="section">
    Section {{ section }}. Shared content is visible to the members of your organization.
  </p>
  <template #footer>
    <bo-button size="sm" @click="longOpen = false">Accept</bo-button>
  </template>
</bo-modal>`;

const behaviorExample = `<bo-button size="sm" kind="outline" @click="behaviorOpen = true">Start import</bo-button>
<bo-modal
  v-model:open="behaviorOpen"
  title="Import in progress"
  :close-on-backdrop="false"
  :close-on-escape="false"
  :show-close="false"
>
  <p>Keep this window open until the import finishes.</p>
  <template #footer>
    <bo-button size="sm" @click="behaviorOpen = false">Done</bo-button>
  </template>
</bo-modal>`;

const managedExample = `<div class="flex flex-wrap gap-2">
  <bo-button size="sm" @click="openRename">Rename project</bo-button>
  <bo-button size="sm" kind="outline" @click="clear">Close all modals</bo-button>
</div>
<bo-modal-viewport />`;
</script>

# Modal

A `bo-modal` egy semleges ablak az oldal fölött az általad készített tartalomhoz: egy űrlaphoz, egy többlépéses folyamathoz, egy előnézethez vagy egy teljes komponenshez. A panelt a `body` elembe teleportálja, és elsötétíti mögötte az oldalt. Amíg a modális ablak nyitva van, zárolja az oldal görgetését, a panelen belül tartja a billentyűzetfókuszt, és az Esc billentyű lenyomására bezárul. Bezáráskor a fókusz visszakerül arra az elemre, amely megnyitotta.

A modális ablakot megnyithatod egy sablonból a `v-model:open` direktívával, vagy kódból a [`useModal`](#open-a-modal-from-code) segítségével. A `useModal` az átadott komponenst a modális ablak törzsében jeleníti meg, így egy táblázatsor művelete vagy egy mélyen beágyazott komponens is megnyithatja ugyanazt az ablakot anélkül, hogy a sablonja hozzá tartozna.

## Modális ablak vagy párbeszédablak {#modal-or-dialog}

A `bo-modal` és a [`bo-dialog`](./dialog) ugyanúgy viselkedik fedőrétegként, de más feladatot old meg:

| Jellemző             | `bo-modal`                                                        | `bo-dialog`                                   |
| -------------------- | ----------------------------------------------------------------- | --------------------------------------------- |
| Cél                  | Tároló a saját tartalmadhoz és komponenseidhez                    | Üzenet vagy rövid feladat címmel és leírással |
| Fejléc               | `title`, vagy bármilyen tartalom a `header` slotban               | `title`, `description` és egy opcionális ikon |
| Vizuális hangsúly    | Mindig semleges                                                   | `info`, `warning` és `destructive` változat   |
| Megnyitás kódból     | `useModal().show()` egy tartalomkomponenssel                      | Csak sablonból                                |
| Akadálymentes leírás | Alapértelmezés szerint nincs. Add át az `ariaDescribedBy` propot. | A `description` prop                          |

Ha a felhasználónak egy jelentős következményekkel járó műveletet kell megerősítenie vagy elvetnie, a [`bo-alert-dialog`](./alert-dialog) komponenst használd.

## Alapvető használat {#basic-usage}

A modális ablakot a `v-model:open` direktívával vezérelheted. A `title` prop megjeleníti a fejlécet, és megnevezi a panelt a kisegítő technológiák számára. Az alapértelmezett slot a törzs. A fejlécet, a törzset és a láblécet 16 px-es térköz választja el egymástól.

<ExampleFrame :code="basicExample">
  <bo-button size="sm" @click="open = true">Open modal</bo-button>
  <bo-modal v-model:open="open" title="Project settings">
    <p>Update the name and visibility of this project.</p>
  </bo-modal>
</ExampleFrame>

## Méretek {#sizes}

A `size` prop az `sm` törésponttól felfelé a panel maximális szélességét állítja be: az `sm` 384 px, a `default` 512 px, az `lg` 672 px, az `xl` 896 px széles, a `full` pedig a képernyőt tölti ki egy 16 px-es margó kivételével. Az `sm` töréspont alatt minden méret a képernyőt tölti ki a margó kivételével.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="selectedSize = 'sm'; sizedOpen = true">Small</bo-button>
    <bo-button size="sm" @click="selectedSize = 'default'; sizedOpen = true">Default</bo-button>
    <bo-button size="sm" @click="selectedSize = 'lg'; sizedOpen = true">Large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'xl'; sizedOpen = true">Extra large</bo-button>
    <bo-button size="sm" @click="selectedSize = 'full'; sizedOpen = true">Full</bo-button>
  </div>
  <bo-modal v-model:open="sizedOpen" :size="selectedSize" title="Modal size">
    <p>The panel width follows the selected button.</p>
  </bo-modal>
</ExampleFrame>

## Egyéni fejléc {#custom-header}

A `header` slot a generált címet helyettesíti. A tartalma egy sorban áll, így egy ikon és egy címsor egy vonalba kerül. Mivel a slotnak nincs generált címe, állítsd be az `ariaLabel` propot, vagy az `ariaLabelledBy` propot a címsorod azonosítójával, hogy a modális ablaknak megmaradjon az akadálymentes neve.

<ExampleFrame :code="headerExample">
  <bo-button size="sm" kind="outline" @click="headerOpen = true">Show upload result</bo-button>
  <bo-modal v-model:open="headerOpen" size="sm" aria-label="Upload complete">
    <template #header>
      <bo-icon icon="check_circle" variant="success" />
      <strong>Upload complete</strong>
    </template>
    <p>Three files were uploaded to the shared folder.</p>
  </bo-modal>
</ExampleFrame>

## Űrlapok és lábléc-műveletek {#forms-and-footer-actions}

A mezőket a törzsben, a műveleteket a `footer` slotban helyezd el. A modális ablak csak akkor jeleníti meg a láblécet, ha megadod a slotot. Keskeny képernyőn a lábléc egymás alá rendezi a gombokat, és az utolsó kerül felülre. Az `sm` törésponttól felfelé egy sorba, a panel végére helyezi őket.

<ExampleFrame :code="formExample">
  <bo-button size="sm" @click="formOpen = true">Edit project</bo-button>
  <bo-modal v-model:open="formOpen" title="Edit project">
    <bo-input v-model="projectName" label="Project name" />
    <template #footer>
      <bo-button size="sm" kind="outline" @click="formOpen = false">Cancel</bo-button>
      <bo-button size="sm" @click="formOpen = false">Save changes</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Hosszú tartalom {#long-content}

A panel soha nem magasabb, mint a képernyő egy 16 px-es margó nélkül. Ha a tartalom hosszabb, a törzs görgethető, a fejléc és a lábléc pedig látható marad. A törzs görgetése soha nem görgeti a mögötte lévő oldalt.

<ExampleFrame :code="longExample">
  <bo-button size="sm" kind="outline" @click="longOpen = true">Read the terms</bo-button>
  <bo-modal v-model:open="longOpen" size="lg" title="Terms of service">
    <p v-for="section in 20" :key="section">
      Section {{ section }}. Shared content is visible to the members of your organization.
    </p>
    <template #footer>
      <bo-button size="sm" @click="longOpen = false">Accept</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Bezárási viselkedés {#closing-behavior}

Alapértelmezés szerint a bezárás gomb, a háttérrétegre kattintás és az Esc billentyű zárja be a modális ablakot. Mindegyik kiváltja a `close` eseményt, valamint az `update:open` eseményt `false` értékkel. A modális ablak nem módosítja magától az `open` értékét, így a szülőkomponens dönti el, hogy bezárul-e. Ha azt szeretnéd, hogy a modális ablak egy folyamat végéig nyitva maradjon, állítsd a `closeOnBackdrop` és a `closeOnEscape` propot `false` értékre. Ha a `showClose` propot is `false` értékre állítod, helyezz el a modális ablakban egy gombot, amely bezárja.

<ExampleFrame :code="behaviorExample">
  <bo-button size="sm" kind="outline" @click="behaviorOpen = true">Start import</bo-button>
  <bo-modal
    v-model:open="behaviorOpen"
    title="Import in progress"
    :close-on-backdrop="false"
    :close-on-escape="false"
    :show-close="false"
  >
    <p>Keep this window open until the import finishes.</p>
    <template #footer>
      <bo-button size="sm" @click="behaviorOpen = false">Done</bo-button>
    </template>
  </bo-modal>
</ExampleFrame>

## Modális ablak megnyitása kódból {#open-a-modal-from-code}

Akkor használd a `useModal` függvényt, ha a modális ablakot megnyitó kódhoz nem tartozik az ablak sablonja. Csatold a `bo-modal-viewport` komponenst egyszer az alkalmazáskeretbe. Ez megjelenít minden modális ablakot, amelyet a `show` megnyit, egymásra rétegezve a megnyitás sorrendjében.

1. Írd meg a tartalmat komponensként. A modális ablak törzsében jelenik meg, ezért a saját műveleteit is tartalmazza. Amikor kiváltja a `close` eseményt, a viewport bezárja a modális ablakot:

   ```vue
   <!-- RenameProject.vue -->
   <template>
   	<div class="flex flex-col gap-4">
   		<bo-input v-model="value" label="Project name" />
   		<div class="flex justify-end gap-2">
   			<bo-button size="sm" kind="outline" @click="emit('close')">Cancel</bo-button>
   			<bo-button size="sm" @click="emit('close')">Save</bo-button>
   		</div>
   	</div>
   </template>

   <script setup lang="ts">
   import { ref } from 'vue';

   const props = defineProps<{ name: string }>();
   const emit = defineEmits<{ close: [] }>();
   const value = ref(props.name);
   </script>
   ```

2. Add át a komponenst a `show` függvénynek a modális ablak és a komponens propjaival együtt:

   ```ts
   import { useModal } from '@mrksbnc/bamboo-vue';
   import RenameProject from './RenameProject.vue';

   const { show, clear } = useModal();

   function openRename(): void {
   	show({
   		title: 'Rename project',
   		size: 'sm',
   		content: RenameProject,
   		contentProps: { name: 'Bamboo' },
   	});
   }
   ```

<ExampleFrame :code="managedExample">
  <div class="flex flex-wrap gap-2">
    <bo-button size="sm" @click="openRename">Rename project</bo-button>
    <bo-button size="sm" kind="outline" @click="clear">Close all modals</bo-button>
  </div>
  <bo-modal-viewport />
</ExampleFrame>

A `show` visszaadja az új modális ablak azonosítóját. Add át a `dismiss` függvénynek, ha kódból szeretnéd bezárni az adott ablakot, vagy hívd meg a `clear` függvényt az összes modális ablak bezárásához. A `BambooVue` plugin használatakor minden alkalmazásnak saját modálisablak-állapota van. Plugin nélkül vagy egy komponensen kívül a `useModal` egyetlen közös állapotot ad vissza.

## Akadálymentesség {#accessibility}

- A panel `role="dialog"` és `aria-modal="true"` attribútummal rendelkezik. Ha beállítod a `title` propot, a panel az `aria-labelledby` attribútummal hivatkozik rá.
- A panelnek alapértelmezés szerint nincs `aria-describedby` attribútuma, mert a képernyőolvasó különben a megnyitáskor a teljes törzset felolvasná, például egy űrlap minden mezőjét. Rövid leíráshoz jelenítsd meg a leírást egy azonosítóval a törzsben, és add át az azonosítót az `ariaDescribedBy` propnak.
- Ha a `header` slot helyettesíti a címet, állítsd be az `ariaLabel` vagy az `ariaLabelledBy` propot, hogy a modális ablaknak megmaradjon az akadálymentes neve.
- A modális ablak megnyitásakor a fókusz a panelre kerül. A Tab és a Shift+Tab a panelen belüli fókuszálható elemek között lépked körbe, és soha nem éri el a mögötte lévő oldalt.
- A modális ablak bezárásakor a fókusz visszakerül arra az elemre, amelyen a megnyitás előtt volt.
- Ha az első fölött egy második modális ablakot nyitsz meg, az Esc és a Tab billentyűt csak a legfelső kezeli, és az oldal mindaddig zárolva marad, amíg mindkettő be nem zárul.

## Használati irányelvek {#usage-guidance}

- Modális ablakot akkor használj, ha a felhasználónak be kell fejeznie vagy el kell vetnie egy feladatot, mielőtt visszatér az oldalra, például egy rekord szerkesztésekor. A várni tudó információkhoz az oldalon megjelenő üzenetet vagy egy [toastot](./toast) használj.
- Ne nyiss meg modális ablakot az oldal betöltésekor vagy felhasználói művelet nélkül.
- Egy elsődleges műveletet helyezz el a láblécben, és a visszavonás lehetőségét tedd könnyen megtalálhatóvá.
- Ne rétegezz egymásra kettőnél több modális ablakot. Ha egy folyamatnak több lépésre van szüksége, egyetlen modális ablakon belül jelenítsd meg őket.
- Ne kapcsold ki egyszerre a bezárás gombot, a háttérréteget és az Esc billentyűt, hacsak a folyamatot nem kell előbb befejezni.

## API-referencia {#api-reference}

### Propok {#props}

| Prop              | Típus                                | Alapértelmezett        | Leírás                                                                                            |
| ----------------- | ------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------- |
| `id`              | `string`                             | Automatikusan generált | A modális ablak paneljének azonosítója. A cím azonosítója a panel azonosítója `-title` utótaggal. |
| `dataTestId`      | `string`                             | Automatikusan generált | A modális ablak paneljének `data-testid` értéke.                                                  |
| `open`            | `boolean`                            | `false`                | Ha `true`, a modális ablak nyitva van. A `v-model:open` direktívával használd.                    |
| `title`           | `string`                             | -                      | A generált fejlécben megjelenő cím. Ez nevezi meg a panelt.                                       |
| `size`            | `BoModalSize`                        | `default`              | A panel maximális szélessége: `sm`, `default`, `lg`, `xl` vagy `full`.                            |
| `closeOnBackdrop` | `boolean`                            | `true`                 | Ha `true`, a háttérrétegre való kattintás bezárja a modális ablakot.                              |
| `closeOnEscape`   | `boolean`                            | `true`                 | Ha `true`, az Esc billentyű lenyomása bezárja a modális ablakot.                                  |
| `showClose`       | `boolean`                            | `true`                 | Ha `true`, a modális ablak a jobb felső sarkában bezárás gombot jelenít meg.                      |
| `closeAriaLabel`  | `string`                             | `Close`                | A bezárás gomb akadálymentes neve.                                                                |
| `role`            | `HTMLAttributes['role']`             | `dialog`               | A panel ARIA-szerepköre.                                                                          |
| `ariaLabel`       | `HTMLAttributes['aria-label']`       | -                      | A panel akadálymentes neve, ha nincs látható cím, amely megnevezi.                                |
| `ariaLabelledBy`  | `HTMLAttributes['aria-labelledby']`  | -                      | A panelt megnevező elem azonosítója. Felülírja a generált cím azonosítóját.                       |
| `ariaDescribedBy` | `HTMLAttributes['aria-describedby']` | -                      | A panelt leíró elem azonosítója. Alapértelmezés szerint a panelnek nincs leírása.                 |

### Események {#events}

| Esemény       | Adat      | Leírás                                                                              |
| ------------- | --------- | ----------------------------------------------------------------------------------- |
| `close`       | -         | A bezárás gomb, a háttérréteg vagy az Esc billentyű a modális ablak bezárását kéri. |
| `update:open` | `boolean` | A modális ablak `false` értékkel váltja ki, a `close` eseménnyel egy időben.        |

### Slotok {#slots}

| Név       | Leírás                                                       |
| --------- | ------------------------------------------------------------ |
| `default` | A modális ablak törzse. Görgethető, ha a tartalom túl magas. |
| `header`  | A generált címet helyettesítő tartalom, egy sorba rendezve.  |
| `footer`  | A lábléc tartalma, általában a műveletgombok.                |

### useModal {#usemodal}

A `useModal()` az aktuális alkalmazás modálisablak-állapotát adja vissza.

| Tag       | Típus                                    | Leírás                                                                     |
| --------- | ---------------------------------------- | -------------------------------------------------------------------------- |
| `modals`  | `Readonly<Ref<readonly ModalMessage[]>>` | A nyitott modális ablakok, a legalsótól a legfelsőig.                      |
| `show`    | `(options: ModalOptions) => string`      | Megnyit egy modális ablakot a többi fölött, és visszaadja az azonosítóját. |
| `dismiss` | `(id: string) => void`                   | Bezárja a megadott azonosítójú modális ablakot.                            |
| `clear`   | `() => void`                             | Bezárja az összes modális ablakot.                                         |

A `ModalOptions` a `bo-modal` minden propját elfogadja az `id`, a `dataTestId` és az `open` kivételével, és még két beállítást:

| Beállítás      | Típus                     | Leírás                                                                                               |
| -------------- | ------------------------- | ---------------------------------------------------------------------------------------------------- |
| `content`      | `Component`               | A modális ablak törzsében megjelenő komponens. Amikor kiváltja a `close` eseményt, az ablak bezárul. |
| `contentProps` | `Record<string, unknown>` | A `content` propjai.                                                                                 |
