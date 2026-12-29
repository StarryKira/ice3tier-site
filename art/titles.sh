#!/bin/sh
# Makes src/fonts/titles.woff2 from the letters in titles.txt.
# Needs fonttools with brotli (pip install 'fonttools[woff]') and the variable font named as the first argument.
set -eu
font=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
fonttools varLib.instancer "$font" wght=500 -o "$tmp/titles.ttf"
pyftsubset "$tmp/titles.ttf" --text-file=titles.txt --flavor=woff2 --layout-features='kern,liga,palt,locl' --no-hinting --output-file=../src/fonts/titles.woff2
