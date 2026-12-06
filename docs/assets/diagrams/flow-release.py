from diagram import Sequence

Sequence(
    "flow-release",
    "Release the package",
    [
        ("dev", "Merge to main", "source"),
        ("verify", "verify job", "ci"),
        ("release", "release job", "release"),
        ("npm", "npm registry", "npm"),
        ("gh", "GitHub", "github"),
    ],
    [
        ("msg", "dev", "verify", "push"),
        ("self", "verify", "fmt, lint, types, test, build, size"),
        ("msg", "verify", "release", "needs: verify"),
        ("self", "release", "build, semantic-release"),
        ("msg", "release", "npm", "verify access"),
        ("self", "release", "analyze commits since last tag"),
        ("group", "release type found"),
        ("self", "release", "write CHANGELOG.md, version"),
        ("msg", "release", "gh", "commit, tag bamboo-vue-v<version>"),
        ("msg", "release", "npm", "publish with provenance"),
        ("msg", "release", "gh", "create the GitHub release"),
        ("else", "no release type"),
        ("note", "release", "nothing to publish"),
        ("end",),
    ],
    "Runs one at a time in the release concurrency group, which never cancels a running release",
).save()
