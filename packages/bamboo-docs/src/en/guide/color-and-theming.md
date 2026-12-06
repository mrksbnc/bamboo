---
title: Color and theming
description: Use semantic color tokens, dark mode, and token overrides to theme Bamboo components.
order: 3
---

# Color and theming

Bamboo components don't use raw palette colors. They read a small set of semantic design tokens, which are CSS variables that `lib.css` defines for light and dark mode. To change how every component looks, you override these variables. You don't need to change any component styles.

## How tokens work

Each token describes a role, not a color. For example, `--bo-primary` is the color of the main action, and `--bo-muted-foreground` is the color of secondary text. Tokens that are used as a surface have a matching `-foreground` token for the text on top of that surface.

If your app uses Tailwind CSS v4, import `theme.css` after Tailwind. It maps every token to a Tailwind theme color or radius with a `bo-` prefix, so you can use the same tokens in your own markup:

```css [app.css]
@import 'tailwindcss';
@import '@mrksbnc/bamboo-vue/theme.css';
```

```html
<div class="rounded-bo-lg border border-bo-border bg-bo-card p-6 text-bo-card-foreground">
	<p class="text-sm text-bo-muted-foreground">Uses the same tokens as the components.</p>
</div>
```

Without Tailwind, use the variables directly, for example `background: var(--bo-card)`.

## Color tokens

| Token                                             | Tailwind color                                | Use for                                              |
| ------------------------------------------------- | --------------------------------------------- | ---------------------------------------------------- |
| `--bo-background`, `--bo-foreground`              | `bo-background`, `bo-foreground`              | The page surface and its default text.               |
| `--bo-card`, `--bo-card-foreground`               | `bo-card`, `bo-card-foreground`               | Cards and other raised surfaces.                     |
| `--bo-popover`, `--bo-popover-foreground`         | `bo-popover`, `bo-popover-foreground`         | Popovers, menus, tooltips, and toasts.               |
| `--bo-primary`, `--bo-primary-foreground`         | `bo-primary`, `bo-primary-foreground`         | The main action and selected states. Bamboo blue.    |
| `--bo-secondary`, `--bo-secondary-foreground`     | `bo-secondary`, `bo-secondary-foreground`     | Secondary actions.                                   |
| `--bo-muted`, `--bo-muted-foreground`             | `bo-muted`, `bo-muted-foreground`             | Subtle surfaces, descriptions, and placeholder text. |
| `--bo-accent`, `--bo-accent-foreground`           | `bo-accent`, `bo-accent-foreground`           | Hover and highlighted states, such as a menu item.   |
| `--bo-destructive`, `--bo-destructive-foreground` | `bo-destructive`, `bo-destructive-foreground` | Errors and actions that remove data.                 |
| `--bo-success`, `--bo-success-foreground`         | `bo-success`, `bo-success-foreground`         | Completed or healthy states.                         |
| `--bo-warning`, `--bo-warning-foreground`         | `bo-warning`, `bo-warning-foreground`         | States that need attention before something fails.   |
| `--bo-border`                                     | `bo-border`                                   | Borders and separators.                              |
| `--bo-input`                                      | `bo-input`                                    | The borders of form controls.                        |
| `--bo-ring`                                       | `bo-ring`                                     | Focus outlines.                                      |
| `--bo-overlay`                                    | `bo-overlay`                                  | The backdrop behind dialogs, sheets, and drawers.    |
| `--bo-chart-1` to `--bo-chart-5`                  | `bo-chart-1` to `bo-chart-5`                  | The colors of the series in a chart, in order.       |
| `--bo-sidebar`                                    | `bo-sidebar`                                  | The surface of a sidebar.                            |

Each foreground token reaches a WCAG contrast ratio of at least 4.5:1 on its surface, in both light and dark mode. In dark mode, `--bo-primary`, `--bo-success`, and `--bo-destructive` are lighter, so text in these colors stays readable on dark surfaces. Filled components, such as buttons and badges, draw `--bo-primary` at 80% opacity and the other two at 60% there, so their white labels keep that ratio. If you override a token, keep its pair at 4.5:1 or more.

The sidebar also reads `--bo-sidebar-foreground`, `--bo-sidebar-primary`, `--bo-sidebar-primary-foreground`, `--bo-sidebar-accent`, `--bo-sidebar-accent-foreground`, `--bo-sidebar-border`, and `--bo-sidebar-ring`. Bamboo doesn't set them: each one falls back to the token without `sidebar` in its name. Set one only if the sidebar must differ from the rest of the page.

## Radius

`--bo-radius` sets the base corner radius. The default is `0.625rem` (10 px). Bamboo derives four steps from it:

| Tailwind radius | Value                          | Default |
| --------------- | ------------------------------ | ------- |
| `rounded-bo-sm` | `calc(var(--bo-radius) - 4px)` | 6 px    |
| `rounded-bo-md` | `calc(var(--bo-radius) - 2px)` | 8 px    |
| `rounded-bo-lg` | `var(--bo-radius)`             | 10 px   |
| `rounded-bo-xl` | `calc(var(--bo-radius) + 4px)` | 14 px   |

To make every component square, set `--bo-radius: 0.25rem`. To make them rounder, set a larger value.

## Dark mode

Bamboo switches to dark values when an ancestor element, usually `<html>`, has the `dark` class. The `.dark` rule also sets `color-scheme: dark`, so native scroll bars and form controls match.

```ts
document.documentElement.classList.toggle('dark', isDark);
```

To follow the operating system setting, read `prefers-color-scheme` and toggle the class when it changes:

```ts
const query = window.matchMedia('(prefers-color-scheme: dark)');
const apply = () => document.documentElement.classList.toggle('dark', query.matches);
apply();
query.addEventListener('change', apply);
```

## Override tokens for a brand

Import Bamboo first, and then override the variables in a stylesheet that loads after it. Override the light values in `:root` and the dark values in `.dark`.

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

If one application uses more than one theme, scope the overrides to an attribute:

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

Check contrast after every override. Each surface token and its `-foreground` token must have a contrast ratio of at least 4.5:1 for body text.

## Custom component colors

Components with a `customColor` prop accept any CSS color, including a variable. Use it for data visualization, user-defined labels, or one product-specific accent.

```vue
<bo-text custom-color="var(--bo-primary)">Custom accent</bo-text>
<bo-icon icon="sparkles" custom-color="#c026d3" />
<bo-loading-spinner custom-color="rgb(14 116 144)" aria-label="Loading" />
```

Don't use a custom color to show a state that already has a variant, such as an error. Variants follow the theme and are easier to audit.

## Contrast and non-color cues

- Don't use color as the only way to show an error, a success, or a selection. Add text, an icon, or a border.
- Keep focus outlines visible on every surface in both themes.
- Test disabled controls separately. Reduced opacity can fail contrast even when the base color passes.

## Dark mode checklist

- Test text, surfaces, borders, focus outlines, placeholders, and helper text.
- Check images, charts, and custom SVG colors, not only text.
- Don't hard-code `white` or `black`. Use `bo-background` and `bo-foreground` instead.
- Follow the system setting by default, and let users choose a theme explicitly.
