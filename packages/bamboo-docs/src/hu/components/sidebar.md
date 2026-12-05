---
title: Sidebar
description: Alkalmazás-oldalsáv összeállítása csoportokból, menükből és műveletekből.
category: navigation
tags:
  - sidebar
  - navigation
  - layout
outline: deep
---

<script setup lang="ts">
import {
  BoSidebar,
  BoSidebarContent,
  BoSidebarFooter,
  BoSidebarGroup,
  BoSidebarHeader,
  BoSidebarInset,
  BoSidebarMenu,
  BoSidebarMenuBadge,
  BoSidebarMenuButton,
  BoSidebarMenuItem,
  BoSidebarMenuSub,
  BoSidebarMenuAction,
  BoSidebarMenuSubItem,
  BoSidebarProvider,
  BoSidebarTrigger,
} from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const collapsed = ref(false);
const iconCollapsed = ref(true);
const helpOpen = ref(false);

const basicExample = `<div class="flex h-96 w-full overflow-hidden rounded-lg border border-bo-border">
  <bo-sidebar aria-label="Workspace">
    <bo-sidebar-header>
      <bo-sidebar-menu>
        <bo-sidebar-menu-button icon="command" label="Acme Inc." />
      </bo-sidebar-menu>
    </bo-sidebar-header>
    <bo-sidebar-content>
      <bo-sidebar-group label="Platform">
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
          <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox">
            <bo-sidebar-menu-badge>24</bo-sidebar-menu-badge>
          </bo-sidebar-menu-item>
        </bo-sidebar-menu>
      </bo-sidebar-group>
    </bo-sidebar-content>
    <bo-sidebar-footer>
      <bo-sidebar-menu>
        <bo-sidebar-menu-button icon="user" label="Account" />
      </bo-sidebar-menu>
    </bo-sidebar-footer>
  </bo-sidebar>
  <bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
</div>`;

const groupExample = `<bo-sidebar aria-label="Projects">
  <bo-sidebar-content>
    <bo-sidebar-group label="Projects">
      <bo-sidebar-menu>
        <bo-sidebar-menu-item href="#" icon="folder" label="Website" />
        <bo-sidebar-menu-sub>
          <bo-sidebar-menu-sub-item href="#" label="Design system" active />
          <bo-sidebar-menu-sub-item href="#" label="Marketing" />
        </bo-sidebar-menu-sub>
      </bo-sidebar-menu>
    </bo-sidebar-group>
    <bo-sidebar-group v-model:open="helpOpen" label="Help" collapsible>
      <bo-sidebar-menu>
        <bo-sidebar-menu-item href="#" icon="life_buoy" label="Support" />
      </bo-sidebar-menu>
    </bo-sidebar-group>
  </bo-sidebar-content>
</bo-sidebar>`;

const collapseExample = `<bo-sidebar-provider v-model:collapsed="collapsed" class="h-64">
  <bo-sidebar collapsible aria-label="Workspace">
    <bo-sidebar-content>
      <bo-sidebar-menu>
        <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
      </bo-sidebar-menu>
    </bo-sidebar-content>
  </bo-sidebar>
  <bo-sidebar-inset class="p-4">
    <bo-sidebar-trigger />
  </bo-sidebar-inset>
</bo-sidebar-provider>`;

const actionExample = `<bo-sidebar-menu>
  <bo-sidebar-menu-item href="#" icon="folder" label="Website">
    <template #action>
      <bo-sidebar-menu-action icon="more_horizontal" label="Website options" show-on-hover />
    </template>
  </bo-sidebar-menu-item>
</bo-sidebar-menu>`;

const iconExample = `<bo-sidebar-provider v-model:collapsed="collapsed" shortcut="b">
  <bo-sidebar collapsible collapse-mode="icon" aria-label="Workspace">
    <bo-sidebar-content>
      <bo-sidebar-group label="Platform">
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
          <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox" />
        </bo-sidebar-menu>
      </bo-sidebar-group>
    </bo-sidebar-content>
  </bo-sidebar>
  <bo-sidebar-inset class="p-4">
    <bo-sidebar-trigger />
  </bo-sidebar-inset>
</bo-sidebar-provider>`;

const sideExample = `<bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
<bo-sidebar side="right" width="12rem" aria-label="Inspector">
  <bo-sidebar-content>
    <bo-sidebar-menu>
      <bo-sidebar-menu-button icon="layers" label="Layers" active />
      <bo-sidebar-menu-button icon="sliders" label="Properties" />
    </bo-sidebar-menu>
  </bo-sidebar-content>
</bo-sidebar>`;
</script>

# Sidebar

A `bo-sidebar` komponenst egy alkalmazás fő navigációjához használja. Egymással kombinálható részekből áll: egy fejlécből, csoportokat és menüket tartalmazó görgethető tartalomból, egy láblécből, valamint egy inset területből a mellette megjelenő oldal számára.

## Alapvető használat {#basic-usage}

Helyezze az oldalsávot és az inset területet egymás mellé egy olyan flex tárolóban, amely meghatározza a magasságot.

<ExampleFrame :code="basicExample">
  <div class="flex h-96 w-full overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar aria-label="Workspace">
      <bo-sidebar-header>
        <bo-sidebar-menu>
          <bo-sidebar-menu-button icon="command" label="Acme Inc." />
        </bo-sidebar-menu>
      </bo-sidebar-header>
      <bo-sidebar-content>
        <bo-sidebar-group label="Platform">
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
            <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox">
              <bo-sidebar-menu-badge>24</bo-sidebar-menu-badge>
            </bo-sidebar-menu-item>
          </bo-sidebar-menu>
        </bo-sidebar-group>
      </bo-sidebar-content>
      <bo-sidebar-footer>
        <bo-sidebar-menu>
          <bo-sidebar-menu-button icon="user" label="Account" />
        </bo-sidebar-menu>
      </bo-sidebar-footer>
    </bo-sidebar>
    <bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
  </div>
</ExampleFrame>

Hivatkozáshoz a `bo-sidebar-menu-item`, művelethez a `bo-sidebar-menu-button` komponenst használja.

## Csoportok és almenük {#groups-and-sub-menus}

Egy csoportnak van címkéje és saját menüje. Állítsa be a `collapsible` propot, hogy a felhasználók bezárhassák a csoportot, az állapotot pedig a `v-model:open` kötéssel vezérelheti. Második szinthez ágyazzon egy `bo-sidebar-menu-sub` elemet a menübe.

<ExampleFrame :code="groupExample">
  <div class="flex h-80 w-full overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar aria-label="Projects">
      <bo-sidebar-content>
        <bo-sidebar-group label="Projects">
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="folder" label="Website" />
            <bo-sidebar-menu-sub>
              <bo-sidebar-menu-sub-item href="#" label="Design system" active />
              <bo-sidebar-menu-sub-item href="#" label="Marketing" />
            </bo-sidebar-menu-sub>
          </bo-sidebar-menu>
        </bo-sidebar-group>
        <bo-sidebar-group v-model:open="helpOpen" label="Help" collapsible>
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="life_buoy" label="Support" />
          </bo-sidebar-menu>
        </bo-sidebar-group>
      </bo-sidebar-content>
    </bo-sidebar>
  </div>
</ExampleFrame>

## Menüműveletek {#menu-actions}

Ha ugyanabban a sorban egy második vezérlőre is szükség van, használja a `bo-sidebar-menu-item` vagy a `bo-sidebar-menu-button` komponens `action` slotját. A slot a hivatkozás vagy a gomb mellett jelenik meg, nem azon belül. Állítsa be a `show-on-hover` propot, ha a műveletnek csak akkor kell megjelennie, amikor a sor fölé viszik az egeret, vagy a sor fókuszba kerül. Érintőképernyőn a művelet mindig látható.

<ExampleFrame :code="actionExample">
  <div class="flex h-32 w-64 overflow-hidden rounded-lg border border-bo-border p-2">
    <bo-sidebar-menu>
      <bo-sidebar-menu-item href="#" icon="folder" label="Website">
        <template #action>
          <bo-sidebar-menu-action icon="more_horizontal" label="Website options" show-on-hover />
        </template>
      </bo-sidebar-menu-item>
    </bo-sidebar-menu>
  </div>
</ExampleFrame>

## Az oldalsáv összecsukása {#collapse-the-sidebar}

Helyezze az oldalsávot és az oldalt egy `bo-sidebar-provider` komponensbe, és állítsa be a `collapsible` propot az oldalsávon. Az állapotot a provider tárolja, így a `bo-sidebar-trigger` és a `useSidebar()` bárhol működik azon belül. Az állapot olvasásához vagy beállításához kösse hozzá a `v-model:collapsed` direktívát a providerhez.

<ExampleFrame :code="collapseExample">
  <bo-sidebar-provider v-model:collapsed="collapsed" class="h-64 overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar collapsible aria-label="Workspace">
      <bo-sidebar-content>
        <bo-sidebar-menu>
          <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
        </bo-sidebar-menu>
      </bo-sidebar-content>
    </bo-sidebar>
    <bo-sidebar-inset class="p-4">
      <bo-sidebar-trigger />
    </bo-sidebar-inset>
  </bo-sidebar-provider>
</ExampleFrame>

A kiváltó elemet az oldalsávon kívül helyezze el. Az összecsukott oldalsáv mindent elrejt, ami benne van, kivéve a `bo-sidebar-rail` elemet: ez egy keskeny sáv a szélén, amely kattintásra kinyitja és összecsukja az oldalsávot. A sávnak a `bo-sidebar` közvetlen gyermekének kell lennie. Kis képernyőn és `top` oldalsávban nem jelenik meg.

Provider nélkül magára a `bo-sidebar` komponensre kösse a `v-model:collapsed` direktívát, és az értéket egy saját vezérlővel váltsa. Provideren belül a `bo-sidebar` `collapsed` propjának nincs hatása.

### Összecsukás ikonokra {#collapse-to-icons}

Állítsa be a `collapse-mode="icon"` attribútumot, ha a menü ikonjait egy sávban meg szeretné tartani. A sávban a csoportcímkék, a jelvények, a műveletek és az almenük rejtve maradnak. Minden elem egy elemleírásban mutatja a címkéjét, amikor fölé viszik az egeret, vagy billentyűzettel fókuszba kerül. Más szöveg megjelenítéséhez állítsa be az elem `tooltip` propját. Minden elemnek adjon ikont.

<ExampleFrame :code="iconExample">
  <bo-sidebar-provider v-model:collapsed="iconCollapsed" class="h-64 overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar collapsible collapse-mode="icon" aria-label="Workspace">
      <bo-sidebar-content>
        <bo-sidebar-group label="Platform">
          <bo-sidebar-menu>
            <bo-sidebar-menu-item href="#" icon="home" label="Dashboard" active />
            <bo-sidebar-menu-item href="#" icon="inbox" label="Inbox" />
          </bo-sidebar-menu>
        </bo-sidebar-group>
      </bo-sidebar-content>
    </bo-sidebar>
    <bo-sidebar-inset class="p-4">
      <bo-sidebar-trigger />
    </bo-sidebar-inset>
  </bo-sidebar-provider>
</ExampleFrame>

A `top` oldalsávnak nincs ikonsávja, és összecsukott állapotban rejtve van.

### Kis képernyők {#small-screens}

Provideren belül az összecsukható oldalsáv kicsúszó panelként nyílik meg az oldal fölött, ha a nézetablak 768 képpontnál keskenyebb. A panelt a kiváltó elem nyitja meg. Az Esc billentyű, a panelen kívüli kattintás és a panelen lévő hivatkozások bezárják. Más szélességhez állítsa be a provider `mobile-breakpoint` propját, vagy adja meg a `0` értéket, ha az oldalsávnak az oldal mellett kell maradnia. A panel szélességének módosításához állítsa be az oldalsáv `mobile-width` propját.

A panelnek saját állapota van, ezért a bezárása nem módosítja a `collapsed` értékét.

### Billentyűparancs {#keyboard-shortcut}

Állítsa a provider `shortcut` propját egy billentyűre, például a `b` billentyűre. Ezt követően a Control vagy a Command billentyű ezzel a billentyűvel együtt kinyitja vagy összecsukja az oldalsávot. A provider figyelmen kívül hagyja a billentyűt, amíg valaki formázott szöveget szerkeszt, és alapértelmezés szerint egyetlen billentyűt sem figyel.

## Oldal és szélesség {#side-and-width}

A `side` értéke lehet `left`, `right` vagy `top`, a `width` értéke pedig bármilyen CSS-hosszúság. A `width` propnak `top` oldalsávon nincs hatása.

<ExampleFrame :code="sideExample">
  <div class="flex h-64 w-full overflow-hidden rounded-lg border border-bo-border">
    <bo-sidebar-inset class="p-4">Page content</bo-sidebar-inset>
    <bo-sidebar side="right" width="12rem" aria-label="Inspector">
      <bo-sidebar-content>
        <bo-sidebar-menu>
          <bo-sidebar-menu-button icon="layers" label="Layers" active />
          <bo-sidebar-menu-button icon="sliders" label="Properties" />
        </bo-sidebar-menu>
      </bo-sidebar-content>
    </bo-sidebar>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A `bo-sidebar` egy `aside`, a `bo-sidebar-menu` egy `nav` elemet jelenít meg. Minden oldalsávnak adjon egyedi `aria-label` értéket.
- A `bo-sidebar-inset` a `main` landmarkot jeleníti meg. Egy oldalon egyet használjon.
- Az aktív hivatkozás `aria-current="page"` attribútumot kap. Az aktív `bo-sidebar-menu-button` csak megjelenésében aktív, ezért az `aria-pressed` vagy az `aria-current` attribútumot saját kezűleg állítsa be rajta.
- A látható szöveg nélküli vezérlők alapértelmezés szerint angol nyelvű akadálymentes nevet kapnak. Ennek lecseréléséhez állítsa be a `label` propot a `bo-sidebar-menu-action`, a `bo-sidebar-group-action`, a `bo-sidebar-trigger` és a `bo-sidebar-rail` komponensen.
- Az összecsukható csoport gombja a csoport címkéjéből kapja a nevét. Más név használatához állítsa be a `toggle-label` propot. A gomb `aria-expanded` és `aria-controls` attribútummal rendelkezik.
- A bezárt csoport tartalma `inert`, így nem kerülhet fókuszba.
- A `bo-sidebar-trigger` és a `bo-sidebar-rail` `aria-expanded` attribútummal rendelkezik, és az `aria-controls` attribútummal az oldalsávra mutat.
- Kis képernyőn a panel `dialog` szerepkörű, nyitott állapotban benn tartja a fókuszt, bezáráskor pedig visszaadja a fókuszt a kiváltó elemnek. Amíg a panel zárva van, a kiváltó elemnek nincs `aria-controls` attribútuma, mert a panel nincs az oldalon.
- Az ikonokra összecsukott oldalsáv megtartja a címkéket a kisegítő technológiák számára, az elemleírásokat pedig elrejti előlük.
- A `bo-sidebar-menu-sub` egy `ul` elemet jelenít meg. Csak `bo-sidebar-menu-sub-item` elemeket helyezzen bele.

## API-referencia {#api-reference}

### BoSidebarProvider propok {#bosidebarprovider-props}

| Prop               | Típus     | Alapértelmezett        | Leírás                                                                                                                |
| ------------------ | --------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `id`               | `string`  | Automatikusan generált | Az elem azonosítója.                                                                                                  |
| `dataTestId`       | `string`  | Automatikusan generált | Teszt azonosító attribútum.                                                                                           |
| `collapsed`        | `boolean` | `false`                | Összecsukott állapot, a `v-model:collapsed` használja.                                                                |
| `mobileBreakpoint` | `number`  | `768`                  | A nézetablak képpontban megadott szélessége, amely alatt az oldalsáv kicsúszó panel lesz. A `0` kikapcsolja a panelt. |
| `shortcut`         | `string`  | -                      | A billentyű, amely a Control vagy a Command billentyűvel együtt kinyitja vagy összecsukja az oldalsávot.              |

### BoSidebar propok {#bosidebar-props}

| Prop           | Típus                          | Alapértelmezett        | Leírás                                                          |
| -------------- | ------------------------------ | ---------------------- | --------------------------------------------------------------- |
| `id`           | `string`                       | Automatikusan generált | Az elem azonosítója.                                            |
| `dataTestId`   | `string`                       | Automatikusan generált | Teszt azonosító attribútum.                                     |
| `side`         | `BoSidebarSide`                | `left`                 | `left`, `right` vagy `top`.                                     |
| `width`        | `string`                       | `16rem`                | A `left` vagy `right` oldalsáv szélessége.                      |
| `collapsible`  | `boolean`                      | `false`                | Lehetővé teszi, hogy a `collapsed` elrejtse az oldalsávot.      |
| `collapseMode` | `BoSidebarCollapseMode`        | `hidden`               | Mi marad meg az összecsukott oldalsávból: `hidden` vagy `icon`. |
| `iconWidth`    | `string`                       | `3rem`                 | Az ikonokra összecsukott oldalsáv szélessége.                   |
| `mobileWidth`  | `string`                       | `18rem`                | A kicsúszó panel szélessége kis képernyőn.                      |
| `collapsed`    | `boolean`                      | `false`                | Összecsukott állapot, a `v-model:collapsed` használja.          |
| `ariaLabel`    | `HTMLAttributes['aria-label']` | `Sidebar`              | Az oldalsáv landmark neve.                                      |

### Csoportpropok {#group-props}

| Komponens               | Prop          | Típus     | Alapértelmezett   | Leírás                                            |
| ----------------------- | ------------- | --------- | ----------------- | ------------------------------------------------- |
| `BoSidebarGroup`        | `label`       | `string`  | -                 | A csoport címkéje.                                |
| `BoSidebarGroup`        | `collapsible` | `boolean` | `false`           | Megjelenít egy gombot, amely bezárja a csoportot. |
| `BoSidebarGroup`        | `toggleLabel` | `string`  | A csoport címkéje | A gomb akadálymentes neve.                        |
| `BoSidebarGroup`        | `open`        | `boolean` | `true`            | Nyitott állapot, a `v-model:open` használja.      |
| `BoSidebarGroupAction`  | `label`       | `string`  | `Toggle group`    | A művelet akadálymentes neve.                     |
| `BoSidebarGroupAction`  | `icon`        | `Icon`    | `chevron_down`    | A művelet ikonja.                                 |
| `BoSidebarGroupAction`  | `disabled`    | `boolean` | `false`           | Letiltja a műveletet.                             |
| `BoSidebarGroupContent` | `open`        | `boolean` | `false`           | Megjeleníti a tartalmat.                          |

### Menüpropok {#menu-props}

| Komponens                | Prop          | Típus     | Alapértelmezett | Leírás                                                      |
| ------------------------ | ------------- | --------- | --------------- | ----------------------------------------------------------- |
| `BoSidebarMenuItem`      | `href`        | `string`  | -               | A hivatkozás célja.                                         |
| `BoSidebarMenuItem`      | `label`       | `string`  | -               | A hivatkozás szövege.                                       |
| `BoSidebarMenuItem`      | `icon`        | `Icon`    | -               | A szöveg előtti ikon.                                       |
| `BoSidebarMenuItem`      | `tooltip`     | `string`  | `label`         | Az ikonsávban megjelenő elemleírás szövege.                 |
| `BoSidebarMenuItem`      | `active`      | `boolean` | `false`         | Megjelöli az aktuális oldalt.                               |
| `BoSidebarMenuItem`      | `disabled`    | `boolean` | `false`         | Eltávolítja a hivatkozás célját.                            |
| `BoSidebarMenuButton`    | `label`       | `string`  | -               | A gomb szövege.                                             |
| `BoSidebarMenuButton`    | `icon`        | `Icon`    | -               | A szöveg előtti ikon.                                       |
| `BoSidebarMenuButton`    | `tooltip`     | `string`  | `label`         | Az ikonsávban megjelenő elemleírás szövege.                 |
| `BoSidebarMenuButton`    | `active`      | `boolean` | `false`         | Megjeleníti az aktív stílust.                               |
| `BoSidebarMenuButton`    | `disabled`    | `boolean` | `false`         | Letiltja a gombot.                                          |
| `BoSidebarMenuAction`    | `label`       | `string`  | `Menu action`   | A művelet akadálymentes neve.                               |
| `BoSidebarMenuAction`    | `showOnHover` | `boolean` | `false`         | Elrejti a műveletet, amíg a sora fölé nem viszik az egeret. |
| `BoSidebarMenuAction`    | `icon`        | `Icon`    | -               | A művelet ikonja.                                           |
| `BoSidebarMenuAction`    | `disabled`    | `boolean` | `false`         | Letiltja a műveletet.                                       |
| `BoSidebarMenuSubItem`   | `href`        | `string`  | -               | A hivatkozás célja. Nélküle a slot jelenik meg.             |
| `BoSidebarMenuSubItem`   | `label`       | `string`  | -               | A hivatkozás szövege.                                       |
| `BoSidebarMenuSubItem`   | `active`      | `boolean` | `false`         | Megjelöli az aktuális oldalt.                               |
| `BoSidebarMenuSubItem`   | `disabled`    | `boolean` | `false`         | Eltávolítja a hivatkozás célját.                            |
| `BoSidebarMenuSubButton` | `label`       | `string`  | -               | A gomb szövege.                                             |
| `BoSidebarMenuSubButton` | `icon`        | `Icon`    | -               | A szöveg előtti ikon.                                       |
| `BoSidebarMenuSubButton` | `active`      | `boolean` | `false`         | Megjeleníti az aktív stílust.                               |
| `BoSidebarMenuSubButton` | `disabled`    | `boolean` | `false`         | Letiltja a gombot.                                          |

### Vezérlőpropok {#control-props}

| Komponens          | Prop    | Típus    | Alapértelmezett  | Leírás                     |
| ------------------ | ------- | -------- | ---------------- | -------------------------- |
| `BoSidebarTrigger` | `label` | `string` | `Toggle sidebar` | A gomb akadálymentes neve. |
| `BoSidebarRail`    | `label` | `string` | `Toggle sidebar` | A gomb akadálymentes neve. |

### Események {#events}

| Komponens           | Esemény            | Adat      | Leírás                                               |
| ------------------- | ------------------ | --------- | ---------------------------------------------------- |
| `BoSidebarProvider` | `update:collapsed` | `boolean` | Az összecsukott állapot megváltozásakor bocsátja ki. |
| `BoSidebar`         | `update:collapsed` | `boolean` | Az összecsukott állapot megváltozásakor bocsátja ki. |
| `BoSidebarGroup`    | `update:open`      | `boolean` | A csoport kinyitásakor vagy bezárásakor bocsátja ki. |

### Slotok {#slots}

A `BoSidebarTrigger` és a `BoSidebarRail` kivételével minden résznek van `default` slotja. A `BoSidebarGroup` fejlécében emellett `label` és `action` slot is található. A `BoSidebarMenuItem` és a `BoSidebarMenuButton` egy `action` slottal rendelkezik a sor melletti vezérlő számára. A `BoSidebarProvider` default slotja a `collapsed`, a `toggle`, az `isMobile` és az `openMobile` értéket kapja meg.

### useSidebar {#usesidebar}

A `useSidebar()` függvényt a `BoSidebarProvider` vagy a `BoSidebar` komponensen belüli komponensben hívja meg.

| Tulajdonság     | Típus                      | Leírás                                                                           |
| --------------- | -------------------------- | -------------------------------------------------------------------------------- |
| `collapsed`     | `Ref<boolean>`             | Az aktuális összecsukott állapot.                                                |
| `sidebarId`     | `Ref<string \| undefined>` | Az oldalsáv elem azonosítója.                                                    |
| `isMobile`      | `ComputedRef<boolean>`     | Az oldalsáv kicsúszó panel-e.                                                    |
| `openMobile`    | `Ref<boolean>`             | Nyitva van-e a panel.                                                            |
| `expanded`      | `ComputedRef<boolean>`     | Látják-e a felhasználók az oldalsávot.                                           |
| `toggle`        | `() => void`               | Összecsukja vagy kibontja az oldalsávot, illetve kinyitja vagy bezárja a panelt. |
| `setCollapsed`  | `(value: boolean) => void` | Beállítja az összecsukott állapotot.                                             |
| `setOpenMobile` | `(value: boolean) => void` | Kinyitja vagy bezárja a panelt.                                                  |
