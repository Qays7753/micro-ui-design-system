#!/bin/bash
# WebKit restricted-env setup (tools/README.md «بيئة مقيدة») — no sudo:
# apt-get download the documented package list, dpkg -x into one dir,
# copy into the WebKit install's sys/lib, mesa files to sys/egl_vendor +
# sys/lib/dri. Reusable after every sandbox recycle.
set -e
WK=$(ls -d ~/.cache/ms-playwright/webkit-*/minibrowser-wpe 2>/dev/null | sort | tail -1)
if [ -z "$WK" ]; then echo "no webkit install found"; exit 1; fi
WORK=$(mktemp -d /tmp/wkdeps.XXXX)
cd "$WORK"
apt-get download \
  libgtk-4-1 libgraphene-1.0-0 libgstreamer-gl1.0-0 libgstreamer-plugins-base1.0-0 \
  libgstreamer-plugins-bad1.0-0 libsoup-3.0-0 libmanette-0.2-0 libenchant-2-2 \
  libsecret-1-0 libegl1 libegl-mesa0 libgles2 libgl1 libgl1-mesa-dri libglx-mesa0 \
  libgudev-1.0-0 libhidapi-hidraw0 libevdev2 libnice10 libxkbcommon-x11-0 libxcb-xkb1 \
  libgupnp-1.6-0 libgssdp-1.6-0 libgupnp-igd-1.6-0 libx264-164 libbacktrace0 2>&1 | tail -2
mkdir -p x
for d in *.deb; do dpkg -x "$d" x/; done
mkdir -p "$WK/sys/lib/dri" "$WK/sys/egl_vendor"
# trixie packages install to usr/lib/x86_64-linux-gnu/ (ONE level under
# usr/lib); keep the two-level glob too for multiarch layouts.
for d in x/usr/lib/x86_64-linux-gnu/* x/usr/lib/*/x86_64-linux-gnu/*; do
  [ -e "$d" ] || continue
  cp -rn "$d" "$WK/sys/lib/" 2>/dev/null || true
done
# any lib dirs missed by the globs (e.g. usr/lib/<pkg>/)
find x/usr/lib -maxdepth 2 -type d -name "*" 2>/dev/null | while read -r dd; do :; done
# mesa vendor JSON + DRI drivers
find x -name "50_mesa.json" -exec cp {} "$WK/sys/egl_vendor/" \; 2>/dev/null || true
find x -path "*dri*" -name "*_dri.so" -exec cp {} "$WK/sys/lib/dri/" \; 2>/dev/null || true
echo "copied into $WK/sys:"
ls "$WK/sys/"
rm -rf "$WORK"
