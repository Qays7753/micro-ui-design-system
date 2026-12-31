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
import { AskAnswer } from '../AskAnswer/index';
import { AskContextChip } from '../AskContextChip/index';
import { AskUserMessage } from '../AskUserMessage/index';
import { AskPanel } from './AskPanel';

const css = (rel: string) => readFileSync(join(__dirname, rel), 'utf-8');

describe('AskPanel polish (القرار 75 ح + ز1–ز5)', () => {
  it('§2.2 (0.20.0): the empty conversation centers the LANDING — the symbol 64 then the words in title-screen, slightly raised', () => {
    const { container } = render(
      <AskPanel label="المالية" empty welcome="كيف أساعدك اليوم؟" onDismiss={() => {}}>
        <span />
      </AskPanel>,
    );
    const welcome = container.querySelector('.mds-ask-panel-welcome');
    expect(welcome).not.toBeNull();
    // The mark: the Micro symbol at size.ask-landing-symbol (64), decorative.
    const mark = welcome?.querySelector('.mds-ask-panel-welcome-mark svg');
    expect(mark?.getAttribute('width')).toBe('64');
    expect(welcome?.querySelector('.mds-ask-panel-welcome-mark')?.getAttribute('aria-hidden')).toBe('true');
    // The words: type.title-screen (one line on 360 — the app's words).
    expect(welcome?.querySelector('.mds-ask-panel-welcome-text.mds-type-title-screen')?.textContent)
      .toBe('كيف أساعدك اليوم؟');
    // The CSS contract: the raise (the model's own .em: an 8vh area
    // padding around the centered cluster — half of it, 4vh, carries
    // the raise at every height), the landing (MICRO-R6: MicroLogo
    // itself — the assemble retired with its motion), the question
    // after the start motion's own end, and the suggestions' slide.
    const panelCss = css('AskPanel.css');
    expect(panelCss).toContain('translate: 0 calc(-1 * 4vh + var(--mds-space-8))');
    expect(panelCss).not.toContain('@keyframes mds-ask-landing-assemble');
    expect(panelCss).toMatch(
      /mds-ask-landing-question[\s\S]*?--mds-motion-brand-logo-start-back-at-ms[\s\S]*?--mds-motion-brand-logo-start-back-ms/,
    );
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
    const screen = panelCss.match(/\.mds-ask-panel-sheet--screen\.mds-sheet > \.mds-sheet-panel \{[^}]*\}/s)?.[0] ?? '';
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
    /* §2.3 (0.20.0): the bubble sits at the END and caps at 84% of the
       column (then the reading measure) — the speaker from the place. */
    expect(userCss).toContain('align-items: flex-end');
    expect(userCss).toContain('max-inline-size: min(84%, var(--mds-layout-ask-measure))');
  });

  it('ز5: the writing zone FLOATS — absolute at the bottom, elevation.float on the box, the conversation passes under', () => {
    const panelCss = css('AskPanel.css');
    const writing = panelCss.match(/\.mds-ask-panel-writing \{[^}]*\}/s)?.[0] ?? '';
    expect(writing).toContain('position: absolute');
    expect(writing).toContain('inset-block-end: 0');
    const conversation = panelCss.match(/\.mds-ask-panel-conversation \{[^}]*\}/s)?.[0] ?? '';
    // 187 (م22): the reading port ENDS at the zone's top — the measured
    // zone size rides the port's block-end MARGIN (passing content clips
    // at the zone's top where the fade completes it, so no interactive
    // content ever lands near the composer's buttons), and the
    // content-end padding is the resting clearance above the veil.
    expect(conversation).toContain(
      'margin-block-end: var(--mds-ask-writing-size, 0px)',
    );
    expect(conversation).toContain('padding-block-end: var(--mds-space-16)');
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

describe('AskPanel البند 162 (ف38 — القوائم الأفقية: توقف ومحاذاة وحافة ظاهرة)', () => {
  /* 162: اقتراحات «اسأل» شريط أفقي — عقد L9 (ف38) على الشريط:
     scroll-snap-type (توقف) وscroll-snap-align على رقاقاته (محاذاة)
     وscroll-padding-inline (هامش الشاشة) وإطلالة (last chip peeks —
     نصف chip-gap من scroll-peek). jsdom لا يطبق CSS فالعقد يُفحص نصياً
     على ملفات CSS بالمكوّن، كما تفعل اختبارات 75ح قبله. */
  it('ف38/162: الشريط فيه التوقف والمحاذاة وهامش الشاشة والإطلالة', () => {
    const panelCss = css('./AskPanel.css');
    const strip = panelCss.slice(panelCss.indexOf('.mds-ask-panel-suggestions {'));
    const block = strip.slice(0, strip.indexOf('}') + 1);
    expect(/scroll-snap-type:\s*x\s+proximity/.test(block)).toBe(true);
    expect(/scroll-padding-inline:\s*var\(--mds-layout-screen-margin-phone\)/.test(block)).toBe(true);
    const chip = panelCss.slice(panelCss.indexOf('.mds-ask-suggestion {'));
    const chipBlock = chip.slice(0, chip.indexOf('}') + 1);
    expect(/scroll-snap-align:\s*start/.test(chipBlock)).toBe(true);
    /* الإطلالة: آخر رقاقة تظهر عند الحافة — padding-inline-end يوازن
       هامش الشاشة ويترك قطعة من الرقاقة التالية مرئية. */
    /* الإطلالة (162): padding-inline-end بقيم رموز — يترك قطعة
       ≥ scroll-peek-min من آخر رقاقة عند الحافة (calc من رمزين). */
    expect(
      /padding-inline-end:\s*(?:var\(--mds-layout-scroll-peek[^)]*\)|calc\([^;]*scroll-peek-min[^;]*\))/.test(strip),
    ).toBe(true);
  });

  it('ف38/162: اقتراحات الجواب (AskAnswer) شريط واحد بلا لفّ بنفس العقد', () => {
    const answerCss = readFileSync(join(__dirname, '../AskAnswer/AskAnswer.css'), 'utf-8');
    /* 162: كانت flex-wrap: wrap (تلفّ) — الشريط الأفقي عند الجواب
       يلتزم ف38 و8 (صف واحد يتمرر). */
    const strip = answerCss.slice(answerCss.indexOf('.mds-ask-suggestions {'));
    const block = strip.slice(0, strip.indexOf('}') + 1);
    expect(/flex-wrap:\s*nowrap/.test(block)).toBe(true);
    expect(/scroll-snap-type:\s*x\s+proximity/.test(block)).toBe(true);
    expect(/scroll-padding-inline:\s*var\(--mds-layout-screen-margin-phone\)/.test(block)).toBe(true);
    expect(/scroll-snap-align:\s*start/.test(strip)).toBe(true);
  });
});
