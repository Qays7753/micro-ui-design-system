import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getToken, tokens } from './tokens';

/**
 * tokens.ts must be a literal mirror of docs/design-system/tokens.json —
 * the only source of design values (BRIEF appendix A / plan S0 step 3).
 */
describe('tokens', () => {
  it('deep-equals docs/design-system/tokens.json', () => {
    const json = JSON.parse(
      readFileSync(
        join(import.meta.dirname, '..', '..', '..', 'docs', 'design-system', 'tokens.json'),
        'utf8',
      ),
    ) as unknown;
    expect(tokens).toEqual(json);
  });

  it('reads leaves by dotted path', () => {
    expect(getToken('color.canvas')).toBe('#E8ECEF');
    expect(getToken('motion.press-cancel-px')).toBe(8);
    expect(getToken('type.title-screen.size')).toBe(28);
    expect(getToken('font.display')).toBe("'Rubik', 'IBM Plex Sans Arabic', sans-serif");
  });

  it('reads whole arrays as leaves', () => {
    // space.2 joined the ladder (#80, coordinator-approved token commit
    // fe642d87) — the filter cell's two-line gap needed a real step.
    // space.10 joined the ladder with V01 movement-detail (8ef22fa2f،
    // فجوة الأيقونة والمبلغ) — التحديث هنا يواكب مصدر main.
    // space.14 وspace.28 انضما بالجولة 4 (أمر الثاني البند 4: رموز
    // StartFlow.css الخمسة بقيمها — الاسم يطابق قيمته)، وspace.80
    // قيمتها 100 (البديل القائم في StartFlow.css قبل رمزه).
    expect(getToken('space')).toEqual([2, 4, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 56, 100]);
    // size.icon.22 joined the ladder with the money tiles (#88,
    // micro-r3-1/2-money-tiles: the money-color circle / icon is 22 —
    // tokens.size['money-tile-icon']).
    // size.icon.28 joined the ladder with MICRO-R7 batch 3
    // (docs/design-system/micro-r7/3/tokens-add.json: «أضف 28 إلى القائمة
    // الموجودة» — أيقونة الإعلان المصغّر في ListingCard).
    expect(getToken('size.icon')).toEqual([14, 16, 20, 22, 24, 28]);
    // size.entity.56 and .112 joined the ladder with the approved account
    // pages (ROUND-FIX §9b, item 280: EntityMark md-lg 56 — K05 — and xl
    // 112 — K08; radii entity-56 14 and entity-112 24; the 56 mark's letter
    // 24 measured on the model).
    expect(getToken('size.entity')).toEqual([32, 44, 56, 64, 112]);
  });
});
