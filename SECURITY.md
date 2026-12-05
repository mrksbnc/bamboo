# Security policy

## Supported versions

Security fixes go into the latest release of `@mrksbnc/bamboo-vue`. Older releases don't get fixes, so upgrade to the latest release before you report an issue.

## Reporting a vulnerability

Report a suspected vulnerability privately, through the [Report a vulnerability](https://github.com/mrksbnc/bamboo/security/advisories/new) form of this repository. Don't open an issue, a discussion or a pull request for it.

Include enough to reproduce and assess the issue: the affected component and version, the impact, the steps to reproduce, and any logs or proof of concept. Don't disclose the vulnerability publicly until a fixed release is out.

You get an acknowledgment as soon as practical, and updates while the report is investigated. With your permission, the advisory credits you when the fix ships.

## Scope

This policy covers `@mrksbnc/bamboo-vue`, the published package, and the documentation site. Report a vulnerability in a dependency to the project that maintains it. A heads-up here is still welcome, so the dependency can be updated.

## Security design

- **No runtime dependencies.** `@mrksbnc/bamboo-vue` has no `dependencies`. Vue is its only peer dependency, and everything else is bundled at build time.
- **One component renders HTML.** `BoIcon` is the only component that renders a string as HTML. Its `icon` prop takes a name, not markup: the component renders the SVG of the bundled icon set, or SVG that the app registers with `registerIcons`, and renders nothing for a name it doesn't know. Registered SVG isn't sanitized, so register only SVG that you trust.
- **Checked colors.** A `custom-color` prop accepts only a CSS color. The component drops any other value, logs a warning in the console, and keeps the color of its variant.
