from diagram import Sequence

Sequence(
    "flow-icons",
    "Render an icon by its name",
    [
        ("comp", "Component", "component"),
        ("icon", "bo-icon", "icons"),
        ("registered", "Registered icons", "registry"),
        ("source", "ICON_SOURCE", "core"),
    ],
    [
        ("msg", "comp", "icon", "icon=\"check\""),
        ("self", "icon", "resolveIcon(name)"),
        ("msg", "icon", "registered", "get(name)"),
        ("group", "registered"),
        ("reply", "registered", "icon", "SVG source"),
        ("else", "not registered"),
        ("msg", "icon", "source", "ICON_SOURCE[name]"),
        ("reply", "source", "icon", "SVG source or empty"),
        ("end",),
        ("self", "icon", "render with v-html"),
        ("note", "source", "every icon; slim: built-in only"),
    ],
    "registerIcons() adds to the registered icons, and a registered icon wins",
).save()
