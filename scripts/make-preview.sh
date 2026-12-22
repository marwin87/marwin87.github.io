#!/bin/sh
# Renders scripts/og.html to img/preview.png (1200x627, the link preview for LinkedIn and others).
# Usage: scripts/make-preview.sh [output.png]    BROWSER=/path/to/chromium-based-browser to override
set -e
cd "$(dirname "$0")"
OUT="${1:-../img/preview.png}"
case "$OUT" in /*) ;; *) OUT="$PWD/$OUT" ;; esac
BROWSER="${BROWSER:-}"
if [ -z "$BROWSER" ]; then
  for b in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
           "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" chromium google-chrome; do
    if [ -x "$b" ] || command -v "$b" >/dev/null 2>&1; then BROWSER="$b"; break; fi
  done
fi
[ -n "$BROWSER" ] || { echo "No Chromium-based browser found. Set BROWSER=..." >&2; exit 1; }
"$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,627 --screenshot="$OUT" "file://$PWD/og.html" >/dev/null 2>&1
echo "$OUT"
