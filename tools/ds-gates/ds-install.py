#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-install — the package installs ALONE in an EMPTY React app (lib-review
R1/3) and leaves the host untouched (lib-review R1/4, added with base.css's
scoping).

What it proves, every run, from the current source tree:

  pack        `npm pack` inside ds/ → one tarball whose files are the
              package's alone (dist/, README.md, CHANGELOG.md, package.json):
              nothing from the repository root (the legacy @micro/ui tree).
  install     a NEW app in a temporary directory — package.json, index.html,
              src/main.tsx and nothing else — installs that tarball with npm
              and builds with Vite + React 19. No repo file is copied into it.
  build       `vite build` of that app exits 0.
  render      the built page, opened on each engine: the installed Button
              carries the library's class and computes the library's own
              type (the button font token) — the component came out of
              node_modules, not from a copy.
  foreign     the same app built TWICE from one install — index.html with
              the library, control.html identical but without its import —
              opened on each engine: the host's own button and paragraph
              OUTSIDE the mds-root container, and the body and html, compute
              the same in both builds (base.css is scoped, R1/4).
  sheet-scope a Sheet rendered OUTSIDE the container still reads in the
              library's type (the scope travels with the overlay).

Gate counts never go up: a failing step is a FAIL, never a skip.
"""
import json
import shutil
import subprocess
import sys
import tarfile
import tempfile
from pathlib import Path

from common import CONFIG, Gate, gate_main, browser_session, DEFAULT_CONTEXT

TAILWIND_VERSION = "4.3.3"

APP_PKG = {
    "name": "micro-ds-empty-app",
    "private": True,
    "version": "0.0.0",
    "type": "module",
    "scripts": {"build": "vite build"},
}
APP_INDEX = """<!doctype html>
<html lang="ar" dir="rtl">
  <head><meta charset="UTF-8" /><title>empty app</title></head>
  <body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>
</html>
"""
APP_MAIN = """import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@micro/ds/styles.css';
import { Button, Sheet, t } from '@micro/ds';
import './app.css';

function App() {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(true);
  return (
    <main>
      <h1 id="app-title">تطبيق فارغ</h1>
      <button id="foreign-button" type="button">زر التطبيق</button>
      <p id="foreign-p">فقرة عادية من التطبيق، ليس من المكتبة.</p>
      {/* Tailwind 4 utilities named by the shipped theme: bg-canvas and
          text-brand-text must compute to the library's tokens. */}
      <p id="tailwind-probe" className="bg-canvas text-brand-text">عنصر من تطبيق Tailwind</p>
      <div className="mds-root">
        <Button data-ds-check="installed-button" onPress={() => setN(n + 1)}>{t('button.all')}</Button>
        <output data-ds-check="installed-count">{n}</output>
      </div>
      {open ? (
        <Sheet label={t('sheet.sampleTitle')} onDismiss={() => setOpen(false)}>
          <p data-ds-check="sheet-paragraph">نص داخل الورقة</p>
        </Sheet>
      ) : null}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
"""
# The host's own rule — the library must not override it.
# The library build's CSS — the documented Tailwind 4 usage (ds/README.md):
# the shipped theme is imported from the app's OWN css, right after Tailwind,
# so Tailwind inlines it and its @theme names the utilities.
APP_CSS = """@import 'tailwindcss';
@import '@micro/ds/tailwind-theme.css';
#foreign-button { color: rgb(1, 2, 3); background-color: rgb(4, 5, 6); font-family: serif; }
#foreign-p { color: rgb(7, 8, 9); font-family: serif; }
"""
# The control build carries Tailwind too (like for like) but never the theme.
CONTROL_CSS = """@import 'tailwindcss';
#foreign-button { color: rgb(1, 2, 3); background-color: rgb(4, 5, 6); font-family: serif; }
#foreign-p { color: rgb(7, 8, 9); font-family: serif; }
"""
# The control build: the SAME page without the library. The foreign elements
# and the page itself must compute exactly as they do with it installed.
CONTROL_MAIN = """import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './control.css';

function Control() {
  const [n, setN] = useState(0);
  return (
    <main>
      <h1 id="app-title">تطبيق فارغ</h1>
      <button id="foreign-button" type="button">زر التطبيق</button>
      <p id="foreign-p">فقرة عادية من التطبيق، ليس من المكتبة.</p>
      <div className="mds-root">
        <button type="button" onClick={() => setN(n + 1)}>{n}</button>
        <output>{n}</output>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Control /></StrictMode>);
"""
CONTROL_INDEX = APP_INDEX.replace("src/main.tsx", "src/control.tsx")
FOREIGN_JS = """() => {
  const PROPS = ['fontFamily','fontSize','lineHeight','color','backgroundColor','marginTop','marginBottom','paddingTop',
    'paddingLeft','webkitTapHighlightColor','touchAction','userSelect','outlineStyle','outlineWidth','outlineColor',
    'outlineOffset','borderRadius','letterSpacing','colorScheme','webkitTextSizeAdjust'];
  const pick = (el) => { const cs = getComputedStyle(el); const o = {};
    for (const p of PROPS) o[p] = cs[p]; return o; };
  return { body: pick(document.body), html: pick(document.documentElement),
           button: pick(document.getElementById('foreign-button')),
           p: pick(document.getElementById('foreign-p')) };
}
"""
VITE_CONFIG = """import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: { main: 'index.html', control: 'control.html' } } },
});
"""


def sh(cmd, cwd, timeout, env=None):
    return subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout, env=env)


def run(gate: Gate, target, args):
    root = Path(target).resolve()
    ds_dir = root / "ds"
    if not (ds_dir / "package.json").is_file():
        gate.na("ds-install/pack", "no ds/package.json under target")
        return
    pkg = json.loads((ds_dir / "package.json").read_text(encoding="utf-8"))
    work = Path(tempfile.mkdtemp(prefix="micro-ds-install-"))
    try:
        # ---- pack: ds alone ----
        pack = sh(["npm", "pack", "--pack-destination", str(work), "--ignore-scripts"], ds_dir, 300)
        tarballs = sorted(work.glob("micro-ds-*.tgz"))
        if pack.returncode != 0 or not tarballs:
            gate.fail("ds-install/pack", f"npm pack failed: {pack.stderr[-300:]}")
            return
        tgz = tarballs[0]
        with tarfile.open(tgz) as tf:
            names = tf.getnames()
        top = {n.split("/")[1] for n in names if n.startswith("package/") and "/" in n[len("package/"):]}
        stray = sorted(top - {"dist", "README.md", "CHANGELOG.md"})
        has_dist = any(n == "package/dist/index.js" for n in names)
        has_css = any(n == "package/dist/styles.css" for n in names)
        has_theme = any(n == "package/dist/tailwind-theme.css" for n in names)
        if stray or not has_dist or not has_css or not has_theme:
            gate.fail("ds-install/pack",
                      f"{tgz.name}: unexpected entries {stray[:6]} or missing dist entries "
                      f"(index.js={has_dist}, styles.css={has_css}, tailwind-theme.css={has_theme})")
            return
        gate.ok("ds-install/pack",
                f"{tgz.name}: {len(names)} files, all under dist/, README.md, CHANGELOG.md "
                "(index.js, styles.css, tailwind-theme.css)")

        # --prove runs on the mini fixtures (tools/ds-gates/fixtures/ds-install):
        # they carry a ds/ folder only, so the pack check is the half that can
        # run there; the install/build/render half needs the real package and
        # is marked "not applicable on a fixture" (the live tree runs it all).
        if not (root / "tools" / "ds-gates" / "config.json").is_file():
            for cid in ("install", "build"):
                gate.na(f"ds-install/{cid}", "a fixture carries no installable package")
            return

        # ---- the EMPTY app ----
        app = work / "app"
        (app / "src").mkdir(parents=True)
        dev = pkg.get("devDependencies", {})
        app_pkg = dict(APP_PKG)
        app_pkg["dependencies"] = {
            "@micro/ds": f"file:{tgz}",
            "react": dev.get("react", "19.2.8"),
            "react-dom": dev.get("react-dom", "19.2.8"),
        }
        app_pkg["devDependencies"] = {
            "vite": dev.get("vite", "7.3.7"),
            "@vitejs/plugin-react": dev.get("@vitejs/plugin-react", "5.2.0"),
            # Tailwind 4 as the Micro app uses it (the simulator's versions)
            "tailwindcss": TAILWIND_VERSION,
            "@tailwindcss/vite": TAILWIND_VERSION,
        }
        (app / "package.json").write_text(json.dumps(app_pkg, indent=2), encoding="utf-8")
        (app / "index.html").write_text(APP_INDEX, encoding="utf-8")
        (app / "control.html").write_text(CONTROL_INDEX, encoding="utf-8")
        (app / "vite.config.ts").write_text(VITE_CONFIG, encoding="utf-8")
        (app / "src" / "main.tsx").write_text(APP_MAIN, encoding="utf-8")
        (app / "src" / "control.tsx").write_text(CONTROL_MAIN, encoding="utf-8")
        (app / "src" / "app.css").write_text(APP_CSS, encoding="utf-8")
        (app / "src" / "control.css").write_text(CONTROL_CSS, encoding="utf-8")

        install = sh(["npm", "install", "--no-audit", "--no-fund", "--ignore-scripts"], app, 900)
        installed = app / "node_modules" / "@micro" / "ds" / "dist" / "index.js"
        if install.returncode != 0 or not installed.is_file():
            gate.fail("ds-install/install", f"npm install in the empty app failed: {install.stderr[-300:]}")
            return
        gate.ok("ds-install/install", "npm install pulled @micro/ds from the tarball into an empty app")

        build = sh(["npx", "vite", "build"], app, 600)
        if (build.returncode != 0 or not (app / "dist" / "index.html").is_file()
                or not (app / "dist" / "control.html").is_file()):
            gate.fail("ds-install/build", f"vite build failed: {build.stderr[-300:]}")
            return
        gate.ok("ds-install/build", "vite build of the empty app with the installed package")

        # ---- render: the component came from node_modules ----
        sys.path.insert(0, str(root / "tools" / "ds-gates"))
        from common import LocalServer  # noqa: E402  (local import: path set above)

        # The library's text stack as the INSTALLED package ships it: the
        # Button's font token resolves to --mds-font-text in dist/styles.css.
        styles = (app / "node_modules" / "@micro" / "ds" / "dist" / "styles.css").read_text(encoding="utf-8")
        import re
        m = re.search(r"--mds-font-text:\s*([^;]+);", styles)
        stack = m.group(1).strip() if m else ""
        expect = stack.split(",")[0].strip().strip('"')
        if not expect:
            gate.fail("ds-install/render", "--mds-font-text not found in the installed styles.css")
            return
        server = LocalServer(app / "dist")
        server.start()
        try:
            for engine in CONFIG["engines"]:
                with browser_session(engine) as session:
                    page = session.page(**DEFAULT_CONTEXT)
                    errors = []
                    page.on("pageerror", lambda e, _e=errors: _e.append(str(e)))
                    page.goto(server.url("index.html"), wait_until="load", timeout=20000)
                    page.wait_for_selector('[data-ds-check="installed-button"]', timeout=5000)
                    got = page.evaluate(
                        """() => { const b = document.querySelector('[data-ds-check="installed-button"]');
                            const cs = getComputedStyle(b);
                            return { cls: b.className, font: cs.fontFamily, label: b.textContent,
                                     families: [...document.fonts].map(f => f.family) }; }""")
                    # WebKit reports font-family without the quotes — compare bare names.
                    if "mds-button" not in got["cls"] or expect not in got["font"].replace('"', "") or errors:
                        gate.fail(f"ds-install/render/{engine}",
                                  f"installed Button: class={got['cls'][:40]} font={got['font'][:60]} "
                                  f"(expected the token font {expect}) errors={errors[:1]}")
                    else:
                        gate.ok(f"ds-install/render/{engine}",
                                f"installed Button renders with class mds-button and font {expect}")
                    page.close()

                # ---- tailwind: the shipped theme makes Tailwind utilities read our tokens ----
                with browser_session(engine) as s_tw:
                    pg = s_tw.page(**DEFAULT_CONTEXT)
                    pg.goto(server.url("index.html"), wait_until="load", timeout=20000)
                    pg.wait_for_selector("#tailwind-probe", timeout=5000)
                    tw = pg.evaluate(
                        """() => { const probe = document.querySelector('#tailwind-probe');
                            const ref = document.createElement('i'); ref.style.display = 'block';
                            ref.style.backgroundColor = 'var(--mds-color-canvas)';
                            ref.style.color = 'var(--mds-color-brand-text)';
                            probe.parentElement.appendChild(ref);
                            const a = getComputedStyle(probe), b = getComputedStyle(ref);
                            const out = { bg: a.backgroundColor, refBg: b.backgroundColor,
                                          color: a.color, refColor: b.color };
                            ref.remove(); return out; }""")
                    pg.close()
                if (not tw["refBg"] or "rgba(0, 0, 0, 0)" == tw["refBg"]
                        or tw["bg"] != tw["refBg"] or tw["color"] != tw["refColor"]):
                    gate.fail(f"ds-install/tailwind/{engine}",
                              f"Tailwind bg-canvas/text-brand-text computed {tw['bg']} / {tw['color']} "
                              f"but the tokens are {tw['refBg']} / {tw['refColor']}")
                else:
                    gate.ok(f"ds-install/tailwind/{engine}",
                            f"bg-canvas -> {tw['bg']} and text-brand-text -> {tw['color']} "
                            "through the shipped tailwind-theme.css")

                # ---- foreign: the host's own elements, with and without the library ----
                def styles_of(url, wait_sel):
                    with browser_session(engine) as s2:
                        pg = s2.page(**DEFAULT_CONTEXT)
                        pg.goto(url, wait_until="load", timeout=20000)
                        pg.wait_for_selector(wait_sel, timeout=5000)
                        out = pg.evaluate(FOREIGN_JS)
                        pg.close()
                        return out
                with_lib = styles_of(server.url("index.html"), '[data-ds-check="installed-button"]')
                without = styles_of(server.url("control.html"), "#foreign-button")
                diffs = []
                for part in ("body", "html", "button", "p"):
                    for prop in with_lib[part]:
                        if with_lib[part][prop] != without[part][prop]:
                            diffs.append(f"{part}.{prop}: {without[part][prop]!r} -> {with_lib[part][prop]!r}")
                if diffs:
                    gate.fail(f"ds-install/foreign/{engine}",
                              f"the library changed {len(diffs)} host style(s): " + "; ".join(diffs[:6]))
                else:
                    gate.ok(f"ds-install/foreign/{engine}",
                            "body, html, a foreign button and a foreign paragraph compute the same with and without the library")

                # ---- sheet-scope: an overlay OUTSIDE the container keeps the library's type ----
                with browser_session(engine) as s3:
                    pg = s3.page(**DEFAULT_CONTEXT)
                    pg.goto(server.url("index.html"), wait_until="load", timeout=20000)
                    pg.wait_for_selector('[data-ds-check="sheet-paragraph"]', timeout=5000)
                    sheet_font = pg.evaluate(
                        "() => getComputedStyle(document.querySelector('[data-ds-check=\"sheet-paragraph\"]')).fontFamily")
                    pg.close()
                if expect not in sheet_font.replace('"', ""):
                    gate.fail(f"ds-install/sheet-scope/{engine}",
                              f"a Sheet outside the container lost the library's type (font {sheet_font[:60]})")
                else:
                    gate.ok(f"ds-install/sheet-scope/{engine}",
                            "a Sheet rendered outside the mds-root container carries the scope (library type)")
        finally:
            server.stop()
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-install", run))
