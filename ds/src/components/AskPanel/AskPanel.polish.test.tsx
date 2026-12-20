/**
 * AskPanel.polish.test.tsx — القرار 75(ح + ز1–ز5): the Ask Micro polish.
 *
 * jsdom applies no stylesheets, so the contract rides its DOM layer (the
 * welcome cluster, the writing-zone suggestions, the fade node) and its
 * CSS layer (the white screen floor, the frameless chip, the reading
 * measure, the floating box + fade) — the probe measures the live
 * geometry on both engines.
 */
import { readFileSync } from 'node:fs';
import { fireEvent, render } from '@testing-library/react';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { AskAnswer } from '../AskAnswer';
import { AskContextChip } from '../AskContextChip';
import { AskUserMessage } from '../AskUserMessage';
import { AskPanel } from './AskPanel';

const css = (rel: string) => readFileSync(join(__dirname, rel), 'utf-8');

describe('AskPanel polish (القرار 75 ح + ز1–ز5)', () => {
  it('ز1: the empty conversation centers the welcome — the symbol 48 then the words in title-section', () => {
    const { container } = render(
      <AskPanel label="المالية" empty welcome="كيف أساعدك في ورشة الياسمين اليوم؟" onDismiss={() => {}}>
        <span />
      </AskPanel>,
    );
    const welcome = container.querySelector('.mds-ask-panel-welcome');
    expect(welcome).not.toBeNull();
    // The mark: the Micro symbol at size.empty-mark (48), decorative.
    const mark = welcome?.querySelector('.mds-ask-panel-welcome-mark svg');
    expect(mark?.getAttribute('width')).toBe('48');
    expect(welcome?.querySelector('.mds-ask-panel-welcome-mark')?.getAttribute('aria-hidden')).toBe('true');
    // The words: type.title-section.
    expect(welcome?.querySelector('.mds-ask-panel-welcome-text.mds-type-title-section')?.textContent)
      .toBe('كيف أساعدك في ورشة الياسمين اليوم؟');
  });

  it('ز1: the welcome never paints in a conversation that holds messages', () => {
    const { container } = render(
      <AskPanel label="المالية" welcome="كيف أساعدك؟" onDismiss={() => {}}>
        <AskUserMessage label="كم دخل هذا الأسبوع؟" />
      </AskPanel>,
    );
    expect(container.querySelector('.mds-ask-panel-welcome')).toBeNull();
  });

  it('ز1: the empty suggestions ride the WRITING zone, above the box, and send on press', () => {
    const onSuggestion = vi.fn();
    const { container } = render(
      <AskPanel
        label="المالية"
        empty
        welcome="كيف أساعدك؟"
        suggestions={['كم بعت اليوم؟', 'والمصروف؟']}
        onSuggestion={onSuggestion}
        onDismiss={() => {}}
      >
        <span />
      </AskPanel>,
    );
    const zone = container.querySelector('.mds-ask-panel-writing');
    expect(zone).not.toBeNull();
    const row = zone?.querySelector('.mds-ask-panel-suggestions');
    expect(row).not.toBeNull();
    const chips = row?.querySelectorAll('.mds-ask-suggestion');
    expect(chips?.length).toBe(2);
    // The row sits ABOVE the box inside the zone (its own first child).
    expect(zone?.firstElementChild).toBe(row);
    fireEvent.click(chips![0]!);
    expect(onSuggestion).toHaveBeenCalledWith('كم بعت اليوم؟');
  });

  it('ز2: the screen floor rides color.surface (K2.3 canvas stepped aside)', () => {
    const panelCss = css('AskPanel.css');
    const screen = panelCss.match(/\.mds-ask-panel-sheet--screen\.mds-sheet \.mds-sheet-panel \{[^}]*\}/s)?.[0] ?? '';
    expect(screen).toContain('background-color: var(--mds-color-surface)');
  });

    it('79د (§6 ف10): the chip is the screen name alone in type.label — no pill, no drawn prefix', () => {
    const chipCss = css('../AskContextChip/AskContextChip.css');
    const chip = chipCss.match(/\.mds-ask-context-chip \{[^}]*\}/s)?.[0] ?? '';
    expect(chip).toContain('font-size: var(--mds-type-label-size)');
    expect(chip).toContain('color: var(--mds-color-text-primary)');
    // No pill: no well fill, no chip padding, no full radius, no fixed height.
    expect(chip).not.toContain('background-color');
    expect(chip).not.toContain('padding-inline');
    expect(chip).not.toContain('border-radius');
    const { container } = render(<AskContextChip label="المالية · ورشة الياسمين · مالك" />);
    /* ف10: الاسم وحده مرسوم (بلا «تسأل عن:») — الجملة الكاملة
       للقارئ عبر aria-label. */
    const el = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(el.textContent).toContain('المالية · ورشة الياسمين · مالك');
    expect(el.textContent).not.toContain('تسأل عن');
    expect(el.getAttribute('aria-label')).toContain('تسأل عن');
  });;

  it('ز4: the answer and the question cap at the reading measure (layout.ask-measure)', () => {
    const answerCss = css('../AskAnswer/AskAnswer.css');
    expect(answerCss).toContain('max-inline-size: var(--mds-layout-ask-measure)');
    // The answer body is type.body at the long-reading line, explicit.
    const body = answerCss.match(/\.mds-ask-answer-body \{[^}]*\}/s)?.[0] ?? '';
    expect(body).toContain('font-size: var(--mds-type-body-size)');
    expect(body).toContain('line-height: var(--mds-type-body-line)');
    const userCss = css('../AskUserMessage/AskUserMessage.css');
    expect(userCss).toContain(
      'max-inline-size: min(calc(100% - var(--mds-space-40)), var(--mds-layout-ask-measure))',
    );
  });

  it('ز5: the writing zone FLOATS — absolute at the bottom, elevation.float on the box, the conversation passes under', () => {
    const panelCss = css('AskPanel.css');
    const writing = panelCss.match(/\.mds-ask-panel-writing \{[^}]*\}/s)?.[0] ?? '';
    expect(writing).toContain('position: absolute');
    expect(writing).toContain('inset-block-end: 0');
    const conversation = panelCss.match(/\.mds-ask-panel-conversation \{[^}]*\}/s)?.[0] ?? '';
    // The resting bottom rides the measured zone size + the fade band.
    expect(conversation).toContain(
      'padding-block-end: calc(var(--mds-ask-writing-size, 0px) + var(--mds-space-16))',
    );
    const box = panelCss.match(/\.mds-ask-panel-box \{[^}]*\}/s)?.[0] ?? '';
    expect(box).toContain('box-shadow: var(--mds-elevation-float)');
    // The SHORT fade: a surface veil over space-16 riding the zone's top.
    const fade = panelCss.match(/\.mds-ask-panel-fade \{[^}]*\}/s)?.[0] ?? '';
    expect(fade).toContain('block-size: var(--mds-space-16)');
    expect(fade).toContain('linear-gradient(to top, var(--mds-color-surface), transparent)');
    expect(fade).toContain('inset-block-end: var(--mds-ask-writing-size, 0px)');
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-panel-fade')).not.toBeNull();
  });

  it('ز1: the panel renders the message children unchanged (the 74 contract holds)', () => {
    const { container } = render(
      <AskPanel label="المالية" onDismiss={() => {}}>
        <AskUserMessage label="كم دخل هذا الأسبوع؟" />
        <AskAnswer>الصافي أفضل من الأسبوع الماضي.</AskAnswer>
      </AskPanel>,
    );
    expect(container.querySelector('.mds-ask-user-message')).not.toBeNull();
    expect(container.querySelector('.mds-ask-answer')).not.toBeNull();
  });
});
