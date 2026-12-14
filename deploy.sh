#!/usr/bin/env sh
# Builds the site and pushes dist/ to the gh-pages branch.
set -e
npm run build
cd dist
touch .nojekyll
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$(git -C .. remote get-url origin)" gh-pages
rm -rf .git
