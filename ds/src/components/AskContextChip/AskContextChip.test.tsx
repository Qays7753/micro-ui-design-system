import { readFileSync } from 'node:fs';
import { render } from '@testing-library/react';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskContextChip } from './AskContextChip';

const css = (rel: string) => readFileSync(join(__dirname, rel), 'utf-8');

describe('AskContextChip (BATCH2-SPECS §7.2)', () => {
    it('79د (§6 ف10): the chip paints the SCREEN NAME alone — no drawn prefix, full sentence for the reader', () => {
    const { container } = render(<AskContextChip label="المالية · ورشة الياسمين · مالك" />);
    /* ف10: الاسم المرئي بلا «تسأل عن:» مرسومة ولا نص مقصوص — الجملة
       الكاملة عبر aria-label للقارئ وحده. */
    const chip = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(chip.textContent).not.toContain('تسأل عن');
    expect(chip.getAttribute('aria-label')).toBe(
      ar['ask.contextPrefix'].text.replace('{context}', 'المالية · ورشة الياسمين · مالك'),
    );
    expect(container.querySelector('.mds-ask-context-chip-caret')).not.toBeNull();
  });

  it('ق1: not interactive — no button/link role, no press', () => {
    const { container } = render(<AskContextChip label="المالية" />);
    expect(container.querySelector('button')).toBeNull();
    expect(container.querySelector('[role="button"]')).toBeNull();
    expect(container.querySelector('[role="link"]')).toBeNull();
    expect(container.querySelector('.mds-ask-context-chip')?.getAttribute('role')).toBeNull();
  });

  it('320: takes what remains after the close button (max-width 100%)', () => {
    const { container } = render(<AskContextChip label="المالية" />);
    const el = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(getComputedStyle(el).maxInlineSize).not.toBe('');
  });

  it('MICRO-ASK-CHAT-1.0 §2.1/§7: a non-empty caption switches the TWO-LINE header — label-strong + caret 16 above, the caption below, and the reader takes the drawn words (no aria-label override)', () => {
    const { container } = render(
      <AskContextChip label="ورشة الياسمين للخياطة" caption="من: مشروعي الآن" />,
    );
    const chip = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(chip.classList.contains('mds-ask-context-chip--caption')).toBe(true);
    /* السطر الأول: المشروع بلون النص الأساسي وlabel-strong، والسهم
       بعده داخل صف السطر الأول. */
    const text = chip.querySelector('.mds-ask-context-chip-text') as HTMLElement;
    expect(text.classList.contains('mds-type-label-strong')).toBe(true);
    expect(text.classList.contains('mds-type-label')).toBe(false);
    expect(text.textContent).toBe('ورشة الياسمين للخياطة');
    /* السطر الثاني: التعليق بكامله مرسوم أسفل السطر الأول. */
    const caption = chip.querySelector('.mds-ask-context-chip-caption') as HTMLElement;
    expect(caption.textContent).toBe('من: مشروعي الآن');
    /* كلا السطرين مرسومان كاملين فلا حاجة إلى جملة قارئ بديلة —
       يقرأ ما يراه، والسهم مخفي عنه. */
    expect(chip.getAttribute('aria-label')).toBeNull();
    expect(chip.querySelector('.mds-ask-context-chip-caret')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('§2.1: an EMPTY caption string is a forgotten prop, not a mode — the one-line chip stays', () => {
    const { container } = render(<AskContextChip label="المالية · ورشة الياسمين · مالك" caption="" />);
    const chip = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(chip.classList.contains('mds-ask-context-chip--caption')).toBe(false);
    expect(chip.querySelector('.mds-ask-context-chip-caption')).toBeNull();
    expect(chip.getAttribute('aria-label')).toContain('تسأل عن');
  });

  it('§2.1: the caption line rides type.micro\'s size at the text family\'s 400 weight — and the root keeps the one-line contract', () => {
    const chipCss = css('./AskContextChip.css');
    const captionBlock = chipCss.match(/\.mds-ask-context-chip--caption \{[^}]*\}/s)?.[0] ?? '';
    expect(captionBlock).toContain('flex-direction: column');
    expect(captionBlock).toContain('font-size: var(--mds-type-label-strong-size)');
    expect(captionBlock).toContain('font-weight: var(--mds-type-label-strong-weight)');
    const line = chipCss.match(/\.mds-ask-context-chip-caption \{[^}]*\}/s)?.[0] ?? '';
    expect(line).toContain('font-size: var(--mds-type-micro-size)');
    expect(line).toContain('line-height: var(--mds-type-micro-line)');
    expect(line).toContain('font-weight: var(--mds-font-text-weights-400)');
    /* عقد السطر الواحد لم يمسّ: كتلة الجذر كما هي بلا خلفية ولا
       حشوة ولا استدارة (ف10). */
    const root = chipCss.match(/\.mds-ask-context-chip \{[^}]*\}/s)?.[0] ?? '';
    expect(root).not.toContain('background-color');
    expect(root).not.toContain('padding-inline');
    expect(root).not.toContain('border-radius');
  });
});
