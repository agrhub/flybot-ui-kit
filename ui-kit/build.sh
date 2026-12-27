#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Builds the marketplace's prebuilt AgrHub UI kit: ui-kit/dist/{agrhub-ui.js,agrhub-ui.css,BUILD.json,LICENSES.md}.
# The kit's source is the master copy agrhub-media-core/ui at SOURCE's REF (+ PICKs); it is checked out into .cache/
# and never copied into this repo. Vue, vue-router, vue-i18n, Element Plus and its icons (exact versions: package.json,
# package-lock.json) are bundled into the one ES module, so an item needs no build and no network (it runs offline on
# the App Host): tools/sync-ui copies dist/ into <item>/web/vendor/agrhub-ui/.
#
#   ui-kit/build.sh                 fetch the master at SOURCE, test the item layer, build dist/
#   ui-kit/build.sh --src DIR       build from a local kit folder (an agrhub-media-core/ui checkout) instead
#   ui-kit/build.sh --check         rebuild into a temp folder and fail when dist/ differs (dist/ is up to date)
set -euo pipefail
cd "$(dirname "$0")"
KIT_DIR="$PWD"
SRC=""
CHECK=0
while [ $# -gt 0 ]; do
  case "$1" in
    --src) SRC="$(cd "$2" && pwd)"; shift ;;
    --check) CHECK=1 ;;
    -h|--help) sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) echo "unknown option $1" >&2; exit 2 ;;
  esac
  shift
done

REPO=$(sed -n 's/^REPO=//p' SOURCE)
REF=$(sed -n 's/^REF=//p' SOURCE)
PICKS=$(sed -n 's/^PICK=//p' SOURCE)
mkdir -p .cache
COMMIT="local"
if [ -z "$SRC" ]; then
  CORE=.cache/agrhub-media-core
  if [ ! -d "$CORE/.git" ]; then
    git clone --quiet --depth 200 --branch "$REF" "$REPO" "$CORE"
  fi
  git -C "$CORE" fetch --quiet --depth 200 origin "$REF"
  git -C "$CORE" checkout --quiet --force -B kit-build FETCH_HEAD
  COMMIT="$(git -C "$CORE" rev-parse HEAD)"   # REF's commit: fetching a PICK below moves FETCH_HEAD
  for c in $PICKS; do
    if git -C "$CORE" merge-base --is-ancestor "$c" HEAD 2>/dev/null; then continue; fi
    git -C "$CORE" cat-file -e "$c^{commit}" 2>/dev/null || git -C "$CORE" fetch --quiet --depth 200 origin "$c"
    git -C "$CORE" -c user.name=ui-kit -c user.email=ui-kit@localhost cherry-pick --allow-empty --keep-redundant-commits "$c" >/dev/null
  done
  SRC="$KIT_DIR/$CORE/ui"
fi
[ -f "$SRC/index.js" ] && [ -f "$SRC/tokens.css" ] || { echo "no kit in $SRC" >&2; exit 2; }

# the kit, as the master has it, where vite.config.js looks for it (inside ui-kit/, so it resolves our node_modules)
rm -rf .cache/kit && mkdir -p .cache/kit
(cd "$SRC" && tar --exclude=node_modules --exclude=tests --exclude=package.json --exclude=package-lock.json --exclude=vitest.config.js -cf - .) | tar -xf - -C .cache/kit
[ -f .cache/kit/components/SettingsToc.vue ] || { echo "the kit has no SettingsToc.vue: SOURCE needs its PICKs" >&2; exit 2; }

[ -d node_modules ] && [ node_modules/.package-lock.json -nt package-lock.json ] || npm ci --no-audit --no-fund --loglevel=error
npx vitest run --reporter=dot

OUT="$KIT_DIR/dist"
[ "$CHECK" = 1 ] && OUT="$(mktemp -d)"
KIT_OUT="$OUT" KIT_SOURCE="$REPO@$REF ($COMMIT) + $(echo $PICKS | wc -w) picks" npx vite build --logLevel warn
node scripts/minify.mjs "$OUT"
node scripts/licenses.mjs > LICENSES.md
cp LICENSES.md "$OUT/LICENSES.md"
node scripts/build-info.mjs "$OUT" "$REPO" "$REF" "$COMMIT" $PICKS
if [ "$CHECK" = 1 ]; then
  if diff -r "$OUT" dist >/dev/null; then echo "ui-kit/dist is up to date"; rm -rf "$OUT"; else echo "ui-kit/dist differs from a fresh build ($OUT)" >&2; exit 1; fi
else
  echo "built $(du -sh dist | cut -f1) in ui-kit/dist ($(sed -n 's/.*"version": "\(.*\)".*/\1/p' dist/BUILD.json | head -1))"
fi
