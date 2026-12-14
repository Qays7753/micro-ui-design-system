#!/bin/bash
# WebKit sandbox setup per tools/README.md (no sudo): apt-get download + dpkg -x + copy to sys/lib
set -e
WORK=/tmp/webkit-libs
rm -rf "$WORK"
mkdir -p "$WORK/pkgs" "$WORK/extract"
cd "$WORK/pkgs"

PKGS="libgtk-4-1 libgraphene-1.0-0 libgstreamer-gl1.0-0 libgstreamer-plugins-base1.0-0
libgstreamer-plugins-bad1.0-0 libsoup-3.0-0 libmanette-0.2-0 libenchant-2-2
libsecret-1-0 libegl1 libegl-mesa0 libgles2 libgl1 libgl1-mesa-dri libglx-mesa0
libgudev-1.0-0 libhidapi-hidraw0 libevdev2 libnice10 libxkbcommon-x11-0 libxcb-xkb1
libgupnp-1.6-0 libgssdp-1.6-0 libgupnp-igd-1.6-0 libx264-164"

apt-get download $PKGS 2>&1 | tail -3 || true
ls *.deb | wc -l

for f in *.deb; do dpkg -x "$f" "$WORK/extract"; done

WK=$(ls -d ~/.cache/ms-playwright/webkit-*/minibrowser-wpe)
SYS="$WK/sys"
mkdir -p "$SYS/lib" "$SYS/egl_vendor" "$SYS/lib/dri"

# copy all shared libs
cp -rn "$WORK"/extract/usr/lib/*/. "$SYS/lib/" 2>/dev/null || cp -r "$WORK"/extract/usr/lib/*/. "$SYS/lib/"
# also lib/x86_64-linux-gnu variant
for d in "$WORK"/extract/lib/*; do cp -rn "$d"/. "$SYS/lib/" 2>/dev/null || true; done

# mesa EGL vendor JSON
find "$SYS/lib" -name "50_mesa.json" -exec cp {} "$SYS/egl_vendor/" \;
# DRI drivers
find "$SYS/lib" -name "*_dri.so" -exec cp {} "$SYS/lib/dri/" \;

echo "=== sys/lib count ==="
ls "$SYS/lib" | wc -l
echo "=== egl_vendor ==="
ls "$SYS/egl_vendor" 2>/dev/null
echo "=== dri ==="
ls "$SYS/lib/dri" 2>/dev/null | head -5
echo "=== GTK4 check ==="
ls "$SYS/lib" | grep -E "libgtk-4|libgraphene|libsoup-3" | head -5
