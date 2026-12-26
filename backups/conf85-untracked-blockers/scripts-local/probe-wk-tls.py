#!/usr/bin/env python3
"""probe-wk-tls.py — هل يفتح WebKit المقيد رابط gh-pages المنشور (HTTPS)؟"""
import glob
import os
import sys

installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
egl = os.path.join(sysdir, "egl_vendor")
dri = os.path.join(sysdir, "lib", "dri")
for k, v in {
    "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
    "EGL_PLATFORM": "surfaceless",
    "LIBGL_ALWAYS_SOFTWARE": "1",
    "__EGL_VENDOR_LIBRARY_DIRS": egl,
    "LIBGL_DRIVERS_PATH": dri,
}.items():
    os.environ.setdefault(k, v)

from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.webkit.launch()
    page = b.new_page(viewport={"width": 360, "height": 780})
    try:
        r = page.goto("https://qays7753.github.io/micro-ui-design-system/", timeout=25000)
        page.wait_for_timeout(1500)
        print("TLS_OK:", r.status, page.title())
    except Exception as e:
        print("TLS_FAIL:", type(e).__name__, str(e)[:200])
    b.close()
