#!/usr/bin/env python3
"""The ds-small-screen residual fixes (five sites), each with a uniqueness guard."""
import pathlib

def patch(path, old, new):
    p = pathlib.Path(path)
    t = p.read_text(encoding='utf-8')
    assert t.count(old) == 1, f'{path}: anchor not unique ({t.count(old)}): {old[:60]!r}'
    p.write_text(t.replace(old, new, 1), encoding='utf-8')
    print('patched', path)

# 1) LineItemRow editor: the stepper input keeps the 48 floor (m3) — the
#    160px column fits 3x48 + gaps, so the squeeze below 48 was never needed.
patch('ds/src/components/LineItemRow/LineItemRow.css',
""".mds-line-item-row-editor .mds-quantity-stepper-input {
  width: 100%;
  min-width: 0;
}""",
""".mds-line-item-row-editor .mds-quantity-stepper-input {
  width: 100%;
  /* m3: the touch floor is BOTH axes — the editor column (160) fits
     3x48 + gaps, so the old min-width:0 squeeze below 48 was never
     needed and left the number field 46px wide. */
  min-width: var(--mds-size-touch-min);
}""")

# 2) WeekStrip header «اليوم»: the 48 floor is BOTH axes — it had only the
#    block-size one, so the chip rendered 45px wide at 360.
patch('ds/src/components/WeekStrip/WeekStrip.css',
""".mds-week-strip-header-today {
  border: none;
  background: transparent;
  font: inherit;
  cursor: pointer;
  color: var(--mds-color-text-primary);
  -webkit-tap-highlight-color: transparent;
  min-block-size: var(--mds-size-touch-min);
  padding-inline: var(--mds-space-8);
}""",
""".mds-week-strip-header-today {
  border: none;
  background: transparent;
  font: inherit;
  cursor: pointer;
  color: var(--mds-color-text-primary);
  -webkit-tap-highlight-color: transparent;
  /* m3: the floor is both axes — the chip measured 45px wide at 360. */
  min-inline-size: var(--mds-size-touch-min);
  min-block-size: var(--mds-size-touch-min);
  padding-inline: var(--mds-space-8);
}""")

# 3) OrderRow's action button: the sm visual (44) inside the row — the row
#    is the touch zone; the documented 23.3 exemption pattern.
patch('ds/src/components/OrderRow/OrderRow.tsx',
"""            <Button
              variant="secondary"
""",
"""            {/* The row is the action's 48 touch zone (23.3): the sm
                secondary button's visual stays 44 — the documented
                exemption pattern of Button sm inside its 48 row. */}
            <Button
              variant="secondary"
              data-ds-exempt=""
""")

# 4) ReviewCard's choice buttons: the buttons row becomes the 48 zone and
#    the sm buttons carry the documented exemption.
patch('ds/src/components/ReviewCard/ReviewCard.css',
""".mds-review-card-buttons {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--mds-space-8);
  margin-block-start: var(--mds-layout-row-gap);
}""",
""".mds-review-card-buttons {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--mds-space-8);
  margin-block-start: var(--mds-layout-row-gap);
  /* The row is the choices' 48 touch zone (23.3): the sm buttons' visual
     stays 44 inside it (the documented Button-sm exemption pattern). */
  align-items: center;
  min-block-size: var(--mds-size-touch-min);
}""")
patch('ds/src/components/ReviewCard/ReviewCard.tsx',
"""                  <Button
                    key={choice.value}
                    variant="secondary"
                    size="sm"
""",
"""                  <Button
                    key={choice.value}
                    variant="secondary"
                    size="sm"
                    data-ds-exempt=""
""")

# 5) the manage compose demo's wide sm «تم التسليم»: lab-touch-row + exempt.
patch('ds/lab/src/domains/manage.tsx',
"""      <div className="lab-row lab-row--full">
        <Button variant="secondary" size="sm" onPress={() => setNotes((n) => n + 1)}>{ar['manage.aDeliver'].text}</Button>
      </div>""",
"""      <div className="lab-row lab-row--full">
        {/* sm visual is 44 inside a 48 container zone (23.3): the touch
            row is the zone, so the instance is ds-exempt with this
            documented reason. */}
        <div className="lab-touch-row">
          <Button variant="secondary" size="sm" data-ds-exempt="" onPress={() => setNotes((n) => n + 1)}>{ar['manage.aDeliver'].text}</Button>
        </div>
      </div>""")

print('ALL PATCHES OK')
