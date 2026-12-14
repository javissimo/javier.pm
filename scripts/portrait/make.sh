#!/bin/sh
# Renders the dithered portrait in src/assets/portrait from scripts/portrait/source.jpg.
# The photo and its mask stay out of the repository; only the dithered result is published.
# Needs macOS (the mask uses the Vision framework through swift), Google Chrome, python3 and the project's sharp.
# Set CHROME to use another Chrome binary.
set -eu
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

[ -f mask.png ] || swift mask.swift source.jpg mask.png

python3 -m http.server 4396 >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER' EXIT
sleep 1

# name, then the crop in source pixels (x y w h), then the size of the result in dots (cols rows)
render() {
  out="../../src/assets/portrait/$1.png"
  "$CHROME" --headless --disable-gpu --virtual-time-budget=10000 --dump-dom \
    "http://localhost:4396/dither.html?x=$2&y=$3&w=$4&h=$5&cols=$6&rows=$7" 2>/dev/null |
    python3 -c 'import sys,re,base64; m=re.search(r"data:image/png;base64,([A-Za-z0-9+/=]+)", sys.stdin.read()); open(sys.argv[1],"wb").write(base64.b64decode(m.group(1)))' "$out.tmp"
  # Two colours only: store it as a 1-bit palette PNG.
  (cd ../.. && node -e 'require("sharp")(process.argv[1]).png({ palette: true, colours: 2, compressionLevel: 9 }).toFile(process.argv[2])' "src/assets/portrait/$1.png.tmp" "src/assets/portrait/$1.png")
  rm "$out.tmp"
}

render hello 0 480 1959 1959 280 280 # face and the mountains behind, square
