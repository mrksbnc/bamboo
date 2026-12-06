from diagram import Sequence

Sequence(
    "flow-plugin",
    "Install the plugin",
    [
        ("app", "Vue app", "app"),
        ("vue", "App instance", "vue"),
        ("plugin", "BambooVue", "plugin"),
        ("use", "useToast()", "composable"),
    ],
    [
        ("msg", "app", "vue", "app.use(BambooVue)"),
        ("msg", "vue", "plugin", "install(app)"),
        ("msg", "plugin", "vue", "provide toast state"),
        ("msg", "plugin", "vue", "provide drawer state"),
        ("msg", "plugin", "vue", "component() per Bo* export"),
        ("msg", "use", "vue", "inject(TOAST_STATE_KEY)"),
        ("reply", "vue", "use", "shared toast state"),
        ("note", "use", "without the plugin: fallback state"),
    ],
    "The same flow provides the drawer state to useDrawer()",
).save()
