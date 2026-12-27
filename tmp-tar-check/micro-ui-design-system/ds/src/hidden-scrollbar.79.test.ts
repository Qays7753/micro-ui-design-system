/**
 * hidden-scrollbar.79.test.ts — ف1 + ف21 (MICRO-POLISH-R2-1.0 §8أ،
 * القرار 79 المعتمد كاملاً): علامات «فايب كودينج» تُزال كلها — في
 * المكتبة نفسها.
 *
 * ف1 — لا شريط تمرير ظاهر في أي عنصر يتمرر: كل ملف CSS في المكتبة يحمل
 * قاعدة تمرير (overflow/overflow-x/overflow-y: auto|scroll) يجب أن
 * يحمل معها الزوج المخفي: `scrollbar-width: none` و`::-webkit-scrollbar`
 * (المحركان: المحرك الأول يقرأ scrollbar-width والثاني يقرأ القاعدة
 * الويبكِتية — نمط الإعفاء الموثق نفسه في FilterChips وTextField).
 *
 * ف21 — لا خط تحت نص داخل عنصر قابل للضغط كله: لا `text-decoration:
 * underline` في أنماط المكتبة إطلاقاً — الرابط لونه brand-text وحده
 * (R2 §6: «كيف حُسبت؟» زر نصي بلون brand-text بلا خط تحته)، والعنصر
 * كله يُضغط. خط الشطب على المبلغ الملغى حالة معنى (لا ف21 له).
 *
 * كُتب هذا الملف قبل التنفيذ فكسر على الشجرة القديمة
 * (logs/79-f1f21-vitest-break.log) ثم اخضرّ بعده.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const CSS_ROOT = join(__dirname, '.');

function walkCss(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walkCss(full));
    else if (name.endsWith('.css')) out.push(full);
  }
  return out;
}

const SCROLL_RE = /overflow(?:-x|-y)?:\s*(?:auto|scroll)\b/;


/**
 * Parse a stylesheet into (selector, body) rules with comments stripped —
 * rule-level pairing, not file-level: a file may hide one strip's bar and
 * still leave another element's visible (the AskPanel lesson: the
 * suggestions strip was hidden while the conversation and the field
 * kept theirs).
 */
function parseRules(css: string): Array<{ sel: string; body: string }> {
  const noComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out: Array<{ sel: string; body: string }> = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(noComments)) !== null) {
    out.push({ sel: m[1].trim().replace(/\s+/g, ' '), body: m[2] });
  }
  return out;
}

describe('79/ف1 — no visible scrollbar in ANY scrolled library element', () => {
  it('every RULE with a scroll overflow hides its own bar (rule-level, not file-level)', () => {
    const files = walkCss(CSS_ROOT);
    expect(files.length).toBeGreaterThan(100);
    const offenders: string[] = [];
    let scrollRules = 0;
    for (const file of files) {
      const css = readFileSync(file, 'utf8');
      const rules = parseRules(css);
      for (const rule of rules) {
        // skip the @container prelude strings and keyframes bodies
        if (rule.sel.startsWith('@') && !rule.sel.includes('container')) continue;
        if (!SCROLL_RE.test(rule.body)) continue;
        scrollRules += 1;
        const hasWidth = /scrollbar-width:\s*none/.test(rule.body);
        // the webkit twin: a sibling rule on this selector (the same
        // selector + ::-webkit-scrollbar) OR the bar hidden through the
        // shared root (FilterChips' row hides through the base class).
        const base = rule.sel.split(/(?=:)/)[0].split(' ')[0];
        const hasWebkit = rules.some((r) => r.sel.includes(base) && r.sel.includes('::-webkit-scrollbar'));
        if (!hasWidth || !hasWebkit) {
          offenders.push(`${file.replace(/.*ds\/src\//, '')} :: ${rule.sel} (width: ${hasWidth}, webkit: ${hasWebkit})`);
        }
      }
    }
    // الأفقية كثيرة (chips وgallery وweekstrip وfund strips وbars) والعمودية
    // لحقتها بالقاعدة نفسها (sheet body وside panel وagenda days
    // وtextarea وguest shell وask conversation).
    expect(scrollRules).toBeGreaterThanOrEqual(18);
    expect(offenders).toEqual([]);
  });
});

describe('79/ف21 — no underline under text inside a fully clickable element', () => {
  it('no text-decoration: underline anywhere in the library styles', () => {
    const files = walkCss(CSS_ROOT);
    const offenders: string[] = [];
    for (const file of files) {
      const css = readFileSync(file, 'utf8');
      const m = css.match(/text-decoration(?:-line)?:\s*underline/);
      if (m) offenders.push(`${file.replace(/.*ds\/src\//, '')} — ${m[0]}`);
    }
    expect(offenders).toEqual([]);
  });

  it('the link form is brand-text ALONE — ChartRanked «عرض الكل» (no underline)', () => {
    const css = readFileSync(join(__dirname, 'components/ChartRanked/ChartRanked.css'), 'utf8');
    const link = css.match(/\.mds-chart-ranked-all\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(link).toContain('text-decoration: none');
    expect(link).toContain('var(--mds-color-brand-text)');
    expect(link).not.toContain('underline');
  });
});
