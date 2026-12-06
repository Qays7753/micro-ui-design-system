#!/usr/bin/env python3
"""Locate the a11y contrast violations' owning elements in the standalone."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page()
    pg.goto('http://127.0.0.1:5000/previews/ds-lab/standalone.html', wait_until='load')
    pg.wait_for_timeout(1500)
    r = pg.evaluate(
        """() => Array.from(document.querySelectorAll('[data-ds-check]')).map(el => {
      const text = (el.textContent || '').trim(); if (!text) return null;
      return {check: el.getAttribute('data-ds-check'), text: text.slice(0, 18)};
    }).filter(Boolean)"""
    )
    bad = [x for x in r if any(k in x['text'] for k in ['اعتمد العرض', 'مواد وتغليف', 'كهرباء', 'غاز'])]
    print('total probes:', len(r))
    for x in bad:
        print('VIOLATING:', x)
    if not bad:
        # where does the text live at all?
        loc = pg.evaluate(
            """() => {
        const els = Array.from(document.querySelectorAll('*')).filter(el =>
          el.children.length === 0 && el.textContent && el.textContent.includes('اعتمد العرض'));
        return els.slice(0, 2).map(el => {
          let p = el; const chain = [];
          while (p && chain.length < 4) { chain.push(p.getAttribute ? (p.getAttribute('data-ds-check') || p.tagName + '.' + (p.className||'').toString().slice(0,20)) : ''); p = p.parentElement; }
          return chain;
        });
      }"""
        )
        print('owners-chain:', loc)
    b.close()
