"""a5-1227-banner-wrap-probe.py — الأرض الصلبة لسؤال الالتفاف: هل أيقونة
InlineBanner (الوضعان pinned وinline) تبقى بجانب نص «غير متوفر مؤقتاً.
يمكنك السؤال عن موعد التوفر.» في 360؟ صفحة ثابتة من CSS المحاكاة نفسها
(ds/sim/dist/assets/index-*.css) وخطوطها، وDOM المكوّن حرفياً (svg +
span.mds-inline-banner-text)، بلا React.
"""
import json
import re
import sys
from http.server import HTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from threading import Thread

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

REPO = Path(__file__).resolve().parents[1]
DIST = REPO / "ds" / "sim" / "dist"
css_name = next(p.name for p in (DIST / "assets").glob("index-*.css"))
CSS = (DIST / "assets" / css_name).read_text()

TEXT = "غير متوفر مؤقتاً. يمكنك السؤال عن موعد التوفر."
SVG = ('<svg aria-hidden="true" width="20" height="20" viewBox="0 0 256 256" fill="currentColor">'
       '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-96V88a8,8,0,0,1,16,0v32a8,8,0,0,1-16,0Zm-4,36a12,12,0,1,1,12-12A12,12,0,0,1,116,156Z"/></svg>')

HTML = f"""<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>{CSS}</style></head><body>
<div style="width:360px;height:740px;background:#E8ECEF;padding:16px;box-sizing:border-box">
<div class="mds-inline-banner mds-inline-banner--waiting" role="status">{SVG}<span class="mds-inline-banner-text">{TEXT}</span></div>
<div style="height:16px"></div>
<div class="mds-inline-banner mds-inline-banner--waiting mds-inline-banner--inline" role="status">{SVG}<span class="mds-inline-banner-text">{TEXT}</span></div>
</div></body></html>"""


class H(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        if self.path.endswith(".woff2"):
            fn = self.path.rsplit("/", 1)[-1]
            data = (DIST / "assets" / fn).read_bytes()
            self.send_header("Content-Type", "font/woff2")
            self.end_headers()
            self.wfile.write(data)
            return
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(HTML.encode())

    def log_message(self, *a):
        pass


srv = HTTPServer(("127.0.0.1", 5095), H)
Thread(target=srv.serve_forever, daemon=True).start()

MEASURE = """() => {
  return Array.from(document.querySelectorAll('.mds-inline-banner')).map(b => {
    const r = b.getBoundingClientRect();
    const cs = getComputedStyle(b);
    const icon = b.querySelector('svg').getBoundingClientRect();
    const text = b.querySelector('.mds-inline-banner-text').getBoundingClientRect();
    return {
      cls: b.className.replace('mds-inline-banner', '').trim(),
      w: Math.round(r.width), radius: cs.borderRadius,
      innerW: Math.round(r.width) - parseFloat(cs.paddingInlineStart) - parseFloat(cs.paddingInlineEnd),
      iconY: Math.round(icon.y), textY: Math.round(text.y),
      above: icon.bottom <= text.top, beside: icon.top < text.bottom - 2 && text.top < icon.bottom - 2,
      textLines: Math.round(text.height / 24),
    };
  });
}"""

out = {}
try:
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 400, "height": 740}, has_touch=True)
            pg.goto("http://127.0.0.1:5095/", wait_until="load")
            pg.wait_for_timeout(600)
            out[engine] = pg.evaluate(MEASURE)
finally:
    srv.shutdown()
print(json.dumps(out, ensure_ascii=False, indent=1))
