"""لقطات «اسأل» الخمس (الجزء 2) — محركان × 360×780 × خط 100/200%.
الحالات: صباح (اقتراحات الصباح)، مساء (اقتراحات المساء)، نتيجة (جواب فيه
نتيجة محسوبة)، جدول (جواب فيه جدول)، مسودة (المسودة أسفل النتيجة).
الوقت يُثبَّت addInitScript (new Date الحقيقي) — صباحًا 10:00 ومساءً 20:00.
التحقق: md5 مختلفة بين كل حالتين، وh1 موجود، وfont-size 16/32."""
import hashlib
import os

from playwright.sync_api import sync_playwright

OUT = "/home/z/my-project/reports/review-phone/agent2-final"
os.makedirs(OUT, exist_ok=True)
BASE = "http://127.0.0.1:5077/micro-ui-design-system/"
results = []


def apply_webkit_env():
    import glob
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "__EGL_VENDOR_LIBRARY_DIRS": os.path.join(sysdir, "egl_vendor"),
        "LIBGL_DRIVERS_PATH": os.path.join(sysdir, "lib", "dri"),
    }.items():
        os.environ.setdefault(k, v)


def open_ask(p, hour, scale):
    """ثبّت الساعة، ادخل المالك، افتح «اسأل»، طبّق الخط بلا إعادة تحميل."""
    p.evaluate(f"() => {{ window.__fixedHour = {hour}; }}")
    p.locator('button[aria-label*="اسأل"]').first.tap(timeout=6000)
    p.wait_for_timeout(1100)
    p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
    p.wait_for_timeout(350)
    m = {
        "h1": p.evaluate("() => !!document.querySelector('h1')"),
        "fs": p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)"),
    }
    return m


def snap(p, name):
    out = f"{OUT}/{name}.png"
    p.screenshot(path=out)
    results.append((name, hashlib.md5(open(out, "rb").read()).hexdigest()[:10], open(out, "rb").read().__len__()))


def run_case(engine, case, hour, scale, ask_flow=None):
    apply_webkit_env()
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        b = bt.launch()
        ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
        p = ctx.new_page()
        # ثبّت الساعة قبل أي تحميل: صباحًا/مساءً
        ctx.add_init_script(f"""
          const FIXH = {hour};
          const RealDate = Date;
          class FixedDate extends RealDate {{
            constructor(...args) {{
              if (args.length === 0) {{ const d = new RealDate(); d.setHours(FIXH, 5, 0, 0); super(d.getTime()); }}
              else super(...args);
            }}
            static now() {{ const d = new RealDate(); d.setHours(FIXH, 5, 0, 0); return d.getTime(); }}
          }}
          window.Date = FixedDate;
        """)
        p.goto(BASE, wait_until="networkidle")
        p.reload(wait_until="networkidle")
        p.locator('text=ورشة الياسمين للخياطة').first.tap()
        p.wait_for_timeout(900)
        m = open_ask(p, hour, scale)
        name = f"ask-{case}-{engine}-f{scale}"
        if ask_flow:
            ask_flow(p)
            p.wait_for_timeout(500)
        snap(p, name)
        b.close()
        return m


def main():
    ok = True
    for engine in ("chromium", "webkit"):
        for scale in (1, 2):
            # (1) صباح: الاقتراحات الصباحية (قبل 12)
            m = run_case(engine, "morning", 10, scale)
            print(f"morning {engine} f{scale*100}:", m)
            ok = ok and m["h1"] and abs(m["fs"] - 16 * scale) < 1.5
            # (2) مساء: اقتراحات المساء
            m = run_case(engine, "evening", 20, scale)
            print(f"evening  {engine} f{scale*100}:", m)
            ok = ok and m["h1"] and abs(m["fs"] - 16 * scale) < 1.5
            # (3) نتيجة: اسأل «كم دخل هذا الأسبوع؟»
            def ask_income(p):
                ta = p.locator('textarea').first
                ta.fill("كم دخل هذا الأسبوع؟")
                p.locator('.mds-ask-panel-send').first.tap(timeout=4000)
                p.wait_for_timeout(1800)
            m = run_case(engine, "answer", 10, scale, ask_flow=ask_income)
            print(f"answer  {engine} f{scale*100}:", m)
            ok = ok and m["h1"] and abs(m["fs"] - 16 * scale) < 1.5
            # (4) جدول: اسأل «مَن لم يدفع هذا الشهر؟» (جواب بجدول)
            def ask_table(p):
                ta = p.locator('textarea').first
                ta.fill("مَن لم يدفع هذا الشهر؟")
                p.locator('.mds-ask-panel-send').first.tap(timeout=4000)
                p.wait_for_timeout(1800)
            m = run_case(engine, "table", 10, scale, ask_flow=ask_table)
            print(f"table   {engine} f{scale*100}:", m)
            ok = ok and m["h1"] and abs(m["fs"] - 16 * scale) < 1.5
            # (5) مسودة: اكتب سؤالاً ولا ترسله
            def type_draft(p):
                p.locator('textarea').first.fill("كم تنفقت على الخياط")
            m = run_case(engine, "draft", 10, scale, ask_flow=type_draft)
            print(f"draft   {engine} f{scale*100}:", m)
            ok = ok and m["h1"] and abs(m["fs"] - 16 * scale) < 1.5
    # md5 مختلفة بين كل زوج حالات بنفس المحرك والمقياس
    names = [n for (n, _, _) in results]
    dupes = len(names) - len(set(names))
    md5s = [h for (_, h, _) in results]
    unique = len(set(md5s)) == len(md5s)
    print("files:", len(results), "dupes:", dupes, "md5-unique:", unique, "h1/fs ok:", ok)
    import json
    json.dump({n: {"md5": h, "size": s} for (n, h, s) in results}, open(f"{OUT}/ask-five-states.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
