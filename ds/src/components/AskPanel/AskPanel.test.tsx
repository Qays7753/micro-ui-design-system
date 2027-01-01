import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import type React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { AskAnswer } from '../AskAnswer/index';
import { AskUserMessage } from '../AskUserMessage/index';
import { AskPanel } from './AskPanel';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('AskPanel (BATCH2-SPECS §7.1)', () => {
  it('the dialog is named «Ask Micro»; 79د ف10: the chip paints the name alone (full sentence for the reader)', () => {
    const { container } = render(<AskPanel label="المالية · ورشة الياسمين · مالك" onDismiss={() => {}} />);
    expect(screen.getByRole('dialog').getAttribute('aria-label')).toBe(ar['ask.title'].text);
    const chip = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(chip).not.toBeNull();
    expect(chip.textContent).not.toContain('تسأل عن');
    expect(chip.getAttribute('aria-label')).toBe(
      ar['ask.contextPrefix'].text.replace('{context}', 'المالية · ورشة الياسمين · مالك'),
    );
  });

  it("DIAGNOSIS-PHONE #42: ONE closer — the chip-row IconButton; the Sheet corner close is silenced", () => {
    // The defect: the ask sheet carried TWO working closers — the inner
    // Sheet's corner button (aria «أغلق», beside the title) AND the
    // panel's own §7.1 chip-row IconButton (aria «أغلق Ask Micro»),
    // 83px apart. The panel's own closer is the spec's letter; the
    // Sheet's corner one is suppressed through hideClose. Browser proof
    // on both engines: probe-ask-close-once.py.
    render(<AskPanel label="المالية · ورشة الياسمين · مالك" onDismiss={() => {}} />);
    // the panel's own closer rides alone...
    expect(document.querySelector('.mds-ask-panel-close')).not.toBeNull();
    // ...and the Sheet's corner close is GONE
    expect(document.querySelector('.mds-sheet-close')).toBeNull();
    // exactly ONE close-labeled control in the whole dialog (the mic in
    // the writing row is a VoiceInput IconButton, not a closer)
    const closers = Array.from(document.querySelectorAll('button'))
      .filter((b) => (b.getAttribute('aria-label') || '').startsWith(ar['sheet.close'].text));
    expect(closers.length).toBe(1);
    expect(closers[0].className).toContain('mds-ask-panel-close');
  });

  it('the first open: EMPTY — no suggestions, no answer nodes (ق4)', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-user-message')).toBeNull();
    expect(container.querySelector('.mds-ask-answer')).toBeNull();
    expect(container.querySelectorAll('.mds-ask-panel-conversation > *').length).toBe(0);
  });

  it('ق2: the field carries enterkeyhint="send"', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.getAttribute('enterkeyhint')).toBe('send');
  });

  it('§3.1 «النمو»: the field re-measures its height on every text change — the box grows with the words (jsdom: the wiring; the live growth is the browser probe against the model)', async () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    // growth = height reset then scrollHeight — jsdom measures 0, the
    // contract is the WRITING itself (the style carries the measure,
    // never an empty inline height once the words exist).
    fireEvent.change(field, { target: { value: 'سؤال طويل من خمسة أسطر يملأ المربع فيكبر مع النص' } });
    await waitFor(() => expect(field.style.height).toBe('0px'));
    // external value changes re-measure too (the app writes the ready
    // question — the box grows with it, and the send clears it back).
    fireEvent.change(field, { target: { value: '' } });
    await waitFor(() => expect(field.style.height).toBe('0px'));
  });

  it('typing swaps the mic for the send; the send fires with the text', async () => {
    const onSend = vi.fn();
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} onSend={onSend} />);
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: 'كم بعت هذا الأسبوع؟' } });
    await waitFor(() => expect(screen.getByRole('button', { name: ar['ask.send'].text })).not.toBeNull());
    press(screen.getByRole('button', { name: ar['ask.send'].text }));
    expect(onSend).toHaveBeenCalledWith('كم بعت هذا الأسبوع؟');
  });

  it('the prepared question lands EDITABLE in the field (never sent)', () => {
    const onSend = vi.fn();
    const { container } = render(
      <AskPanel label="المالية" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onDismiss={() => {}} onSend={onSend} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect((field as HTMLTextAreaElement).value).toBe('ما الذي غيّر مبيعات هذا الأسبوع؟');
    expect(onSend).not.toHaveBeenCalled();
  });

  it('offline: the banner shows and the send is disabled', () => {
    const { container } = render(<AskPanel label="المالية" state="offline" onDismiss={() => {}} />);
    expect(screen.getByText(ar['ask.offline'].text)).not.toBeNull();
    // the mic rests disabled too — no recording without a connection
    // (the lab's offline specimen stays measurable: pressing it swaps
    // no tree, DIAGNOSIS-PHONE #79's honest-static remedy)
    const mic = container.querySelector('.mds-voice-input button') as HTMLButtonElement;
    expect(mic).not.toBeNull();
    expect(mic.disabled).toBe(true);
    expect(container.querySelector('.mds-voice-input--disabled')).not.toBeNull();
  });

  it('the conversation hosts the messages and answers as children', () => {
    render(
      <AskPanel label="المالية" onDismiss={() => {}}>
        <AskUserMessage label="كم بعت هذا الأسبوع؟" />
        <AskAnswer><p>بعت كثيرًا.</p></AskAnswer>
      </AskPanel>,
    );
    expect(screen.getByText('كم بعت هذا الأسبوع؟')).not.toBeNull();
    expect(screen.getByText('بعت كثيرًا.')).not.toBeNull();
  });

  it('§5.3: an externally changed value writes the ready question into the field; manual typing survives an unchanged prop', () => {
    const onChange = vi.fn();
    const { container, rerender } = render(
      <AskPanel label="المالية" value="ما الذي غيّر مبيعات هذا الأسبوع؟" onDismiss={() => {}} onChange={onChange} />,
    );
    const field = container.querySelector('textarea') as HTMLTextAreaElement;
    expect(field.value).toBe('ما الذي غيّر مبيعات هذا الأسبوع؟');
    // The app writes a ready question by changing the prop — the field follows.
    rerender(<AskPanel label="المالية" value="كم ربحت هالشهر؟" onDismiss={() => {}} onChange={onChange} />);
    expect(field.value).toBe('كم ربحت هالشهر؟');
    // Manual typing works and reports upward.
    fireEvent.change(field, { target: { value: 'وأنا أكتب بيدي' } });
    expect(field.value).toBe('وأنا أكتب بيدي');
    expect(onChange).toHaveBeenLastCalledWith('وأنا أكتب بيدي');
    // An UNCHANGED prop (an echo, or no change at all) never clobbers the typing.
    rerender(<AskPanel label="المالية" value="كم ربحت هالشهر؟" onDismiss={() => {}} onChange={onChange} />);
    expect(field.value).toBe('وأنا أكتب بيدي');
  });

  it('diagnosis 15: onClosed is accepted in the types and never leaks onto the DOM (it stays off {...rest} until the merge wires Sheet)', () => {
    // The prop is a declared AskPanelProps member: TypeScript accepts it on
    // the host (it did NOT before item 15 — the consumer had to spread it
    // through a loose object). Consumed in the component, so it never rides
    // {...rest} down to Sheet/DOM while my Sheet has no onClosed yet.
    const onClosed = vi.fn();
    const { container, rerender } = render(
      <AskPanel label="المالية" onDismiss={() => {}} onClosed={onClosed} />,
    );
    expect(screen.getByRole('dialog')).not.toBeNull();
    expect(onClosed).not.toHaveBeenCalled();
    // Not on the sheet root, not anywhere in the DOM — it is held for the merge.
    expect(container.innerHTML).not.toContain('onclosed');
    // Passing it again re-renders cleanly (a stable optional prop).
    rerender(<AskPanel label="المالية" onDismiss={() => {}} onClosed={onClosed} />);
    expect(screen.getByRole('dialog')).not.toBeNull();
  });
});

describe('AskPanel A6 (K2.1)', () => {
  it('onHistory renders the history IconButton; absent: no button', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة الياسمين" onDismiss={() => {}} onHistory={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-history')).not.toBeNull();
    rerender(
      <AskPanel label="المالية · ورشة الياسمين" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-history')).toBeNull();
  });

  it('§2.1 (0.20.0): busy paints NO header class and NO header symbol — the header is chip + history + close in every state', () => {
    const { container } = render(
      <AskPanel label="المالية" onDismiss={() => {}} busy />,
    );
    expect(container.querySelector('.mds-ask-panel-header--busy')).toBeNull();
    expect(container.querySelector('.mds-ask-panel-symbol')).toBeNull();
  });
});

describe('AskPanel A6 (K2.1 + K2.5)', () => {
  it('the writing box flips: empty=VoiceInput mic, text=terracotta send, busy=stop', () => {
    const { container, rerender } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    // empty: the mic path (VoiceInput renders its own mic button)
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
    // with text: the send button with the terracotta class pair
    rerender(
      <AskPanel label="المالية · ورشة" value="كم الداخل؟" onDismiss={() => {}} />,
    );
    const send = container.querySelector('.mds-ask-panel-send');
    expect(send).not.toBeNull();
    // busy + onStop: the stop button replaces everything
    rerender(
      <AskPanel
        label="المالية · ورشة"
        value="كم الداخل؟"
        busy
        onStop={() => {}}
        onDismiss={() => {}}
      />,
    );
    expect(container.querySelector('.mds-ask-panel-stop')).not.toBeNull();
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
  });

  it('the placeholder is «اكتب سؤالك…» (K2.5)', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.placeholder).toBe('اكتب سؤالك…');
  });

  it('the sheet grows to the full depth — the screen is the panel’s only depth after A13 (K2، N4)', () => {
    const { container } = render(
      <AskPanel label="المالية · ورشة" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-ask-panel-sheet--screen')).not.toBeNull();
  });

  it('the box css (§3.1 0.20.0): ONE border-field on the surface floor, radius.signature-outer, size.field one line, FLOATING (75ز5 elevation.float)', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toContain('.mds-ask-panel-box {');
    const box = css.match(/\.mds-ask-panel-box \{[^}]*\}/s)?.[0] ?? '';
    expect(box).toContain('background-color: var(--mds-color-surface)');
    /* §3.1: ONE border — border.field in border-field (the forms'
       borrowed frame is gone; nothing counter-ruled). */
    expect(box).toContain('border: var(--mds-border-field) solid var(--mds-color-border-field)');
    expect(box).toContain('border-radius: var(--mds-radius-signature-outer)');
    expect(box).toContain('min-block-size: var(--mds-size-field)');
    /* القرار 75(ز5): the box FLOATS — elevation.float over the
       conversation that passes under it (K2.5's «no shadow» stepped
       aside for the decision's own letter). */
    expect(box).toContain('box-shadow: var(--mds-elevation-float)');
    // §3.1: the focus is the SAME border — the role's ring, no second ring
    expect(css).toMatch(/\.mds-ask-panel-box:focus-within \{[^}]*--mds-role-focus-ring/s);
    // the field borrows NOTHING from the forms anymore — one border total
    // (the className in the TSX is the contract; the CSS never mentions it)
    const tsx = readFileSync(join(__dirname, 'AskPanel.tsx'), 'utf8');
    expect(tsx).not.toContain('mds-text-field-input');
    expect(css).not.toContain('mds-text-field-input');
    // §3.1/Decision 2: the fill is send/stop's DRAWN 40 circle alone —
    // the transparent touch box with the ::after circle (أ17 pattern)
    expect(css).toMatch(/\.mds-ask-panel-send\.mds-icon-button::after[^}]*size-bar-button/s);
    expect(css).toContain('background-color: var(--mds-color-brand-signal-text)');
    expect(css).toContain('color: var(--mds-color-on-anchor)');
    // الدائرة بلا رمز (عيب الزر البرتقالي الأجوف): position: relative
    // وحده لا يغلب ::after — الصوري آخر أبناء العنصر في ترتيب الشجرة،
    // فغطّت الدائرة المحرفَ. المحرف يأخذ درجة layer.sticky صريحة
    // (نمط 28/F12 في FilterChips)، والإرسال والإيقاف وسهم التمرير سواء.
    expect(css).toMatch(
      /\.mds-ask-panel-send\.mds-icon-button svg,\s*\.mds-ask-panel-stop\.mds-icon-button svg \{[^}]*z-index: var\(--mds-layer-sticky\)/s,
    );
    expect(css).toMatch(
      /\.mds-ask-panel-jump\.mds-icon-button svg \{[^}]*z-index: var\(--mds-layer-sticky\)/s,
    );
    // §3.2: the empty pair — the mic and the keyboard in text-primary, no fill
    expect(css).toMatch(/\.mds-ask-panel-actions \.mds-voice-row > \.mds-icon-button[^{]*\{[^}]*text-primary/s);
    expect(css).toMatch(/\.mds-ask-panel-keyboard\.mds-icon-button[^{]*\{[^}]*text-primary/s);
  });
});

describe('AskPanel 117 (K2.1/K2.2 — the header symbol and its motions)', () => {

    it('§2.1 (0.20.0): NO symbol in the header AT ALL — idle or busy; the thinking symbol is the conversation\'s own business (§2.4), the lead is the chip alone', () => {
    const { container } = render(<AskPanel label="المالية · ورشة" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-panel-symbol')).toBeNull();
    {
      const { container: c2 } = render(<AskPanel label="المالية" onDismiss={() => {}} busy />);
      expect(c2.querySelector('.mds-ask-panel-symbol')).toBeNull();
      expect(c2.querySelector('.mds-ask-panel-header--busy')).toBeNull();
    }
    const lead = (container.querySelector('.mds-ask-panel-header') as HTMLElement).firstElementChild as HTMLElement;
    expect(lead.className).toContain('mds-ask-panel-header-lead');
    expect(lead.querySelector('.mds-ask-context-chip')).not.toBeNull();
    const trail = (container.querySelector('.mds-ask-panel-header') as HTMLElement).lastElementChild as HTMLElement;
    expect(trail.lastElementChild?.className).toContain('mds-ask-panel-close');
  });

    it('§2.2 (0.20.0 + MICRO-R6 §4): no welcome cycle anywhere — the landing is the MicroLogo itself at the empty screen\'s center', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-ask-panel-symbol--welcome')).toBeNull();
    expect(container.querySelector('.mds-ask-panel-welcome-mark')).toBeNull();
    const { container: empty } = render(
      <AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" />,
    );
    const mark = empty.querySelector('.mds-ask-panel-welcome-mark') as HTMLElement;
    expect(mark).not.toBeNull();
    const logo = mark.querySelector('.mds-micro-logo') as HTMLElement;
    expect(logo).not.toBeNull();
    expect(logo.getAttribute('data-motion')).toBe('start');
    expect(logo.style.width).toBe('64px');
    const svg = mark.querySelector('svg') as SVGSVGElement;
    expect(svg.getAttribute('width')).toBe('64');
    expect((empty.querySelector('.mds-ask-panel-welcome-text') as HTMLElement).className).toContain('mds-type-title-screen');
  });;

  it('MICRO-R6 §3/§4 — the landing answers the voice: arm at the long-press entry, listen only once the capture truly begins, and never start again after', () => {
    // the long-press entry arms at once (no start ever played — the
    // first motion carries `from` and it is `arm`)
    const armed = render(
      <AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" recording />,
    );
    const armedLogo = armed.container.querySelector('.mds-micro-logo') as HTMLElement;
    expect(armedLogo.getAttribute('data-motion')).toBe('arm');
    // the capture begins: listen — never a frame before
    armed.rerender(
      <AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" recording capture voiceLevel={0.7} />,
    );
    expect((armed.container.querySelector('.mds-micro-logo') as HTMLElement).getAttribute('data-motion')).toBe('listen');
    // the recording ends: the baseline rests — start never replays
    armed.rerender(
      <AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" />,
    );
    expect((armed.container.querySelector('.mds-micro-logo') as HTMLElement).getAttribute('data-motion')).toBe('none');
    // and a second recording arms again from the resting baseline
    armed.rerender(
      <AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" recording />,
    );
    expect((armed.container.querySelector('.mds-micro-logo') as HTMLElement).getAttribute('data-motion')).toBe('arm');
    armed.unmount();
    // the short-press entry starts (it traveled from the bar via from)
    const started = render(
      <AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" />,
    );
    expect((started.container.querySelector('.mds-micro-logo') as HTMLElement).getAttribute('data-motion')).toBe('start');
  });

  it('MICRO-R6 §4 — landingRef and landingFrom pass to the mark: the app aims at it and captures its place', () => {
    const landingRef = createRef<HTMLSpanElement>();
    const from = createRef<HTMLSpanElement>();
    const { container } = render(
      <AskPanel
        label="المالية"
        onDismiss={() => {}}
        empty
        welcome="كيف أساعدك اليوم؟"
        landingRef={landingRef}
        landingFrom={from}
      />,
    );
    const logo = container.querySelector('.mds-micro-logo') as HTMLElement;
    expect(landingRef.current).toBe(logo);
    expect(from.current).not.toBe(logo);
  });;

    it("§2.4 (0.20.0): the think logic lives in AskThinking alone — the panel mounts no symbol anywhere and carries no think copy", () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} busy />);
    expect(container.querySelector('.mds-ask-panel-symbol')).toBeNull();
    expect(container.querySelector('.mds-ask-thinking-symbol')).toBeNull();
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).not.toContain('@keyframes mds-ask-thinking-step');
  });;

    it('§2.1 (0.20.0): retired — the header carries NO symbol and NO welcome cycle in ANY state; the landing is the symbol\'s only home', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} busy />);
    expect(container.querySelector('.mds-ask-panel-symbol')).toBeNull();
    expect(container.querySelector('.mds-ask-panel-symbol--welcome')).toBeNull();
  });;

    it('§2.3 (0.20.0): the jump-to-latest arrow is absent near the bottom and never renders in an empty panel', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} empty welcome="كيف أساعدك اليوم؟" />);
    expect(container.querySelector('.mds-ask-panel-jump')).toBeNull();
  });;

  it('§2.2 css (MICRO-R6/القرار 93): the landing is MicroLogo itself — the assemble keyframes left with the retired motion, and the question waits for the start motion’s own end', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    // the assemble retired with its motion (r6 §7): no keyframes, no
    // unit carrier, no per-module ids anywhere in the landing
    expect(css).not.toContain('mds-ask-landing-assemble');
    expect(css).not.toContain('--mds-ask-landing-unit');
    expect(css).not.toContain("[id='module-left']");
    expect(css).not.toContain('var(--mds-motion-brand-assemble-ms)');
    // the question appears after the start motion's own end — the same
    // two numbers the engine's motionEnd('start') reads (back-at + back)
    expect(css).toMatch(
      /mds-ask-landing-question[\s\S]*?calc\([\s\S]*?--mds-motion-brand-logo-start-back-at-ms[\s\S]*?--mds-motion-brand-logo-start-back-ms[\s\S]*?\)[\s\S]*?both;/,
    );
    // the OS channel and the provider channel both stop the landing's
    // text (the logo carries its own reduced form inside the copy)
    expect(css).toContain("[data-ds-motion-reduced='true'] .mds-ask-panel-welcome-text");
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.mds-ask-panel-welcome-text[\s\S]*?animation: none/);
    // the retired header hooks stay retired
    expect(css).not.toContain('mds-ask-symbol-welcome');
    expect(css).not.toContain('mds-ask-panel-header--busy');
    // the think STEP keyframes stay in AskThinking.css — one copy only
    expect(css).not.toContain('@keyframes mds-ask-thinking-step');
    expect(css).not.toContain('@keyframes mds-ask-thinking-dim');
  });

});

describe('R4-9 (العين الجديدة): المحادثة الفارغة موزعة — الترحيب في موضع القراءة لا لاصقاً بالقاع', () => {
  it('empty=true rides the distributing modifier; without it the conversation keeps K2.3\'s bottom glue', () => {
    const { container } = render(
      <AskPanel label="المالية · مالك" empty onDismiss={() => {}}>
        <div>كيف أساعدك اليوم؟</div>
      </AskPanel>,
    );
    const conversation = container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
    expect(conversation.className).toContain('mds-ask-panel-conversation--empty');
    const filled = render(
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        <div>سؤال سابق</div>
      </AskPanel>,
    );
    const plain = filled.container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
    expect(plain.className).not.toContain('mds-ask-panel-conversation--empty');
  });

  it('the CSS contract: the empty state centers by auto margins (the overflow-safe center), the base keeps the SAFE bottom glue (74ب: flex-start the moment it overflows)', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-panel-conversation\s*\{[^}]*justify-content:\s*safe flex-end/s);
    expect(css).toMatch(/\.mds-ask-panel-conversation--empty\s*\{[^}]*justify-content:\s*flex-start/s);
    expect(css).toMatch(/\.mds-ask-panel-conversation--empty > :first-child\s*\{[^}]*margin-block-start:\s*auto/s);
    expect(css).toMatch(/\.mds-ask-panel-conversation--empty > :last-child\s*\{[^}]*margin-block-end:\s*auto/s);
  });

  it('القرار 74 (د) — the turn rhythm from the tokens: 24 above every question (layout.ask-turn-gap), 16 under it to its answer, 12 inside the answer body; the container gap is zero so wrapped and flat turns measure the same; no time rides any message', () => {
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-panel-conversation\s*\{[^}]*gap:\s*0/s);
    expect(css).toMatch(
      /\.mds-ask-panel-conversation \.mds-ask-user-message\s*\{[^}]*margin-block-start:\s*var\(--mds-layout-ask-turn-gap\)[^}]*margin-block-end:\s*var\(--mds-space-16\)/s,
    );
    const tokensCss = readFileSync(join(__dirname, '../../tokens/tokens.css'), 'utf8');
    expect(tokensCss).toContain('--mds-layout-ask-turn-gap: 24px');
    const answerCss = readFileSync(join(__dirname, '../AskAnswer/AskAnswer.css'), 'utf8');
    expect(answerCss).toMatch(/\.mds-ask-answer-body\s*\{[^}]*gap:\s*var\(--mds-space-12\)/s);
    // the reach: the descendant selector finds the question BOTH as a
    // flat child and inside a host wrapper (the sim wraps its turns in
    // .sim-ask-turn) — the same 24/16 in every app composition.
    const flat = render(
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        <AskUserMessage label="كم الداخل هذا الأسبوع؟" />
        <AskAnswer><p>الداخل هذا الأسبوع مرتفع.</p></AskAnswer>
        <AskUserMessage label="وكم الخارج؟" />
        <AskAnswer><p>الخارج طبيعي.</p></AskAnswer>
      </AskPanel>,
    );
    expect(flat.container.querySelectorAll('.mds-ask-panel-conversation .mds-ask-user-message').length).toBe(2);
    const wrapped = render(
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        <div>
          <AskUserMessage label="كم الداخل هذا الأسبوع؟" />
          <AskAnswer><p>مرتفع.</p></AskAnswer>
        </div>
        <div>
          <AskUserMessage label="وكم الخارج؟" />
          <AskAnswer><p>طبيعي.</p></AskAnswer>
        </div>
      </AskPanel>,
    );
    expect(wrapped.container.querySelectorAll('.mds-ask-panel-conversation .mds-ask-user-message').length).toBe(2);
    // and the «no time on any message» half: the question renders its
    // text ALONE — the history sheet is the only place that dates (K2.6).
    const q = flat.container.querySelector('.mds-ask-user-message') as HTMLElement;
    expect(q.textContent).toBe('كم الداخل هذا الأسبوع؟');
  });

  it('القرار 74(هـ) — the inline voice takes the FIELD\'s place: the mic press flags the box (data-ask-recording), the stop clears it, and the field\'s placeholder steps out only while the flag rides', () => {
    const { container } = render(<AskPanel label="المالية · مالك" onDismiss={() => {}} />);
    const box = container.querySelector('.mds-ask-panel-box') as HTMLElement;
    expect(box.getAttribute('data-ask-recording')).toBeNull();
    const css = readFileSync(join(__dirname, 'AskPanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-panel-box\[data-ask-recording\] \.mds-ask-panel-field\s*\{[^}]*display:\s*none/s);
    expect(css).toMatch(/\.mds-ask-panel-box\[data-ask-recording\] \.mds-ask-panel-actions\s*\{[^}]*flex:\s*1 1 auto/s);
    // the mic press starts the inline recording: the box carries the flag
    // (jsdom never lays CSS out; the flag IS the swap's contract) and the
    // VoiceInput cluster — not the bar — renders in the actions slot.
    const mic = container.querySelector('.mds-voice-input button[aria-label]') as HTMLElement;
    const micBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.getAttribute('aria-label') === ar['voice.start'].text,
    ) as HTMLElement;
    expect(micBtn).not.toBeNull();
    expect(mic).not.toBeNull();
    press(micBtn);
    expect(box.getAttribute('data-ask-recording')).not.toBeNull();
    expect(container.querySelector('.mds-voice-inline')).not.toBeNull();
    expect(container.querySelector('.mds-voice-bar')).toBeNull();
    // the trailing stop ends the recording: the flag clears, the cluster
    // goes, and the mic returns (nothing heard keeps the field empty).
    const stopBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.getAttribute('aria-label') === ar['voice.stop'].text,
    ) as HTMLElement;
    expect(stopBtn).not.toBeNull();
    press(stopBtn);
    expect(box.getAttribute('data-ask-recording')).toBeNull();
    expect(container.querySelector('.mds-voice-inline')).toBeNull();
  });

  it('القرار 74(ب) — the send moment: ONE pass seats a NEW question (scrollTo fires for its arrival alone, smooth); the stream\'s growth and the panel\'s own rerenders never scroll; the next question fires the next single pass', () => {
    const threeTurns = (turns: Array<{ q: string; a: string }>) => (
      <AskPanel label="المالية · مالك" onDismiss={() => {}}>
        {turns.map((turn, i) => (
          <div key={`${turn.q}-${i}`}>
            <AskUserMessage label={turn.q} />
            <AskAnswer><p>{turn.a}</p></AskAnswer>
          </div>
        ))}
      </AskPanel>
    );
    const turns = [
      { q: 'كم الداخل؟', a: 'مرتفع.' },
      { q: 'وكم الخارج؟', a: 'طبيعي.' },
    ];
    const { container, rerender } = render(threeTurns(turns));
    const conv = container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
    const scrollSpy = vi.fn();
    conv.scrollTo = scrollSpy;
    // jsdom's zero geometry: the seat clamps to 0 — the CONTRACT here is
    // the pass's shape: { top: 0 }, smooth (no ancestor forced reduce).
    scrollSpy.mockClear();
    rerender(threeTurns([...turns, { q: 'وما أعلى يوم؟', a: 'الخميس.' }]));
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    // the stream GROWS the last answer (and rerenders land with it): no
    // new question → NO pass at all — the frozen-scroll contract.
    const grown = [...turns, { q: 'وما أعلى يوم؟', a: 'الخميس بفارق واضح عن بقية الأيام.' }];
    rerender(threeTurns(grown));
    rerender(threeTurns([...grown.slice(0, -1), { q: 'وما أعلى يوم؟', a: 'الخميس بفارق واضح جداً عن كل بقية أيام الأسبوع.' }]));
    expect(scrollSpy).toHaveBeenCalledTimes(1);
    // the next NEW question fires exactly ONE more pass.
    rerender(threeTurns([...grown, { q: 'وما الصافي؟', a: 'جيد.' }]));
    expect(scrollSpy).toHaveBeenCalledTimes(2);
    const lastQuestion = conv.querySelectorAll('.mds-ask-user-message');
    expect(lastQuestion.length).toBe(4);
  });

  it('القرار 74(ج) — the keyboard: the writing box follows the board\'s edge (the visualViewport inset on the box\'s margin), a tap on inert conversation text never blurs the field, a suggestion keeps its own path, and a deliberate downward swipe closes the board', () => {
    const realViewport = window.visualViewport ?? null;
    Object.defineProperty(window, 'visualViewport', {
      value: {
        height: window.innerHeight - 300,
        offsetTop: 0,
        scale: 1,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      } as unknown as VisualViewport,
      configurable: true,
      writable: true,
    });
    try {
      const { container } = render(
        <AskPanel label="المالية · مالك" onDismiss={() => {}}>
          <AskUserMessage label="كم الداخل؟" />
          <AskAnswer suggestions={['وكم الخارج؟']} onSuggestion={() => {}}>
            <p>الداخل مرتفع هذا الأسبوع.</p>
          </AskAnswer>
        </AskPanel>,
      );
      // (ج) the box rides the board's edge: the inset = the visual
      // viewport's missing height (300 here) on the writing area's end.
      const writing = container.querySelector('.mds-ask-panel-writing') as HTMLElement;
      expect(writing.style.marginBlockEnd).toBe('300px');
      // (ج) the tap on INERT text: the press's default is prevented so
      // the board never closes (the real-device keyboard timing stays
      // the owner's eye check; the guard IS the automatable contract).
      const inertP = container.querySelector('.mds-ask-answer-body p') as HTMLElement;
      const inertEvt = new window.Event('pointerdown', { bubbles: true, cancelable: true });
      inertP.dispatchEvent(inertEvt);
      expect(inertEvt.defaultPrevented).toBe(true);
      // (ج) interactive children keep their own path: a suggestion's
      // press is never guarded.
      const chip = container.querySelector('.mds-ask-suggestion') as HTMLElement;
      const chipEvt = new window.Event('pointerdown', { bubbles: true, cancelable: true });
      chip.dispatchEvent(chipEvt);
      expect(chipEvt.defaultPrevented).toBe(false);
      // (ج) the deliberate downward touch swipe (≥ the gesture overdrag
      // bar, 24) blurs the field: the board closes.
      const conv = container.querySelector('.mds-ask-panel-conversation') as HTMLElement;
      const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
      field.focus();
      expect(document.activeElement).toBe(field);
      fireEvent.pointerDown(conv, { pointerType: 'touch', clientY: 100 });
      fireEvent.pointerMove(conv, { pointerType: 'touch', clientY: 124 });
      expect(document.activeElement).not.toBe(field);
      // and a shallow drift (under the bar) keeps the board.
      field.focus();
      expect(document.activeElement).toBe(field);
      fireEvent.pointerDown(conv, { pointerType: 'touch', clientY: 100 });
      fireEvent.pointerMove(conv, { pointerType: 'touch', clientY: 110 });
      fireEvent.pointerUp(conv, { pointerType: 'touch' });
      expect(document.activeElement).toBe(field);
    } finally {
      Object.defineProperty(window, 'visualViewport', {
        value: realViewport,
        configurable: true,
        writable: true,
      });
    }
  });

  it('§3.3: the placeholder option carries the app\'s own situation words; absent = today\'s default', () => {
    const { rerender } = render(
      <AskPanel label="المالية" placeholder="أو اكتب جوابك…" onDismiss={() => {}} />,
    );
    expect((screen.getByLabelText(ar['ask.askMicro'].text) as HTMLTextAreaElement).placeholder).toBe('أو اكتب جوابك…');
    rerender(<AskPanel label="المالية" onDismiss={() => {}} />);
    expect((screen.getByLabelText(ar['ask.askMicro'].text) as HTMLTextAreaElement).placeholder).toBe(
      ar['ask.fieldPlaceholder'].text,
    );
  });

  it('§4.2: the amount mode — the number grows in number-lg, the unit rides at the end, OUR keypad opens WITH the question (pre-0.20.0 item 2: the pad is ours, not the phone\'s)', () => {
    const { container } = render(
      <AskPanel label="المالية" inputMode="amount" onDismiss={() => {}} onSend={() => {}} />,
    );
    const input = screen.getByLabelText(ar['ask.amountEntry'].text) as HTMLInputElement;
    expect(input.placeholder).toBe(ar['ask.amountPlaceholder'].text);
    // pre-0.20.0 item 2: the pad opens BY ITSELF with the amount question
    let pad = container.querySelector('.mds-ask-panel-keypad');
    expect(pad).not.toBeNull();
    // the field's touch closes it (the toggle), and re-opens it when closed
    fireEvent.pointerDown(input, { pointerId: 1 });
    expect(container.querySelector('.mds-ask-panel-keypad')).toBeNull();
    fireEvent.pointerDown(input, { pointerId: 1 });
    pad = container.querySelector('.mds-ask-panel-keypad');
    expect(pad).not.toBeNull();
    // a key lands: 7 → the one money shape «7.000» + the unit «د»
    const seven = Array.from(pad!.querySelectorAll('button')).find((k) => k.textContent === '7')!;
    press(seven);
    expect(input.value).toBe('7.000');
    expect(container.querySelector('.mds-ask-panel-amount-unit')?.textContent).toBe(
      ar['money.unit'].text,
    );
  });

  it('§4.2: the empty-amount box keeps the mic with keyboard beside it (treatment 1); the send appears only above zero', () => {
    const { container } = render(
      <AskPanel label="المالية" inputMode="amount" onDismiss={() => {}} onSend={() => {}} />,
    );
    // empty: the mic (VoiceInput) + the keyboard button — no send
    expect(container.querySelector('.mds-ask-panel-keyboard')).not.toBeNull();
    expect(screen.getByRole('button', { name: ar['voice.start'].text })).not.toBeNull();
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
  });

  it('§4.2: zero is never sent — the send button appears only when the parsed amount is > 0', () => {
    const onSend = vi.fn();
    const { container } = render(
      <AskPanel label="المالية" inputMode="amount" onDismiss={() => {}} onSend={onSend} />,
    );
    const input = screen.getByLabelText(ar['ask.amountEntry'].text);
    fireEvent.click(input);
    const pad = container.querySelector('.mds-ask-panel-keypad')!;
    const zero = Array.from(pad.querySelectorAll('button')).find((k) => k.textContent === '0')!;
    press(zero);
    // the display keeps the one money shape (79ز: three decimals ALWAYS)
    expect((input as HTMLInputElement).value).toBe('0.000');
    expect(container.querySelector('.mds-ask-panel-send')).toBeNull();
  });

  it('§4.2: the send carries the formatted three-part message («7.000 د»)', () => {
    const onSend = vi.fn();
    const { container } = render(
      <AskPanel label="المالية" inputMode="amount" onDismiss={() => {}} onSend={onSend} />,
    );
    const input = screen.getByLabelText(ar['ask.amountEntry'].text);
    fireEvent.click(input);
    const pad = container.querySelector('.mds-ask-panel-keypad')!;
    const keys = Array.from(pad.querySelectorAll('button'));
    const seven = keys.find((k) => k.textContent === '7')!;
    press(seven);
    const send = container.querySelector('.mds-ask-panel-send') as HTMLElement;
    expect(send).not.toBeNull();
    press(send);
    expect(onSend).toHaveBeenCalledWith('7.000 د');
  });

  it('§4.2: the keyboard button reports the exit to the app (the mode is the app\'s)', () => {
    const onModeChange = vi.fn();
    render(
      <AskPanel
        label="المالية"
        inputMode="amount"
        onModeChange={onModeChange}
        onDismiss={() => {}}
      />,
    );
    press(screen.getByRole('button', { name: ar['ask.backToWriting'].text }));
    expect(onModeChange).toHaveBeenCalledWith('text');
  });

  it('§4.2 + القرار 86: the voice fills the AMOUNT for review — normalized, never sent', () => {
    const onSend = vi.fn();
    render(
      <AskPanel
        label="المالية"
        inputMode="amount"
        transcript="7"
        onDismiss={() => {}}
        onSend={onSend}
      />,
    );
    // the mic press (the internal path) then ✓ — the amount lands for review
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    const input = screen.getByLabelText(ar['ask.amountEntry'].text) as HTMLInputElement;
    expect(input.value).toBe('7.000');
    expect(onSend).not.toHaveBeenCalled();
  });

  it('DECISIONS treatment 2: the suggestions HIDE while a recording runs', () => {
    const { container } = render(
      <AskPanel
        label="المالية"
        suggestions={['كم دخل هذا الأسبوع؟', 'كم في الصناديق؟']}
        onDismiss={() => {}}
      />,
    );
    expect(container.querySelectorAll('.mds-ask-suggestion').length).toBe(2);
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    expect(container.querySelectorAll('.mds-ask-suggestion').length).toBe(0);
    // «ألغِ» brings them back
    press(screen.getByRole('button', { name: ar['voice.cancel'].text }));
    expect(container.querySelectorAll('.mds-ask-suggestion').length).toBe(2);
  });

  it('القرار 86 §6: the panel that opens RECORDING never focuses the field (the keyboard must not open by itself)', () => {
    const { container } = render(
      <AskPanel label="المالية" recording onDismiss={() => {}} />,
    );
    const field = container.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(document.activeElement).not.toBe(field);
    // the arming cluster took the field's place: «ألغِ» + «لحظة…»
    expect(screen.getByRole('button', { name: ar['voice.cancel'].text })).not.toBeNull();
    expect(screen.getByText(ar['voice.moment'].text)).not.toBeNull();
  });

  it('القرار 86: the reports ride the panel up — started at the capture, ended at ✓, cancelled at «ألغِ»', () => {
    const seen: [boolean, string | undefined][] = [];
    const { rerender } = render(
      <AskPanel
        label="المالية"
        recording
        onDismiss={() => {}}
        onRecordingChange={(on, reason) => seen.push([on, reason])}
      />,
    );
    rerender(
      <AskPanel
        label="المالية"
        recording
        capture
        transcript="دفعت سبعة دنانير مواصلات"
        onDismiss={() => {}}
        onRecordingChange={(on, reason) => seen.push([on, reason])}
      />,
    );
    expect(seen[seen.length - 1]).toEqual([true, 'started']);
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(seen[seen.length - 1]).toEqual([false, 'ended']);
    // the composed text sits in the field for review — never sent
    const field = document.querySelector('.mds-ask-panel-field') as HTMLTextAreaElement;
    expect(field.value).toBe('دفعت سبعة دنانير مواصلات');
  });

  it('R5/2: the permission and unsupported lines sit ABOVE the box in the one semantic line — nothing inside the box', () => {
    const { container, rerender } = render(<AskPanel label="المالية" permissionDenied onDismiss={() => {}} />);
    const line = () => container.querySelector('.mds-ask-panel-voice-notice');
    expect(line()?.getAttribute('data-voice-notice')).toBe('permission');
    expect(line()?.textContent).toBe(ar['voice.permission'].text);
    expect(container.querySelector('.mds-ask-panel-box .mds-voice-note')).toBeNull();
    expect(container.querySelector('.mds-voice-note')).toBeNull();
    // the line is before the box in DOM order (above it in the column)
    const order = Array.from(container.querySelectorAll('.mds-ask-panel-voice-notice, .mds-ask-panel-box'));
    expect(order[0]?.classList.contains('mds-ask-panel-voice-notice')).toBe(true);
    // ASK-2 (§4 البند 12): المتصفح بلا تعرف صوتي — إخفاء صامت: لا ميكروفون
    // ولا سطر، وتلميح المضيف للضغط المطول لا يظهر.
    rerender(<AskPanel label="المالية" supported={false} voiceNotice="hint" onDismiss={() => {}} />);
    expect(line()).toBeNull();
    expect(container.querySelector('.mds-ask-panel-box button[aria-label]')).toBeNull();
    expect(container.querySelector('.mds-voice-note')).toBeNull();
    expect(container.textContent).not.toContain(ar['voice.unsupported'].text);
    expect(container.textContent).not.toContain(ar['ask.voiceHint'].text);
    // the permission line outranks the host's standing hint
    rerender(<AskPanel label="المالية" permissionDenied voiceNotice="hint" onDismiss={() => {}} />);
    expect(line()?.getAttribute('data-voice-notice')).toBe('permission');
    rerender(<AskPanel label="المالية" voiceNotice="hint" onDismiss={() => {}} />);
    expect(line()?.getAttribute('data-voice-notice')).toBe('hint');
    expect(line()?.textContent).toBe(ar['ask.voiceHint'].text);
  });

  it('R5/2: a session that ended with nothing heard puts the silence line above the box; a new session clears it', () => {
    const { container } = render(<AskPanel label="المالية" onDismiss={() => {}} />);
    const line = () => container.querySelector('.mds-ask-panel-voice-notice');
    expect(line()).toBeNull();
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    press(screen.getByRole('button', { name: ar['voice.stop'].text }));
    expect(line()?.getAttribute('data-voice-notice')).toBe('silence');
    expect(line()?.textContent).toBe(ar['voice.heardNothing'].text);
    expect(container.querySelector('.mds-voice-note')).toBeNull();
    press(screen.getByRole('button', { name: ar['voice.start'].text }));
    expect(line()).toBeNull();
  });
});

describe('AskPanel — أهم شيء اليوم (ASK-2، البند 9)', () => {
  it('فوق الأمثلة، ويُضغط، ويغيب مع الكتابة', () => {
    const open = vi.fn();
    const { container } = render(<AskPanel label="المالية" notice={{ label: 'دفعة فات موعدها منذ يومين', tone: 'waiting', onPress: open }} suggestions={['كم ربحت؟']} suggestionsLayout="list" onDismiss={() => {}} />);
    const line = screen.getByRole('button', { name: /دفعة فات موعدها/ });
    const first = container.querySelector('.mds-ask-suggestion') as HTMLElement;
    expect(line.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(line);
    expect(open).toHaveBeenCalled();
    fireEvent.change(container.querySelector('textarea, input') as HTMLElement, { target: { value: 'كم' } });
    expect(screen.queryByRole('button', { name: /دفعة فات موعدها/ })).toBeNull();
  });
});

describe('AskPanel — النص يصل بعد ✓ (ASK-2-3)', () => {
  type Voice = NonNullable<React.ComponentProps<typeof AskPanel>['voice']>;
  const cb = () => ({ onRecordingChange: vi.fn(), onChange: vi.fn(), onRetry: vi.fn(), onRemove: vi.fn() });
  const ui = (c: ReturnType<typeof cb>, state?: Voice['state'], more: Partial<React.ComponentProps<typeof AskPanel>> = {}) => (
    <AskPanel label="Zman Greens" onDismiss={() => {}} onRecordingChange={c.onRecordingChange} onChange={c.onChange}
      voice={state ? { state, time: '0:12', onRetry: c.onRetry, onRemove: c.onRemove } : undefined} {...more} />
  );
  const button = (key: 'voice.start' | 'voice.stop' | 'voice.cancel') => screen.getByRole('button', { name: ar[key].text });
  const flush = () => act(async () => { await Promise.resolve(); });

  it('✓ تنتظر ولا تقول «لم يُلتقط صوت»، ثم يصل النص إلى الحقل ولا يُرسل', async () => {
    const c = cb();
    const onSend = vi.fn();
    const { rerender, container } = render(ui(c, 'heard', { onSend }));
    press(button('voice.start'));
    press(button('voice.stop'));
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(true, 'ended', undefined);
    expect(container.textContent).toContain(ar['voice.converting'].text);
    expect(container.textContent).not.toContain(ar['voice.heardNothing'].text);
    rerender(ui(c, 'working', { onSend }));
    rerender(ui(c, 'working', { onSend, transcript: 'كم ربحت' }));
    await flush();
    expect(c.onChange).toHaveBeenLastCalledWith('كم ربحت');
    expect(c.onChange).toHaveBeenCalledTimes(1);
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(false, 'ended', undefined);
    expect(onSend).not.toHaveBeenCalled();
  });
  it('«ألغِ» أثناء الانتظار: لا نص، والحقل كما كان', async () => {
    const c = cb();
    const { rerender, container } = render(ui(c, 'heard'));
    press(button('voice.start'));
    press(button('voice.stop'));
    rerender(ui(c, 'working'));
    press(button('voice.cancel'));
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(false, 'cancelled', undefined);
    rerender(ui(c, 'working', { transcript: 'وصل متأخراً' }));
    await flush();
    expect(c.onChange).not.toHaveBeenCalled();
    expect(container.textContent).not.toContain(ar['voice.converting'].text);
  });
  it('الفشل: التسجيل باقٍ، والمربع للكتابة، والمحاولة الثانية تضيف النص بعد المكتوب', async () => {
    const c = cb();
    const { rerender, container } = render(ui(c, 'heard'));
    press(button('voice.start'));
    press(button('voice.stop'));
    rerender(ui(c, 'working'));
    rerender(ui(c, 'failed'));
    await flush();
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(false, 'ended', 'saved');
    expect(screen.getByText(ar['voice.convertFailed'].text)).toBeTruthy();
    expect((button('voice.start') as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(container.querySelector('textarea') as HTMLElement, { target: { value: 'مرحباً' } });
    press(screen.getByRole('button', { name: ar['ask.retry'].text }));
    expect(c.onRetry).toHaveBeenCalled();
    rerender(ui(c, 'working'));
    await flush();
    expect(container.textContent).toContain(ar['voice.converting'].text);
    rerender(ui(c, 'working', { transcript: 'كم ربحت' }));
    await flush();
    expect(c.onChange).toHaveBeenLastCalledWith('مرحباً كم ربحت');
  });
  it('انتهى التحويل بلا نص: سطر الصمت', async () => {
    const c = cb();
    const { rerender } = render(ui(c, 'heard'));
    press(button('voice.start'));
    press(button('voice.stop'));
    rerender(ui(c, 'working'));
    rerender(ui(c));
    await flush();
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(false, 'ended', 'silence');
    expect(screen.getByText(ar['voice.heardNothing'].text)).toBeTruthy();
  });
  it('خرج من التطبيق أثناء التسجيل: يتوقف، ويبقى التسجيل مع زرّيه', async () => {
    const c = cb();
    const { rerender } = render(ui(c, 'heard'));
    press(button('voice.start'));
    rerender(ui(c, 'saved'));
    await flush();
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(false, 'ended', 'saved');
    press(screen.getByRole('button', { name: ar['voice.remove'].text }));
    expect(c.onRemove).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: ar['voice.convert'].text })).toBeTruthy();
  });
  it('انقطع الإنترنت أثناء التسجيل: يكمل، و✓ تعمل، ثم يُحفظ بلا زر تحويل', async () => {
    const c = cb();
    const { rerender } = render(ui(c, 'heard'));
    press(button('voice.start'));
    rerender(ui(c, 'heard', { state: 'offline' }));
    await flush();
    expect((button('voice.stop') as HTMLButtonElement).disabled).toBe(false);
    press(button('voice.stop'));
    rerender(ui(c, 'offline', { state: 'offline' }));
    await flush();
    expect(screen.getByText(/محفوظ على هاتفك، ومدته/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: ar['voice.convert'].text })).toBeNull();
  });
  it('10 ثوانٍ: كلام مسموع لا يتوقف، والصمت يتوقف كما كان', () => {
    vi.useFakeTimers();
    const c = cb();
    const a = render(ui(c, 'heard'));
    press(button('voice.start'));
    act(() => { vi.advanceTimersByTime(15000); });
    expect(button('voice.stop')).toBeTruthy();
    a.unmount();
    render(ui(c, 'silent'));
    press(button('voice.start'));
    for (let i = 0; i < 12; i += 1) act(() => { vi.advanceTimersByTime(1000); });
    expect(c.onRecordingChange).toHaveBeenLastCalledWith(false, 'ended', 'silence');
    vi.useRealTimers();
  });
  it('نقرة «أعد المحاولة» لا تقع على السؤال الذي صار مكانها', () => {
    const c = cb();
    const onSuggestion = vi.fn();
    render(ui(c, 'failed', { suggestions: ['كم ربحت؟'], onSuggestion }));
    const retry = screen.getByRole('button', { name: ar['ask.retry'].text });
    fireEvent.pointerDown(retry, { button: 0, pointerType: 'touch', pointerId: 1 });
    fireEvent.pointerUp(retry, { button: 0, pointerType: 'touch', pointerId: 1 });
    fireEvent.click(screen.getByRole('button', { name: 'كم ربحت؟' }), { detail: 1 });
    expect(c.onRetry).toHaveBeenCalledTimes(1);
    expect(onSuggestion).not.toHaveBeenCalled();
  });
});
