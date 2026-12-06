from diagram import Sequence

Sequence(
    "flow-docs",
    "Deploy the docs site",
    [
        ("dev", "Push or dispatch", "source"),
        ("build", "build job", "ci"),
        ("deploy", "deploy job", "ci"),
        ("pages", "GitHub Pages", "pages"),
    ],
    [
        ("msg", "dev", "build", "main"),
        ("self", "build", "VP_BASE=/bamboo/ docs:build"),
        ("msg", "build", "deploy", "Pages artifact"),
        ("msg", "deploy", "pages", "deploy"),
    ],
    "Runs one at a time in the pages concurrency group, which never cancels a running deployment",
).save()
