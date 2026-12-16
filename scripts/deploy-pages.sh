#!/usr/bin/env bash
# Build the production app and publish dist/ to the `gh-pages` branch, which
# GitHub Pages serves at https://tigerfan.github.io/sunward/.
#
#   npm run deploy                 # deploy to the default repo
#   npm run deploy -- <git-url>    # deploy to a fork/other remote
set -euo pipefail
cd "$(dirname "$0")/.."
REMOTE="${1:-https://github.com/tigerfan/sunward.git}"
npm run build
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -R dist/. "$TMP/"
touch "$TMP/.nojekyll"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="Sunward Team" -c user.email="sunward@local" commit -q -m "Deploy SUNWARD to GitHub Pages"
git remote add origin "$REMOTE"
git push -f origin gh-pages:gh-pages
echo "Deployed dist/ to gh-pages on ${REMOTE}"
