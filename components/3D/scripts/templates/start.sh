#!/bin/sh
cd "$(dirname "$0")" || exit 1

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js not found. Install Node.js 18+ from https://nodejs.org/ then retry."
  exit 1
fi

echo "Starting 3D component gallery..."
echo "URL: http://127.0.0.1:4180/gallery.html"
echo "Press Ctrl+C to stop."
echo

exec node serve.mjs --port 4180 --open
