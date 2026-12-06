#!/bin/bash
# Restore WebKit's restricted-env fallback libs (tools/README.md's documented
# path: apt-get download'd debs -> dpkg -x -> copy into the webkit install's
# sys/lib + sys/egl_vendor + sys/lib/dri). No sudo needed.
set -e
DEBS=/home/z/my-project/webkit-debs
WK=$(ls -d ~/.cache/ms-playwright/webkit-*/minibrowser-wpe | head -1)
TMP=$(mktemp -d)
echo "webkit at: $WK"
for deb in "$DEBS"/*.deb; do dpkg -x "$deb" "$TMP"; done
mkdir -p "$WK/sys/lib" "$WK/sys/lib/dri" "$WK/sys/egl_vendor"
cp -n "$TMP"/usr/lib/x86_64-linux-gnu/*.so* "$WK/sys/lib/" 2>/dev/null || true
# mesa EGL vendor json + DRI drivers
find "$TMP" -name "*.json" -path "*egl*" -exec cp -n {} "$WK/sys/egl_vendor/" \; 2>/dev/null || true
find "$TMP" -name "*_dri.so" -exec cp -n {} "$WK/sys/lib/dri/" \; 2>/dev/null || true
rm -rf "$TMP"
echo "libs: $(ls "$WK/sys/lib" | wc -l), dri: $(ls "$WK/sys/lib/dri" | wc -l), egl_vendor: $(ls "$WK/sys/egl_vendor" 2>/dev/null | wc -l)"
