#!/usr/bin/env bash
# Runs the visual tests in the Playwright image that produced the baselines.
# Usage: pnpm test:visual [playwright args], for example --update-snapshots.
set -euo pipefail
repo="$(git rev-parse --show-toplevel)"
version="$(node -p "require('@playwright/test/package.json').version")"
docker run --rm --ipc=host --shm-size=2g --init \
	-v "$repo":/repo -w /repo/packages/bamboo-vue/visual \
	-e CI="${CI:-}" \
	"mcr.microsoft.com/playwright:v${version}-noble" \
	npx playwright test "$@"
