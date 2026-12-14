#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار أ4 — صورة الكيان والصورة المفردة في المختبر، على المحركين.

The أ4 evidence probe (spec 3.1 §2.3.4/2.3.5, PLAN-DELIVERY unit أ4):
the lab's EntityMark photo rows and PhotoUploader single specimens,
measured on BOTH engines at 360×780 and 320, font scale 100% and 200%.

What it records per config:
  - EntityMark src: the three image marks' boxes (32/44/64), the img
    filling the box (center crop + radius per size), and the FAILED-load
    specimen (the 404 src) falling back to the letter — no img left.
  - PhotoUploader single: the resting tile 160×200 (4:5, token
    size.driver-photo-tile) with the ONE «غيّر الصورة» button, and the
    empty specimen's add tile 160×200 with the TWO buttons («صوّر الآن»,
    «اختر من الهاتف») at the chip gap 8.
"""
import json
import os
import sys
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / 'tools' / 'ds-gates' / 'common.py').is_file():
            return cand
    raise SystemExit('probe-a4-src-single: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

OUT_DIR = ROOT / 'reports' / 'ds-delivery-1'
RESULTS = {}

PROBE_JS = """
() => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
             radius: getComputedStyle(el).borderRadius,
             right: Math.round((r.right - innerWidth) * 10) / 10 };
  };
  const marks = ['sm', 'md', 'lg'].map((s) => {
    const el = document.querySelector(`[data-ds-check="entity-image-${s}"]`);
    const img = el ? el.querySelector('img.mds-entity-mark-image') : null;
    return { size: s, box: box(el), img: box(img),
             fit: img ? getComputedStyle(img).objectFit : null,
             complete: img ? img.complete && img.naturalWidth > 0 : false };
  });
  const fallback = document.querySelector('[data-ds-check="entity-image-fallback"]');
  const fallbackImg = fallback ? fallback.querySelector('img') : null;
  const fallbackInitial = fallback ? fallback.querySelector('.mds-entity-mark-initial') : null;
  const singlePhoto = document.querySelector('[data-ds-check="photo-single-photo"]');
  const singleTile = singlePhoto ? singlePhoto.querySelector('.mds-photo-tile') : null;
  const singleImg = singleTile ? singleTile.querySelector('img.mds-photo-image') : null;
  const changeBtn = singlePhoto ? singlePhoto.querySelector('.mds-photo-single-actions .mds-button') : null;
  const singleEmpty = document.querySelector('[data-ds-check="photo-single-empty"]');
  const addTile = singleEmpty ? singleEmpty.querySelector('.mds-photo-add') : null;
  const emptyButtons = singleEmpty
    ? Array.from(singleEmpty.querySelectorAll('.mds-photo-single-actions .mds-button'))
    : [];
  const cameraInput = singleEmpty
    ? singleEmpty.querySelector('input.mds-photo-input--camera') : null;
  const pickerInput = singleEmpty
    ? Array.from((singleEmpty ? [singleEmpty] : [])[0].querySelectorAll('input.mds-photo-input'))
        .find((i) => !i.classList.contains('mds-photo-input--camera')) : null;
  let gap = null;
  if (emptyButtons.length === 2) {
    const a = emptyButtons[0].getBoundingClientRect();
    const b = emptyButtons[1].getBoundingClientRect();
    // RTL: b rides LEFT of a — the adjacent-edge distance is a.left-b.right;
    // LTR: b.left-a.right. Take whichever edge pair is the close one.
    const ltr = b.left - a.right;
    const rtl = a.left - b.right;
    gap = ltr > 0 ? ltr : (rtl > 0 ? rtl : null);
    gap = gap === null ? null : Math.round(gap * 10) / 10;
  }
  return {
    rootFontSize: getComputedStyle(document.documentElement).fontSize,
    viewport: { w: innerWidth, h: innerHeight },
    marks,
    fallback: {
      hasImg: Boolean(fallbackImg),
      initial: fallbackInitial ? fallbackInitial.textContent : null,
    },
    singleTile: box(singleTile),
    singleImg: box(singleImg),
    changeBtn: { text: changeBtn ? changeBtn.textContent.trim() : null, box: box(changeBtn) },
    addTile: box(addTile),
    emptyButtons: emptyButtons.map((b) => ({
      text: b.textContent.trim(),
      box: box(b),
      disabled: b.disabled,
    })),
    gap,
    cameraCapture: cameraInput ? cameraInput.getAttribute('capture') : null,
    pickerCapture: pickerInput ? pickerInput.getAttribute('capture') : null,
  };
}
"""

CONFIGS = [
    ('360-100', 360, 100),
    ('360-200', 360, 200),
    ('320-100', 320, 100),
    ('320-200', 320, 200),
]


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per_engine = {}
                for name, width, scale in CONFIGS:
                    page = session.page(
                        viewport={'width': width, 'height': 780},
                        device_scale_factor=3,
                    )
                    page.goto(url, wait_until='domcontentloaded', timeout=30000)
                    page.wait_for_selector('[data-ds-check="photo-single-photo"]', state='attached', timeout=15000)
                    # the picsum photos and the 404 need a settle for the
                    # complete/error flags and the fallback letter (WebKit
                    # is the slower engine on external fetches)
                    try:
                        page.wait_for_function(
                            "Array.from(document.querySelectorAll('"
                            '[data-ds-check^="entity-image-"] img"'
                            ")).every((i) => i.complete)",
                            timeout=12000,
                        )
                    except Exception:
                        pass  # a stalled photo records as a problem below
                    page.wait_for_timeout(400)
                    if scale == 200:
                        page.evaluate(
                            "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                            ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                        )
                        page.wait_for_timeout(300)
                    data = page.evaluate(PROBE_JS)
                    problems = []
                    boxes = {m['size']: m for m in data['marks']}
                    for size, want in (('sm', 32), ('md', 44), ('lg', 64)):
                        m = boxes.get(size)
                        if not m or not m['box'] or abs(m['box']['w'] - want) > 0.5 or abs(m['box']['h'] - want) > 0.5:
                            problems.append(f'mark {size} box {m and m["box"]} != {want}')
                        elif not m['complete']:
                            problems.append(f'mark {size} photo did not load')
                        elif not m['img'] or abs(m['img']['w'] - want) > 0.5:
                            problems.append(f'mark {size} img does not fill the box')
                    if data['fallback']['hasImg'] or not data['fallback']['initial']:
                        problems.append(f"fallback not the letter: {data['fallback']}")
                    st = data['singleTile']
                    if not st or abs(st['w'] - 160) > 0.5 or abs(st['h'] - 200) > 0.5:
                        problems.append(f'single tile {st} != 160x200 (4:5)')
                    if not data['changeBtn'] or data['changeBtn']['text'] != 'غيّر الصورة':
                        problems.append(f"change button {data['changeBtn'] and data['changeBtn']['text']}")
                    at = data['addTile']
                    if not at or abs(at['w'] - 160) > 0.5 or abs(at['h'] - 200) > 0.5:
                        problems.append(f'add tile {at} != 160x200 (4:5)')
                    if len(data['emptyButtons']) != 2:
                        problems.append(f'empty buttons {len(data["emptyButtons"])} != 2')
                    else:
                        texts = [b['text'] for b in data['emptyButtons']]
                        if texts != ['صوّر الآن', 'اختر من الهاتف']:
                            problems.append(f'buttons {texts}')
                        if data['gap'] is None or abs(data['gap'] - 8) > 0.5:
                            problems.append(f'gap {data["gap"]} != 8 (layout.chip-gap)')
                    if data['cameraCapture'] != 'user' or data['pickerCapture'] is not None:
                        problems.append(f"capture: camera={data['cameraCapture']} picker={data['pickerCapture']}")
                    per_engine[name] = {'sample': data, 'problems': problems}
                    page.close()
                RESULTS[engine] = per_engine
    finally:
        server.stop()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for engine, per_engine in RESULTS.items():
        out = OUT_DIR / f'a4-src-single-{engine}.json'
        out.write_text(json.dumps(per_engine, ensure_ascii=False, indent=2), encoding='utf-8')
        bad = [p for cfg in per_engine.values() for p in cfg['problems']]
        print(f'{engine}: wrote {out.name} — ' + ('CLEAN' if not bad else f'PROBLEMS {bad}'))
        for cfg_name, cfg in per_engine.items():
            s = cfg['sample']
            print(f"  {cfg_name}: fontSize={s['rootFontSize']} marks="
                  f"{[m['box'] and (m['box']['w'], m['box']['h']) for m in s['marks']]} "
                  f"tile={s['singleTile'] and (s['singleTile']['w'], s['singleTile']['h'])} "
                  f"add={s['addTile'] and (s['addTile']['w'], s['addTile']['h'])} gap={s['gap']}")


if __name__ == '__main__':
    main()
