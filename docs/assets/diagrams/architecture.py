from diagram import Diagram

d = Diagram("architecture", 1200, 520, "Bamboo monorepo", "The packages and how they depend on each other")

d.zone(32, 96, 360, 330, "@workspace/bamboo-core (private)", "mdi:cube-outline", level=1)
d.component(122, 200, "definitions", "Definitions", "prop and variant types")
d.component(302, 200, "manifest", "Manifests", "class names and CSS")
d.component(122, 340, "icons", "Icons", "3,094 SVG strings")
d.component(302, 340, "core", "Utilities", "colors, IDs, classes")

d.zone(472, 96, 360, 330, "@mrksbnc/bamboo-vue", "logos:vue", level=2)
d.component(562, 200, "component", "Components", "66 bo-* directories")
d.component(742, 200, "composable", "Composables", "toast, drawer, form")
d.component(562, 340, "plugin", "BambooVue", "registers Bo* names")
d.component(742, 340, "bundle", "dist", "ES, UMD, slim, CSS")

d.component(1060, 200, "app", "Vue app", "installs from npm")
d.component(1060, 340, "docs", "Docs site", "@workspace/bamboo-docs")

d.arrow([(392, 270), (472, 270)], "bundled")
d.arrow([(832, 200), (1032, 200)], "npm")
d.arrow([(832, 340), (1032, 340)], "workspace:*")

d.pill(32, 456, 800, 30, "@workspace/config: shared TypeScript, Vitest and declaration settings", "#30363d")
d.save()
