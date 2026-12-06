from diagram import Diagram

d = Diagram(
    "flow-build",
    1200,
    470,
    "Build of the published package",
    "turbo builds each package after the packages it depends on, and type-checks it first",
)

d.component(140, 180, "core", "bamboo-core", "vite.config.ts")
d.component(460, 180, "build", "Main build", "vite.config.ts")
d.component(780, 180, "build", "Slim build", "vite.slim.config.ts")
d.component(1060, 180, "test", "Size limits", ".size-limit.json")

d.arrow([(168, 180), (432, 180)], "core dist/")
d.arrow([(488, 180), (752, 180)], "same dist/")
d.arrow([(808, 180), (1032, 180)], "dist/*")

for x, files in [
    (140, ["index.es.js", "icons.es.js", "*.d.ts"]),
    (460, ["index.es.js, index.umd.cjs", "lib.css, components.css", "theme.css, icons.es.js", "*.d.ts, core/*.d.ts"]),
    (780, ["slim.es.js", "built-in icons only, no CSS"]),
    (1060, ["11 limits, compressed size"]),
]:
    for i, name in enumerate(files):
        d.pill(x - 115, 270 + i * 40, 230, 28, name, "#30363d")
d.save()
