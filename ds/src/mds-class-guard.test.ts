/**
 * mds-class-guard.test.ts — الحارس الدائم لأصناف mds بين TSX وCSS.
 *
 * فحص المكوّنات 25/12/2026 (قسم «حارس مطلوب»): اختبار يفشل إذا استعمل
 * TSX صنفاً `mds-x--y` والموجود في CSS هو `mds-x-y`، أو العكس. هذا ما
 * كسر StartCard وStepList في إعادة تسمية c2f17f36c (أُعيدت تسمية 81
 * موضعاً حرفياً في CSS وtsx واختبارات أربعة مكوّنات، فهربت منها القوالب
 * الديناميكية `--${variant}`). هروب PhotoCrop في b863c110e كان بصيغة
 * `__` (فاصل العنصر) فخارج نطاق هذا الحارس المتخصص في الشرطتين.
 *
 * المفحوص: كل .ts/.tsx في ds/src وds/lab/src (المكتبة ومختبرها)، بلا
 * تعليقات. الأصناف من كل CSS في ds/src. قاعدتان:
 *
 *  1) نص كامل: صنف في TSX غير موجود في CSS، لكن صنفاً آخر في CSS يساويه
 *     بعد توحيد الشرطات المتتالية (dashless) → فشل. هذا يقبض mds-x--y
 *     في TSX مقابل mds-x-y في CSS والعكس بالاتجاهين.
 *  2) قالب ديناميكي ينتهي بشرطة أو شرطتين قبل `${…}`:
 *     - شرطتان `P--`: لا صنف في CSS يبدأ بالقالب نفسه، وتوجد أصناف تبدأ
 *       بنصفه `P-` (بلا شرطة تالية) → فشل — القالب يولّد mds-a--b والـCSS
 *       فيه mds-a-b فقط (كسرَي StartCard وStepList).
 *     - شرطة واحدة `P-`: لا صنف في CSS يبدأ بـ`P-` بلا شرطة تالية، وتوجد
 *       أصناف تبدأ بـ`P--` → فشل — الاتجاه المعكوس.
 *
 * الإثبات (القرار 82): يُشغَّل على شجرة c2f17f36c المستخرجة بـ
 * `git archive c2f17f36c ds | tar -x` عبر DS_CLASS_GUARD_ROOT=<جذر ds
 * المستخرج> فيفشل على هروبَي StartCard وStepList (مع اثني عشر صنفاً
 * ميتاً آخر)، وينجح على main بعد إصلاحهما. صنف مقصود استثناءه يُدرج في
 * ALLOW مع سببه.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/** أنواع node الدنيا للملف — بلا الاعتماد على @types/node في tsconfig. */
declare const process: {
  env: Record<string, string | undefined>;
  cwd(): string;
};

/**
 * أصناف مستثناة عمداً — كلاهما صنف حالة ميت على جذر مكوّن يملكه وكيل
 * آخر (الحارس قبضهما 25/12/2026 وسُجّلا لصاحبهما في DIAGNOSIS؛ الشكل
 * الحي عند كليهما على صنف سطر الخطأ المفرد «mds-*-error»):
 * - FundPicker «mds-fund-picker--error» — للوكيل الثالث.
 * - TimePicker «mds-time-field--error» — للوكيل الرابع.
 * يحذفهما صاحبهما من هنا متى أصلح ملفه.
 */
const ALLOW: Array<{ token: string; reason: string }> = [
  { token: 'mds-fund-picker--error', reason: 'صنف حالة ميت على الجذر — ملف الوكيل الثالث، مسجّل له' },
  { token: 'mds-time-field--error', reason: 'صنف حالة ميت على الجذر — ملف الوكيل الرابع، مسجّل له' },
];

const DS_ROOT = resolve(
  process.env.DS_CLASS_GUARD_ROOT ?? process.cwd(),
);
const SRC = join(DS_ROOT, 'src');
const LAB_SRC = join(DS_ROOT, 'lab', 'src');

const CSS_COMMENT = /\/\*[\s\S]*?\*\//g;
const LINE_COMMENT = /\/\/[^\n]*/g;
const CLASS_IN_CSS = /\.(mds-[a-z0-9]+(?:(?:--|-)[a-z0-9]+)*)/g;
const CLASS_IN_TS = /\b(mds-[a-z0-9]+(?:(?:--|-)[a-z0-9]+)*)\b/g;
const FRAGMENT_IN_TS = /\b(mds-[a-z0-9]+(?:(?:--|-)[a-z0-9]+)*(?:--|-)?)\$\{/g;

function walk(dir: string, exts: string[], out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, exts, out);
    else if (exts.some((e) => name.endsWith(e)) && !name.endsWith('.d.ts')) out.push(p);
  }
  return out;
}

function stripComments(src: string): string {
  return src.replace(CSS_COMMENT, ' ').replace(LINE_COMMENT, ' ');
}

/** توحيد الشرطات المتتالية: mds-a--b وmds-a-b يصيران السلسلة نفسها. */
function dashless(cls: string): string {
  return cls.replace(/-+/g, '-');
}

describe('mds-class-guard — أصناف TSX تجد قواعدها في CSS (الحارس الدائم)', () => {
  it('كل صنف mds في TSX له وجود متطابق في CSS أو عائلة قوالب سليمة', () => {
    const cssFiles = walk(SRC, ['.css']);
    expect(cssFiles.length, 'ملفات CSS في ds/src').toBeGreaterThan(0);

    const cssClasses = new Set<string>();
    for (const f of cssFiles) {
      const text = stripComments(readFileSync(f, 'utf8'));
      for (const m of text.matchAll(CLASS_IN_CSS)) cssClasses.add(m[1]);
    }

    const tsFiles = [
      ...walk(SRC, ['.ts', '.tsx']),
      ...walk(LAB_SRC, ['.ts', '.tsx']),
    ].filter((f) => !f.endsWith('mds-class-guard.test.ts'));

    const literalProblems: string[] = [];
    const fragmentProblems: string[] = [];
    const allowed = new Set(ALLOW.map((a) => a.token));

    for (const f of tsFiles) {
      const text = stripComments(readFileSync(f, 'utf8'));
      const rel = f.slice(DS_ROOT.length + 1);

      // (1) النصوص الكاملة: الصنف نفسه، أو أخ شرطاته في CSS — لا ثالث.
      for (const m of text.matchAll(CLASS_IN_TS)) {
        const token = m[1];
        if (cssClasses.has(token) || allowed.has(token)) continue;
        const sibling = [...cssClasses].find(
          (c) => c !== token && dashless(c) === dashless(token),
        );
        if (sibling) {
          literalProblems.push(
            `${rel}: الصنف «${token}» في TSX ليس في CSS، والصنف «${sibling}» هو الموجود — توحيد الشرطات مطلوب`,
          );
        }
      }

      // (2) القوالب الديناميكية قبل `${…}`.
      for (const m of text.matchAll(FRAGMENT_IN_TS)) {
        const frag = m[1];
        if (allowed.has(frag)) continue;
        const startsWith = (prefix: string) =>
          [...cssClasses].some((c) => c.startsWith(prefix));
        const familyExact = (prefix: string) =>
          [...cssClasses].some(
            (c) => c.startsWith(prefix) && c.length > prefix.length && c[prefix.length] !== '-',
          );
        if (frag.endsWith('--')) {
          const half = frag.slice(0, -1); // آخر شرطة تنزل درجة
          if (!startsWith(frag) && familyExact(half)) {
            fragmentProblems.push(
              `${rel}: القالب «${frag}\${…}» يولّد أصنافاً بشرطتين، والـCSS فيه العائلة «${half}…» بشرطة واحدة فقط`,
            );
          }
        } else if (frag.endsWith('-')) {
          if (!familyExact(frag) && startsWith(`${frag}-`)) {
            fragmentProblems.push(
              `${rel}: القالب «${frag}\${…}» يولّد أصنافاً بشرطة واحدة، والـCSS فيه العائلة «${frag}-…» بشرطتين فقط`,
            );
          }
        }
      }
    }

    const problems = [...literalProblems, ...fragmentProblems];
    if (problems.length > 0) {
      throw new Error(
        `حارس الأصناف: ${problems.length} عدم تطابق بين TSX وCSS:\n` +
          problems.map((p) => `  - ${p}`).join('\n'),
      );
    }
    expect(problems).toEqual([]);
  });
});
