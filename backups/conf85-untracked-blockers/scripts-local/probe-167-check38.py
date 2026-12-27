"""تشغيل فحص 38 نفسه (نسخة JS مطابقة) على standalone لرؤية أرقام العناصر الفاشلة."""
from playwright.sync_api import sync_playwright

CHECK = """() => {
  const vis = (el) => {
    if (!el || !el.getBoundingClientRect) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  };
  const out = [];
  for (const el of document.querySelectorAll('*')) {
    if (!vis(el)) continue;
    if (el.closest('nav.lab-index, .lab-tools, .lab-header')) continue;
    const hasMds = [...(el.classList || [])].some((c) => c.startsWith('mds-'))
      || !!el.closest('[data-ds-check$="-compose"], [data-sim-screen]');
    if (!hasMds) continue;
    const cs = getComputedStyle(el);
    if (cs.overflowX !== 'auto' && cs.overflowX !== 'scroll') continue;
    if (el.scrollWidth <= el.clientWidth + 2) continue;
    const items = [...el.children].filter(vis);
    const problems = [];
    if (cs.scrollSnapType === 'none') problems.push('بلا توقف');
    const snapTargets = [];
    for (const it of items) {
      if (getComputedStyle(it).scrollSnapAlign !== 'none') { snapTargets.push(it); continue; }
      const kids = [...it.children].filter(vis);
      snapTargets.push(...(kids.length ? kids : [it]));
    }
    if (snapTargets.some((t) => getComputedStyle(t).scrollSnapAlign === 'none')) problems.push('بلا محاذاة');
    const sp = /^([\\d.]+)px$/.exec(cs.scrollPaddingLeft || '');
    if (!sp || Math.abs(parseFloat(sp[1]) - 16) > 0.5) problems.push('scroll-padding=' + cs.scrollPaddingLeft);
    const r = el.getBoundingClientRect();
    const peekDebug = items.map((it) => {
      const ri = it.getBoundingClientRect();
      const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= 24;
      const cutRight = (r.right - ri.left) >= 24 && ri.right > r.right + 1;
      return { l: Math.round(ri.left), rt: Math.round(ri.right), cutLeft, cutRight };
    });
    const peek = items.some((it) => {
      const ri = it.getBoundingClientRect();
      const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= 24;
      const cutRight = (r.right - ri.left) >= 24 && ri.right > r.right + 1;
      return cutLeft || cutRight;
    });
    if (!peek && items.length > 1) problems.push('العنصر التالي غير ظاهر عند الحافة');
    out.push({cls: el.className, peek, n: items.length, rL: Math.round(r.left), rR: Math.round(r.right), items: peekDebug});
    if (problems.length) out.push({
      parent: el.parentElement ? el.parentElement.className + '|' + (el.parentElement.getBoundingClientRect().width) : '—',
      parent2: el.closest('.lab-sheet-stage, .lab-stage, section') ? el.closest('.lab-sheet-stage, .lab-stage, section').className : '—',
      peek_debug: peek,
      n: items.length, sw: el.scrollWidth, cw: el.clientWidth,
      sl: el.scrollLeft,
      op: getComputedStyle(el).opacity,
      rect: [Math.round(r.left), Math.round(r.right), Math.round(r.width)],
      first: items[0] ? [Math.round(items[0].getBoundingClientRect().left), Math.round(items[0].getBoundingClientRect().right)] : null,
      second: items[1] ? [Math.round(items[1].getBoundingClientRect().left), Math.round(items[1].getBoundingClientRect().right)] : null,
      problems,
    });
  }
  return out;
}"""

with sync_playwright() as pw:
    b = pw.chromium.launch()
    for width in (360,):
        ctx = b.new_context(viewport={"width": width, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
        p = ctx.new_page()
        p.goto(f"file:///home/z/my-project/previews/ds-lab/standalone.html?view=catalog&tools=1", wait_until="load")
        p.wait_for_selector("[data-ds-check]", state="attached", timeout=5000)
        p.wait_for_timeout(30)
        rows = p.evaluate(CHECK)
        for row in rows:
            print(row)
        ctx.close()
    b.close()
