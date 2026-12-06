# Component flows

This page describes two flows of `@mrksbnc/bamboo-vue` at run time: how the `BambooVue` plugin installs the components and the shared state, and how a component renders an icon by its name.

## Install the plugin

![The plugin provides the toast and drawer state and registers every component](assets/flow-plugin.svg)

1. The app calls `app.use(BambooVue)`.
2. Vue calls `BambooVue.install(app)`, defined in `src/plugin.ts`.
3. The plugin provides a new toast state under `TOAST_STATE_KEY`, created by `createToastState()`.
4. It provides a new drawer state under `DRAWER_STATE_KEY`, created by `createDrawerState()`.
5. It registers each export of `src/components/index.ts` whose name starts with `Bo` and whose value is an object, such as `BoButton`, with `app.component()`.
6. `useToast()` injects `TOAST_STATE_KEY`, for example in `BoToastViewport`.
7. Every component and composable of the app gets the same toast state, so a toast that `show()` adds appears in the viewport.

`useDrawer()` and `BoDrawerViewport` share the drawer state in the same way.

### Without the plugin

An app can import each component instead of installing the plugin. `useToast()` and `useDrawer()` then return a fallback state, created once per module: when the call has no injection context, as outside `setup()`, or when no app provided the state. Every caller in the same JavaScript context shares this fallback state, so on a server each request needs the plugin to get its own state.

### Toast and drawer state

| State   | Composable    | Viewport           | Methods                                       |
| ------- | ------------- | ------------------ | --------------------------------------------- |
| Toasts  | `useToast()`  | `BoToastViewport`  | `show`, `dismiss`, `pause`, `resume`, `clear` |
| Drawers | `useDrawer()` | `BoDrawerViewport` | `show`, `dismiss`, `clear`                    |

`show()` returns the ID of the new toast or drawer, such as `toast-1`, to pass to `dismiss()`. A toast closes after its `duration`, 10,000 milliseconds by default. A duration of `0` keeps it open until it's dismissed.

## Render an icon by its name

![bo-icon looks up a registered icon first, then the icons of the entry](assets/flow-icons.svg)

1. A component passes an icon name to `bo-icon`, such as `icon="check"`.
2. `bo-icon` calls `resolveIcon(name)`, defined in `src/components/bo-icon/icons.ts`.
3. `resolveIcon` looks up the name in the registered icons, a reactive map that `registerIcons()` fills.
4. A registered icon returns its SVG source.
5. Otherwise, `resolveIcon` looks up the name in `ICON_SOURCE`.
6. `ICON_SOURCE` returns the SVG source of the icon, or `resolveIcon` returns an empty string when the icon isn't available.
7. `bo-icon` renders the source with `v-html`.

`ICON_SOURCE` depends on the entry point that the app imports:

| Entry                      | `ICON_SOURCE`                                   | Icons available without registration            |
| -------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `@mrksbnc/bamboo-vue`      | `BO_ICON_REGISTRY`, from `icon-source.ts`       | Every icon                                      |
| `@mrksbnc/bamboo-vue/slim` | `BO_BUILT_IN_ICONS`, from `icon-source.slim.ts` | Only the icons the components render themselves |

With the slim entry, an app registers each other icon it uses before it renders it:

```ts
import { iconDownload, iconSettings } from '@mrksbnc/bamboo-vue/icons';
import { registerIcons } from '@mrksbnc/bamboo-vue/slim';

registerIcons({ download: iconDownload, settings: iconSettings });
```

A registered icon replaces a built-in icon with the same name. Because `bo-icon` renders the source as HTML, register only SVG that you trust.
