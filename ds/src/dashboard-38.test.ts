import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * إصلاحات §3.8 من مواصفة «لوحة المؤشرات» القابلة للفحص الثابت:
 *
 * خ6 — الفئة mds-type-title-card كانت تُستعمل في InsightCard وStatement
 *       وChartCard وProjectSwitcher بلا تعريف لها في أي ملف CSS، فسقطت
 *       العناوين والمجاميع إلى حجم الجسم العادي. التعريف الآن في
 *       base.css من رموزها (18/26/600).
 * خ7 — عين إخفاء المبالغ على البطل الداكن كانت بلون text-secondary
 *       (تباينه 1.98:1 على البطاقة)؛ صارت on-anchor-secondary كما في
 *       الموجز §23.8 (6.35:1). المكوّن نفسه محايد السطح — البطاقة
 *       الداكنة وحدها تعكسه عبر صنفها.
 */
describe('لوحة المؤشرات §3.8: خ6 وخ7 (تعريف title-card وعين البطل)', () => {
  it('خ6: فئة mds-type-title-card معرّفة في base.css من رموزها', () => {
    const base = readFileSync(join(__dirname, 'base.css'), 'utf8');
    const block = base.split('.mds-type-title-card {')[1]?.split('}')[0] ?? '';
    expect(block).toContain('var(--mds-type-title-card-font)');
    expect(block).toContain('var(--mds-type-title-card-size)');
    expect(block).toContain('var(--mds-type-title-card-line)');
    expect(block).toContain('var(--mds-type-title-card-weight)');
  });

  it('خ6: كل مستهلكيها الأربعة يحملون الفئة (InsightCard وStatement وChartCard وProjectSwitcher)', () => {
    const insight = readFileSync(join(__dirname, 'components/InsightCard/InsightCard.tsx'), 'utf8');
    const statement = readFileSync(join(__dirname, 'components/Statement/Statement.tsx'), 'utf8');
    const chartCard = readFileSync(join(__dirname, 'components/ChartCard/ChartCard.tsx'), 'utf8');
    const switcher = readFileSync(join(__dirname, 'components/ProjectSwitcher/ProjectSwitcher.tsx'), 'utf8');
    for (const src of [insight, statement, chartCard, switcher]) {
      expect(src).toContain('mds-type-title-card');
    }
  });

  it('خ7: عين البطل on-anchor-secondary فوق السطح الداكن — والمكوّن محايد السطح كما هو', () => {
    const heroCss = readFileSync(join(__dirname, 'components/HeroSurface/HeroSurface.css'), 'utf8');
    expect(heroCss).toContain('.mds-amount-visibility-toggle.mds-hero-toggle');
    const heroBlock = heroCss.split('.mds-amount-visibility-toggle.mds-hero-toggle {')[1]?.split('}')[0] ?? '';
    expect(heroBlock).toContain('var(--mds-color-on-anchor-secondary)');
    // المكوّن نفسه يبقى محايد السطح (رصفة المشاريع الفاتحة بلونها)
    const toggleCss = readFileSync(
      join(__dirname, 'components/AmountVisibilityToggle/AmountVisibilityToggle.css'),
      'utf8',
    );
    expect(toggleCss).toContain('var(--mds-color-text-secondary)');
  });
});
