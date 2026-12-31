import { describe, expect, it } from 'vitest';
import { ar, getMoneyTexts,pluralNouns, t, type TextKind } from './ar';

const KINDS: readonly TextKind[] = [
  'button',
  'title',
  'badge',
  'success',
  'error',
  'empty',
  'help',
  'placeholder',
  'screen-reader',
  'option',
  'caption',
  'sentence',
];

describe('ar dictionary (BRIEF 24)', () => {
  it('gives every entry a valid kind and non-empty text', () => {
    for (const [key, entry] of Object.entries(ar)) {
      expect(KINDS, `${key} kind ${String(entry.kind)}`).toContain(entry.kind);
      expect(entry.text.length, key).toBeGreaterThan(0);
    }
  });

  it('contains no exclamation marks anywhere (BRIEF 24.2)', () => {
    for (const [key, entry] of Object.entries(ar)) {
      expect(entry.text.includes('!'), key).toBe(false);
      expect(entry.text.includes('！'), key).toBe(false);
    }
  });

  it('contains none of the banned boilerplate (BRIEF 24.2)', () => {
    const banned = ['يرجى', 'الرجاء', 'عذراً', 'تمت العملية', 'لا توجد بيانات', 'هل أنت متأكد', 'اضغط هنا'];
    // MANAGE's verbatim catalog (rule 3) owns «لا توجد بيانات لهذه الفترة»
    // (e.empty_period, P-30/P-31) — the scoped sentence manage itself
    // uses, not the bare generic boilerplate the brief bans. The
    // conflict rides the REPORT's owner-decision record.
    // MICRO-UI-TEXTS-2026-12-31 (owner, 31/12/2026) gives the same scoped
    // sentence to chart.empty and manage.emptyPeriod; the exemption stays
    // by key — the phrase itself is not removed from the banned list.
    const scopedManage = new Set(['e.empty_period', 'chart.empty', 'manage.emptyPeriod']);
    for (const [key, entry] of Object.entries(ar)) {
      for (const phrase of banned) {
        if (phrase === 'لا توجد بيانات' && scopedManage.has(key)) continue;
        expect(entry.text.includes(phrase), `${key} contains «${phrase}»`).toBe(false);
      }
    }
  });

  it('uses Arabic punctuation (، ؛ ؟ « » …) not Western equivalents', () => {
    for (const [key, entry] of Object.entries(ar)) {
      expect(entry.text.includes(';'), key).toBe(false);
      expect(entry.text.includes('?'), key).toBe(false);
      expect(entry.text.includes('...'), key).toBe(false);
    }
  });

  it('interpolates {param} placeholders', () => {
    expect(t('confirm.deleteTitle', { amount: '12.500 د' })).toBe('حذف حركة 12.500 د؟');
    expect(t('confirm.deleteResult', { fund: 'درج النقد' })).toBe('لن تُحتسب في رصيد درج النقد.');
    expect(t('metric.deltaHigher', { percent: '12%' })).toBe('12% أعلى من أمس');
    expect(t('errorState.updatedAt', { time: '10:42 ص' })).toBe('آخر تحديث 10:42 ص');
  });

  it('returns the raw text without params', () => {
    expect(t('button.saveMovement')).toBe('احفظ الحركة');
    expect(t('empty.movements')).toBe('ستظهر حركات اليوم هنا.');
  });

  it('has the four SaveState texts verbatim (BRIEF 9.5)', () => {
    expect(ar['saveState.draft'].text).toBe('مسودة · لم تُحفظ');
    expect(ar['saveState.sending'].text).toBe('جارٍ الإرسال…');
    expect(ar['saveState.saved'].text).toBe('حُفظ');
    expect(ar['saveState.failed'].text).toBe('لم يُحفظ — أعد المحاولة');
  });

  it('binds money aria texts from the dictionary', () => {
    expect(getMoneyTexts().unit).toBe('د');
    expect(getMoneyTexts().belowZero).toBe('سالب');
    expect(getMoneyTexts().transferWord).toBe('تحويل');
    expect(getMoneyTexts().hidden).toBe('المبلغ مخفي');
    expect(getMoneyTexts().hiddenGlyph).toBe('••••');
  });

  it('provides plural noun forms for the counted phrases', () => {
    expect(pluralNouns.orders.many).toBe('طلب');
    expect(pluralNouns.movements.few).toBe('حركات');
    expect(pluralNouns.results.zero).toBe('لا نتائج');
  });

  it('keeps button labels at ≤ 3 words (BRIEF 24.1)', () => {
    for (const [key, entry] of Object.entries(ar)) {
      if (entry.kind !== 'button') continue;
      expect(entry.text.split(/\s+/).length, key).toBeLessThanOrEqual(3);
    }
  });
});
