#!/bin/bash
# dist/ 를 gh-pages 브랜치로 배포 (main 소스는 별도 커밋)
set -e
export PATH=/workspace/tmp/node22/bin:$PATH
cd /workspace/work/soocare-brand-pages
npm run build
touch dist/.nojekyll

# main: 소스 커밋
git add -A
if ! git diff --cached --quiet; then
  git -c commit.gpgsign=false commit -q -m "${1:-site update}"
fi
git push -q origin main

# gh-pages: 산출물만
rm -rf /workspace/tmp/deploy
git clone -q https://github.com/lcarisma-ctrl/soocare-brand.git /workspace/tmp/deploy
cd /workspace/tmp/deploy
git config user.name "lcarisma-ctrl"
git config user.email "lcarisma-ctrl@users.noreply.github.com"
git checkout -q --orphan gh-pages
git rm -rf -q . || true
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r /workspace/work/soocare-brand-pages/dist/. .
git add -A
git -c commit.gpgsign=false commit -q -m "deploy: ${1:-site update}"
git push -q -f origin gh-pages
echo "deployed: $(git rev-parse --short HEAD)"
