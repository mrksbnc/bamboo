from diagram import Sequence

Sequence(
    "flow-visual",
    "Run the visual tests in CI",
    [
        ("pr", "PR or push", "source"),
        ("image", "image job", "ci"),
        ("pw", "playwright job", "container"),
        ("fix", "Fixture app", "test"),
    ],
    [
        ("msg", "pr", "image", "core, vue or lockfile"),
        ("self", "image", "read @playwright/test"),
        ("group", "exact version"),
        ("msg", "image", "pw", "v<version>-noble"),
        ("self", "pw", "build core, fixtures"),
        ("msg", "pw", "fix", "screenshot fixtures"),
        ("reply", "fix", "pw", "light, dark, RTL"),
        ("else", "not exact"),
        ("note", "image", "the job fails"),
        ("end",),
        ("group", "on failure"),
        ("self", "pw", "upload visual-report"),
        ("end",),
    ],
    "The playwright job runs in the image of the pinned Playwright version",
).save()
