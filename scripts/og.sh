#!/bin/sh
# Renders scripts/og.html to public/og.png (1200 x 630). Needs Google Chrome; set CHROME to use another binary.
set -eu
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html"
